/**
 * Single declarative tool registry — the one source of truth for the MCP tool
 * surface. Both the stdio registration (registerTools) and the HTTP gateway
 * drive off this table, and schemas/tools.v1.json is kept honest against it by
 * tests/registry-parity.test.ts — names, arm groupings, and the per-tool
 * `inputSchemas` block generated from these `inputShape`s. Add or change a tool
 * here and nowhere else, then run `pnpm run contract:generate` so the published
 * contract reflects the new shape.
 */

import { z } from 'zod'
import * as adapter from './adapter.js'
import { clearSession, type SessionState } from './session.js'
import {
  HouseholdParamsSchema,
  PolicyParamsSchema,
  ConversionSchema,
  AssumptionsSchema,
  ConventionKnobsSchema,
  validateTypedPathInputs,
  type BuildPlanInput,
  type PolicyParams,
} from './buildPlan.js'
import {
  CalendarYearSchema,
  MAX_UPDATE_OPERATIONS,
  stringifyBoundedJson,
} from './limits.js'

export const EDUCATIONAL =
  'Educational decision-support only — not tax, legal, or financial advice. Do not prescribe securities actions.'

/**
 * What the four tools that start from the session plan's projection, but
 * publish something else, say about the run. One sentence for all four, so
 * they cannot describe the same echo in different words. @see
 * adapter.baselineWarnings
 */
const RUN_ECHO =
  "The result echoes the startYear it ran from and carries the warnings of the session plan's own deterministic projection (the same list run_projection returns as summary.warnings)."

/**
 * A plan fragment (account/income object) passed through update_plan verbatim.
 * Kept structurally loose — it targets the engine-plan shape, which the engine's
 * parsePlan (not this zod) is the authority on, so the whole mutated plan is
 * validated there before commit. But the boundary still rejects two things a bare
 * record would wave through: an ARRAY (`z.record` treats an array as an object of
 * numeric keys, so `account: []` would pass here and only fail later as a
 * confusing INVALID_PLAN) and prototype-pollution keys. The adapter re-checks the
 * latter too, defending programmatic callers that bypass this schema.
 */
const PROTO_KEYS = ['__proto__', 'constructor', 'prototype']
// Reject pollution keys at the KEY level. (zod v4 already silently drops a
// '__proto__' key during record parse, so it can never pollute — but it passes
// 'constructor' / 'prototype' through as ordinary keys, so refine them out here
// for a clear boundary error rather than a downstream parsePlan failure.) The
// adapter's dangerousKeyIn re-checks all three for programmatic callers that
// bypass this schema.
const fragmentKey = z
  .string()
  .refine((k) => !PROTO_KEYS.includes(k), { message: 'unsafe key (__proto__/constructor/prototype)' })
const PlanFragment = z
  .record(fragmentKey, z.unknown())
  .refine((v) => !Array.isArray(v), { message: 'must be a plain object, not an array' })

/** Named domain operations for update_plan (see adapter.UpdatePlanOp). */
const UpdatePlanOpSchema = z.discriminatedUnion('op', [
  z.object({ op: z.literal('add_account'), account: PlanFragment }),
  z.object({ op: z.literal('replace_account'), id: z.string().min(1), account: PlanFragment }),
  z.object({ op: z.literal('remove_account'), id: z.string().min(1) }),
  z.object({ op: z.literal('add_income'), income: PlanFragment }),
  z.object({ op: z.literal('replace_income'), id: z.string().min(1), income: PlanFragment }),
  z.object({ op: z.literal('remove_income'), id: z.string().min(1) }),
  z.object({ op: z.literal('set_assumption'), field: z.string().min(1), value: z.unknown() }),
  z.object({ op: z.literal('set_expense'), field: z.string().min(1), value: z.unknown() }),
])

export function jsonResult(data: unknown) {
  return {
    content: [{ type: 'text' as const, text: stringifyBoundedJson(data, 2) }],
  }
}

/** Search-strategy arms published in the versioned tool contract. */
export type ArmName = 'calculator' | 'optimizer'

/** Maps an arm to its key in schemas/tools.v1.json. */
export const ARM_JSON_KEY: Record<ArmName, string> = {
  calculator: 'calculator_arm',
  optimizer: 'optimizer_arm',
}

/**
 * Whether a tool can reach anything the caller put in the session.
 *
 * `'none'` means the handler is a pure function of the package's own static
 * data and ignores session state entirely, so it stays answerable under any
 * host policy. Everything else is `'session'`. This is the only data
 * distinction this package can honestly own: it has no library, no GUI, and no
 * user account, so richer classes (plan access, library access, writes) belong
 * to the host that has them.
 */
export type ToolDataScope = 'none' | 'session'

export interface ToolEntry {
  name: string
  description: string
  /** zod raw shape passed to registerTool via z.object() and to gateway arg parsing. */
  inputShape: z.ZodRawShape
  /** Raw handler returning the response payload (pre jsonResult wrapping). */
  handler: (session: SessionState, args: Record<string, unknown>) => unknown | Promise<unknown>
  /** Exposed over the HTTP gateway transport. */
  httpExposed: boolean
  /** Whether the handler can read session state. See ToolDataScope. */
  dataScope: ToolDataScope
  /** Arm memberships mirrored in the versioned tool contract. */
  arms: readonly ArmName[]
  /**
   * Cross-field argument check the flat zod shape cannot express (gateway only).
   * Returns an error message or null. Runs after the shape parse succeeds.
   */
  crossFieldValidate?: (args: Record<string, unknown>) => string | null
}

export const TOOL_TABLE: readonly ToolEntry[] = [
  {
    name: 'build_plan',
    description: `${EDUCATIONAL} Build or replace the in-memory plan from typed household/policy params or full plan JSON. Besides the engine's validation, the plan is checked against its startYear: a pension lump-sum election dated before that year is refused, with the engine's two ways to restate it.`,
    inputShape: {
      plan: z.unknown().optional().describe('Full RetireGolden plan JSON (validated by the engine)'),
      household: HouseholdParamsSchema.optional().describe(
        'Typed household params: filing, REQUIRED 2-letter state, persons[] (retired — a non-zero wage is a hard error), taxable/basis, spending, horizon, growth rates, IRMAA lookback MAGIs, heir rate',
      ),
      policy: PolicyParamsSchema.optional().describe(
        'Typed policy params: claim_ages[], optional conversion_bracket/conversion_years, withdrawal ordering',
      ),
      conversion: ConversionSchema.optional().describe(
        'Optional manual Roth conversion schedule (overrides bracket-fill conversions)',
      ),
      startYear: CalendarYearSchema
        .optional()
        .describe(
          "The calendar year the projection starts in (its first ledger year), supported from 1900–2200 with an effective plan span of at most 120 years. Omit it and the build uses the current calendar year on this server's clock, as the RetireGolden app does for a user's plan. Pass the startYear an export carries (export_plan's, or the app's copied plan): the projection then starts where the exported one did, while a plan rebuilt without it in a later calendar year starts later and its figures move. Every projecting tool echoes the startYear it ran from.",
        ),
      schemaVersion: z
        .number()
        .int()
        .optional()
        .describe(
          "Provenance only: the `schemaVersion` sibling from an export_plan response. A value differing from this build's version adds a caveat and NOTHING else — the document is still imported. Note this is your CLAIM about the document; the version the engine actually gates on is the `schemaVersion` field inside the document itself. Omit it and no caveat is emitted.",
        ),
      engineVersion: z
        .string()
        .max(128)
        .regex(/^[\x20-\x7e]*$/, 'must be single-line printable ASCII')
        .nullable()
        .optional()
        .describe(
          "Provenance only: the `engineVersion` sibling from an export_plan response, i.e. the @retiregolden/engine build that exported the supplied `plan`. Differing from the running engine adds a caveat (defaults and modeling semantics can move between engine versions) and NOTHING else — the document is still imported. This is the version skew that can actually occur between two builds that can exchange documents at all. Accepts null, which is what export_plan emits when it cannot resolve the installed version; null is treated as 'unknown' and warns on nothing.",
        ),
      mcpVersion: z
        .string()
        .max(128)
        .regex(/^[\x20-\x7e]*$/, 'must be single-line printable ASCII')
        .nullable()
        .optional()
        .describe(
          'Provenance only: the `mcpVersion` sibling from an export_plan response, accepted so a whole export can be spread straight back into build_plan (including the null export_plan emits when the version is unresolvable). Recorded, never warned on — for a full plan document the document itself is the model.',
        ),
      conventions: ConventionKnobsSchema.optional().describe(
        'Optional modeling-convention overrides applied on top of whatever the typed path or the supplied plan document already set: irmaaLookbackMagis (a [startYear-2, startYear-1] dollar pair written to the engine\'s year-keyed IRMAA lookback history) and withdrawalOrdering (which overrides policy.ordering, and the imported document\'s own strategy). Round-trips: export_plan returns the session\'s conventions as a sibling of `plan`, and this field takes them straight back.',
      ),
      assumptions: AssumptionsSchema.optional().describe(
        "Optional overrides for default modeling assumptions (inflation, returns, SS COLA, state, taxes, qualified ratio, dob month-day, sex). Defaults follow the engine (~2.5% inflation, SS COLA tracking inflation, and the resident state's own modeled income tax — set stateEffectiveTaxPct above 0 only to override that with a flat rate); household state is a REQUIRED input, not an assumption. Set explicit values to override; omitted fields keep the engine defaults.",
      ),
    },
    // The raw arguments ride beside the parsed ones, so the typed path can name
    // a key its non-strict schemas stripped. @see suppliedArgumentsOf
    handler: (session, args) =>
      adapter.setPlanFromBuild(session, args as unknown as BuildPlanInput, {
        suppliedArguments: suppliedArgumentsOf(args),
      }),
    httpExposed: true,
    dataScope: 'session',
    arms: ['calculator', 'optimizer'],
    // The same function buildPlanFromParams derives its issues from, so the two
    // transports cannot report the same bad input in different words. Safe to
    // cast: crossFieldValidate runs only after the shape parse succeeded.
    // @see buildPlan.validateTypedPathInputs
    crossFieldValidate: (args) => validateTypedPathInputs(args as unknown as BuildPlanInput),
  },
  {
    name: 'validate_plan',
    description: `${EDUCATIONAL} Validate plan JSON (or the current session plan) with the engine, and against a start year as build_plan checks it: a pension lump-sum election dated before that year is reported as an issue. Fields the engine does not read, which build_plan would drop, are listed in warnings. The result echoes the startYear it checked against.`,
    inputShape: {
      plan: z.unknown().optional(),
      startYear: CalendarYearSchema
        .optional()
        .describe(
          "The calendar year to check the plan against, supported from 1900–2200 with an effective plan span of at most 120 years. Omit it to use the session's startYear.",
        ),
    },
    handler: (session, args) => {
      const startYear = (args.startYear as number | undefined) ?? session.startYear
      const target = args.plan ?? session.plan
      if (target == null) {
        return { ok: false, error: 'NO_PLAN', startYear }
      }
      return adapter.validatePlanJson(target, startYear)
    },
    httpExposed: false,
    dataScope: 'session',
    arms: [],
  },
  {
    name: 'run_projection',
    description: `${EDUCATIONAL} Run a deterministic projection on the session plan. Always starts at the session plan's startYear (rebuild via build_plan to change it). detail='summary' (default) returns startYear/endYear/summary/caveats only; detail='years' also returns the full per-year ledger. Taxes are federal PLUS state and local: the resident state's modeled income tax unless assumptions.stateEffectiveTaxPct overrides it with a flat rate above 0, plus any localIncomeTaxPct. This is the same stack the RetireGolden web app runs, so for a plan exported from that app these numbers match what the user sees on screen, provided you also pass the exported startYear.`,
    inputShape: {
      detail: z
        .enum(['summary', 'years'])
        .optional()
        .describe("Response detail: 'summary' (default, omits the per-year array) or 'years' (full per-year ledger)"),
    },
    handler: (session, args) =>
      adapter.runProjection(session, { detail: args.detail as 'summary' | 'years' | undefined }),
    httpExposed: true,
    dataScope: 'session',
    arms: ['calculator', 'optimizer'],
  },
  {
    name: 'run_monte_carlo',
    // The three defaults are INTERPOLATED from the constants the handler actually
    // applies, which are the engine's headline constants, so this prose cannot
    // drift from the behaviour; changing a constant moves this description and
    // the protocol baseline (tests/protocol-baseline/baseline.json) with it.
    // @see adapter.MC_DEFAULT_PATH_COUNT
    description: `${EDUCATIONAL} Run a Monte Carlo summary on the session plan. Always starts at the session plan's startYear (rebuild via build_plan to change it). With no arguments it runs the RetireGolden app's headline Monte Carlo configuration (the engine's headlineMonteCarloOptions): pathCount ${adapter.MC_DEFAULT_PATH_COUNT}, seed ${adapter.MC_DEFAULT_SEED} (the engine's DEFAULT_MONTE_CARLO_SEED), and the lognormal market model the engine builds from the plan at returnVolPct ${adapter.MC_DEFAULT_RETURN_VOL_PCT} (with per-asset-class shocks when an account holds an asset allocation), priced with the app's tax stack, so successRate is the rate the app shows for the same plan document and startYear. Each argument given replaces only its own default; all three values used are echoed back in the result. A defaulted run is the expensive one: ${adapter.MC_DEFAULT_PATH_COUNT} paths cost about five times what 0.11.x's 200-path default did (about 12 seconds for a 30-year plan on a development machine, longer for a longer horizon or a slower host); pass a smaller pathCount for a quicker look at the headline run's first paths, and say so when you report its rate. ${RUN_ECHO}`,
    inputShape: {
      pathCount: z
        .number()
        .int()
        .positive()
        .max(5000)
        .optional()
        .describe(
          `Number of simulated market paths. Default ${adapter.MC_DEFAULT_PATH_COUNT}, the app's headline path count. Run time grows in proportion to it.`,
        ),
      seed: z
        .number()
        .int()
        .optional()
        .describe(
          `Base seed of the market draws (each path's seed is derived from it and the path's index, so path i draws the same market at any pathCount). Default ${adapter.MC_DEFAULT_SEED}, the engine's DEFAULT_MONTE_CARLO_SEED, which the app uses for every plan; pass another to draw different markets.`,
        ),
      returnVolPct: z
        .number()
        .min(0)
        .max(100)
        .optional()
        .describe(
          `Annual return volatility of the lognormal model's market factor, in PERCENT (12 = 12%), which every account without an asset allocation draws. An account that holds an asset allocation draws each asset class's own volatility (the plan's assetClassParams) instead, at any returnVolPct. Default ${adapter.MC_DEFAULT_RETURN_VOL_PCT}, the headline model's. Raising it widens the ending-balance percentile spread and usually lowers the success rate; 0 makes every path deterministic apart from inflation only on a plan with no allocated account.`,
        ),
    },
    handler: (session, args) =>
      adapter.runMonteCarlo(
        session,
        args as { pathCount?: number; seed?: number; returnVolPct?: number },
      ),
    httpExposed: false,
    dataScope: 'session',
    arms: [],
  },
  {
    name: 'batch_evaluate',
    description: `${EDUCATIONAL} Evaluate many policies against the current household plan (search-friendly). Cap batches sensibly (~40 tool calls total in agent loops). A Social Security claim already made before startYear is held fixed (a row that asks for another age for that person says so in its caveats), and a claim age whose claim year falls before startYear fails that row. ${RUN_ECHO}`,
    inputShape: {
      policies: z
        .array(PolicyParamsSchema)
        .min(1)
        .max(500)
        .describe('Typed policy params to sweep: claim_ages[], conversion_bracket/years, ordering'),
      objective: z.enum(['after_tax_estate', 'cumulative_tax', 'ending_trad']).optional(),
    },
    handler: (session, args) =>
      adapter.batchEvaluate(
        session,
        args.policies as PolicyParams[],
        (args.objective as 'after_tax_estate' | 'cumulative_tax' | 'ending_trad' | undefined) ??
          'after_tax_estate',
      ),
    httpExposed: true,
    dataScope: 'session',
    arms: ['calculator', 'optimizer'],
  },
  {
    name: 'run_optimizer',
    description: `${EDUCATIONAL} Run the engine optimizer / conversion schedule search on the session plan. The schedule's dollar figures are the solver's own, not the plan's projection; when the solver finds no solution, schedule.endingAfterTax and schedule.lifetimeTax are null with an empty schedule (schedule.schedule and schedule.conversions), and schedule.projectionDepletionYear then gives the year the plan's projection runs short (null if it does not). schedule.status is optimal, node-limit (the solver stopped at its search limit; the figures describe the best schedule it had), timeout (its 60-second guard), infeasible or feasible. ${RUN_ECHO}`,
    inputShape: {},
    handler: (session) => adapter.runOptimizer(session),
    httpExposed: true,
    dataScope: 'session',
    arms: ['optimizer'],
  },
  {
    name: 'solve_max_spending',
    description: `${EDUCATIONAL} Bisect maximum sustainable base annual spending for the session plan. maxBaseAnnual is the engine's published answer, rounded down to $100 unless maxBaseAnnualRounding is 'none' (then maxBaseAnnualNote says why); feasibleBaseAnnual is the highest level that passed; sustainsCurrentBase is the engine's verdict on today's base spending. When that base is sustained with less than $100 a year to spare, spendingSlackDollars is null and spendingSlackNote says so. ${RUN_ECHO}`,
    inputShape: {},
    handler: (session) => adapter.solveMaxSpending(session),
    httpExposed: false,
    dataScope: 'session',
    arms: ['optimizer'],
  },
  {
    name: 'compare_scenarios',
    description: `${EDUCATIONAL} Compare two plan JSON documents via projection summaries (a for planA, b for planB). Both plans are projected from one startYear, which the result echoes, and each is checked against it as build_plan checks a plan: a side with a pension lump-sum election dated before that year is refused (INVALID_PLAN_A or INVALID_PLAN_B). headline is the RetireGolden app's Compare-page comparison, planA the baseline and planB the proposal, every delta proposal minus baseline: headline.endYear gives each plan's last projection year, and headline.endingAfterTaxEstate gives both estates and their delta in headline.moneyBasis, 'nominal' when the plans end in the same year and 'today' (start-year dollars, each estate divided by its own plan's inflation factor at its own end year) when they do not. Quote that delta with its basis. deltaEndingAfterTaxEstateNominal subtracts the two nominal estates as they are (each in its own plan's last-year dollars), so when the end years differ it counts inflation as a difference between the plans; the a and b summaries are nominal too.`,
    inputShape: {
      planA: z.unknown(),
      planB: z.unknown(),
      startYear: CalendarYearSchema
        .optional()
        .describe(
          "The calendar year both plans are projected from, supported from 1900–2200 with each effective plan span limited to 120 years. Omit it to use the session's startYear (the year of the last build_plan, or the current calendar year before any build).",
        ),
    },
    handler: (session, args) =>
      adapter.compareScenarios(session, args.planA, args.planB, args.startYear as number | undefined),
    httpExposed: false,
    dataScope: 'session',
    arms: [],
  },
  {
    name: 'explain_modeled_result',
    description: `${EDUCATIONAL} Return framing, assumptions, caveats, and limitations for the current session, and the startYear its projections run from.`,
    inputShape: {},
    handler: (session) => adapter.explainModeledResult(session),
    httpExposed: true,
    dataScope: 'session',
    arms: [],
  },
  {
    name: 'get_session',
    description: `${EDUCATIONAL} Inspect whether a plan is loaded and list caveats/conventions plus mcp/engine versions.`,
    inputShape: {},
    handler: (session) => {
      const { mcpVersion, engineVersion } = adapter.getVersions()
      return {
        hasPlan: session.plan != null,
        startYear: session.startYear,
        // Copies, not the live arrays/objects — see adapter.snapshotCaveats.
        caveats: adapter.snapshotCaveats(session),
        conventions: adapter.snapshotConventions(session),
        planName: session.plan?.name ?? null,
        mcpVersion,
        engineVersion,
      }
    },
    httpExposed: false,
    dataScope: 'session',
    arms: [],
  },
  {
    name: 'export_plan',
    description: `${EDUCATIONAL} Export the current session plan as full plan JSON plus the session startYear, conventions and caveats, and the identity of the build that emitted it: schemaVersion (the engine's plan-schema version), engineVersion and mcpVersion (null if not resolvable). Round-trips via build_plan({ plan, startYear, conventions, schemaVersion, engineVersion }) — pass the exported startYear back, or build_plan starts the projection in the current calendar year and it diverges from this session's whenever the two years differ, and pass the version siblings back so a different build can warn on skew (a differing engineVersion, or a schemaVersion that disagrees with the document, is a caveat only — never a refusal). A document written against an OLDER plan schema is migrated forward by the engine before import and accepted with a plan-schema migration caveat naming both versions (re-export it from this build to persist the upgrade). Only a document the engine cannot migrate — one newer than this build, or one that fails validation after migration — is rejected with an explanatory message rather than silently mis-read. Returns a clone; mutating it does not affect the live session.`,
    inputShape: {},
    handler: (session) => adapter.exportPlan(session),
    httpExposed: false,
    dataScope: 'session',
    arms: [],
  },
  {
    name: 'describe_plan_schema',
    description: `${EDUCATIONAL} Return the engine's versioned Plan JSON Schema (the source of truth for authoring a full plan document) plus its schemaVersion. Pass an optional \`path\` (dotted, e.g. 'properties.accounts.items', or JSON pointer, e.g. '/properties/accounts/items') to fetch just a subtree and keep token cost down. Read-only meta tool; also exposed as the MCP resource of the same schema. Feed a document's extracted fields into update_plan, then validate_plan.`,
    inputShape: {
      path: z
        .string()
        .optional()
        .describe(
          'Optional dotted path or JSON pointer into the schema; omit for the full document',
        ),
    },
    handler: (_session, args) => adapter.describePlanSchema({ path: args.path as string | undefined }),
    httpExposed: false,
    dataScope: 'none',
    arms: [],
  },
  {
    name: 'update_plan',
    description: `${EDUCATIONAL} Incrementally mutate the current session plan with named merge operations (add/replace/remove accounts or incomes by id; set an assumption or expense field) — for building a plan up from extracted document fragments without rebuilding each turn. Requires a seeded plan (build_plan first; NO_PLAN otherwise). The mutated plan is validated via the engine BEFORE commit, and checked against the session's startYear as build_plan checks it (a pension lump-sum election dated before that year is refused): on failure the session plan is left UNCHANGED and issues are returned. Returns the updated plan summary, the session startYear, and caveats on success; a field in a fragment that the engine does not read is dropped and named in those caveats.`,
    inputShape: {
      operations: z
        .array(UpdatePlanOpSchema)
        .min(1)
        .max(MAX_UPDATE_OPERATIONS)
        .describe('Ordered list of merge operations applied atomically (all-or-nothing).'),
    },
    handler: (session, args) => adapter.updatePlan(session, args.operations as adapter.UpdatePlanOp[]),
    httpExposed: false,
    dataScope: 'session',
    arms: [],
  },
  {
    name: 'clear_session',
    description: `${EDUCATIONAL} Clear the in-memory plan session.`,
    inputShape: {},
    handler: (session) => {
      clearSession(session)
      return { ok: true }
    },
    httpExposed: false,
    dataScope: 'session',
    arms: [],
  },
]

const TOOL_BY_NAME = new Map(TOOL_TABLE.map((t) => [t.name, t]))

/** Look up a tool entry by name. */
export function getTool(name: string): ToolEntry | undefined {
  return TOOL_BY_NAME.get(name)
}

function zodIssues(error: z.ZodError): string {
  return error.issues.map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`).join('; ')
}

/**
 * The compiled `z.object(entry.inputShape)` for a tool, built once per entry.
 *
 * `inputShape` is a raw shape, not a schema, because it is the shape both
 * `registerTool` and the gateway want and it is part of the exported
 * `ToolEntry` surface. But `z.object()` is a real compile — every gateway
 * request was rebuilding the whole object schema (build_plan's is four nested
 * param schemas deep) just to throw it away after one `safeParse`.
 *
 * Cached in a WeakMap rather than a field on the entry so `ToolEntry` stays the
 * plain declarative record it is documented as, and so an entry a caller
 * constructs itself (Pro composes tables) is memoized on the same terms as ours
 * without having to know about the cache.
 *
 * THE CACHE'S PRECONDITION, stated as a contract rather than a guarantee: an
 * entry's `inputShape` must not change after its first use. Nothing enforces
 * that — `readonly TOOL_TABLE` freezes the array binding, not the entries, and
 * `entry.inputShape = { ... }` still typechecks — so an embedder that edits a
 * shape after one `validateToolArgs` keeps being validated against the schema
 * compiled from the OLD shape, silently. Build the shape before first use, or
 * hand out a fresh entry. Our own table never mutates one (grep: no assignment
 * to `.inputShape` anywhere in src/ or tests/).
 *
 * The other shared-instance question — whether handing the SAME compiled object
 * to `registerTool` and to the gateway lets one corrupt the other — was checked
 * against the locked SDK: @modelcontextprotocol/server's
 * `normalizeRawShapeSchema` returns an already-Standard-Schema value untouched
 * (it only wraps a RAW shape in `z.object`), and never writes to it — checked
 * in 2.0.0 and re-checked in 2.3.0, 2.4.0, 2.5.0, and 2.6.0; the
 * Standard Schema path still returns the value without writing to it. Zod schemas are themselves immutable under parsing. If that ever
 * changes, give registration its own instance. (Registration now passes a thin wrapper whose
 * `~standard` delegates to this object and only records the raw arguments;
 * @see tools.recordingSchemaFor.)
 */
const compiledSchemas = new WeakMap<ToolEntry, z.ZodObject<z.ZodRawShape>>()

/**
 * The arguments a caller sent, keyed by the parsed object a handler receives.
 *
 * Both transports hand a handler the PARSED arguments (non-strict shapes, so
 * unknown keys are stripped), which is what keeps retired keys out of session
 * state. A handler that has to name what was stripped needs the raw call too:
 * the gateway records it in `parseToolArgs`, and stdio through the recording
 * schema `registerTools` registers (src/tools.ts). A WeakMap, so a parsed
 * object and its raw arguments are collected together.
 */
const suppliedArguments = new WeakMap<object, unknown>()

/** Remember the raw `supplied` arguments behind a `parsed` copy. */
export function recordSuppliedArguments(parsed: unknown, supplied: unknown): void {
  if (parsed !== null && typeof parsed === 'object') suppliedArguments.set(parsed, supplied)
}

/** The raw arguments behind a handler's parsed `args`, or undefined when none were recorded. */
export function suppliedArgumentsOf(args: Record<string, unknown>): unknown {
  return suppliedArguments.get(args)
}

/** The compiled input schema for `entry`, compiling it on first use. */
export function argsSchemaFor(entry: ToolEntry): z.ZodObject<z.ZodRawShape> {
  let schema = compiledSchemas.get(entry)
  if (!schema) {
    schema = z.object(entry.inputShape)
    compiledSchemas.set(entry, schema)
  }
  return schema
}

/**
 * Validate arguments against the tool's own zod shape (plus any cross-field
 * rule) AND return what the handler should actually be given.
 *
 * The parsed value matters, not just the verdict. `z.object(inputShape)` is
 * non-strict, so parsing DROPS unknown and retired keys — that is how
 * `conventions.lawSunsetFreezeYear` stops reaching session state in 0.10.0. The
 * stdio transport gets this for free: the MCP SDK parses with the same compiled
 * schema and hands the handler the result. The HTTP gateway called this function
 * only for its verdict and then invoked the handler with the RAW body, so the
 * two transports disagreed about what a handler sees — over HTTP a retired knob
 * was cloned into `session.conventions` and round-tripped by `export_plan`.
 * Both transports now run on parsed arguments.
 *
 * `plan` is `z.unknown()`, so a full plan document passes through untouched;
 * only the declared object shapes are pruned.
 */
export function parseToolArgs(
  entry: ToolEntry,
  args: Record<string, unknown>,
): { ok: true; args: Record<string, unknown> } | { ok: false; message: string } {
  const parsed = argsSchemaFor(entry).safeParse(args)
  if (!parsed.success) return { ok: false, message: zodIssues(parsed.error) }
  recordSuppliedArguments(parsed.data, args)
  if (entry.crossFieldValidate) {
    const issue = entry.crossFieldValidate(parsed.data as Record<string, unknown>)
    if (issue) return { ok: false, message: issue }
  }
  return { ok: true, args: parsed.data as Record<string, unknown> }
}

/**
 * The verdict half of `parseToolArgs`, kept as the name every test and embedder
 * already uses. Returns an error message, or null when valid.
 */
export function validateToolArgs(entry: ToolEntry, args: Record<string, unknown>): string | null {
  const parsed = parseToolArgs(entry, args)
  return parsed.ok ? null : parsed.message
}
