# Changelog

All notable changes to `@retiregolden/mcp` are documented here. This project
adheres to [Semantic Versioning](https://semver.org/).

## Unreleased

- Update the locked MCP server and development client from 2.5.0 to 2.6.0,
  sharing core 2.6.0, and TypeScript from 7.0.2 to 7.1.2. The frozen v1
  observer remains at 1.32.2 and the committed protocol baseline replays
  unchanged. The server’s schema normalization was re-checked for 2.6.0.

- Move the locked development transitive `es-toolkit` (via `recharts`, from
  `@retiregolden/planner-ui`) from 1.52.0 to 1.54.0 and `hono` (via
  `@hono/node-server` and the v1 MCP SDK) from 4.13.18 to 4.13.28, addressing
  Dependabot alerts #60 and #61. Both are within their existing ranges; the
  published runtime package and `package.json` are unchanged.

- Move the locked development `vite` (an automatically installed peer of Vitest
  and an optional peer of `@vitest/mocker`) from 8.1.6 to 8.1.7, a patch
  update within its existing range.
  No other lockfile entries changed; `package.json` is untouched.

- Move the locked MCP server and exact-pinned development client from 2.4.0
  to 2.5.0 together, sharing `@modelcontextprotocol/core` 2.5.0. Both bring
  `@opentelemetry/api` 1.9.1. The development client and v1 SDK observer
  both update `jose` from 6.2.13 to 6.3.1 and `pkce-challenge` from 5.0.1
  to 5.0.2. The Vitest lockfile peer
  suffix now includes the OpenTelemetry API. The committed protocol baseline
  replays unchanged and the dual-era suite passes.
- Move the locked development `@types/node` from 26.6.11 to 26.6.12 within
  its existing range. Incidental development lockfile updates move
  `@rolldown/pluginutils` from 1.1.1 to 1.1.2 (within rolldown 1.1.8's
  `^1.0.0` range) and `postcss` from 8.5.34 to 8.5.35.

- Override the MCP client and SDK development dependencies’ transitive
  `cross-spawn` from 7.0.6 to 7.1.2 for GHSA-ghv9-86vm-4v8m, a Windows
  security fix. The published runtime package is unchanged.

- Override the development dependency `react-router` from 8.3.1 to 8.5.3,
  addressing three security advisories, and update the CI and publish workflow
  `pnpm/action-setup` pins from 6.1.0 to 6.1.1.

- The development lockfile updates the MCP SDK's transitive `hono` dependency
  from 4.13.13 to 4.13.18 and `@hono/node-server` from 2.1.5 to 2.1.8 for
  dependency fixes within the existing declared ranges.
- The development lockfile moves Vitest from 5.0.5 to 5.1.2, with matching
  `@vitest/mocker` and `@vitest/spy` versions. The declared Vitest range is
  now `^5.1.1`. Development-only transitive updates move
  `@jridgewell/resolve-uri` from 3.1.2 to 3.1.3, `@types/estree` from 1.0.9 to
  1.0.11, `magic-string` from 1.4.3 to 1.4.5, and `tinybench` from 6.2.2 to
  6.2.3.
- The development lockfile moves `@types/node` from 26.6.6 to 26.6.11 within the
  declared `^26.1.1` range.
- The development lockfile moves `@types/react` from 19.3.0 to 19.3.3 within the
  declared `^19.3.0` range, with its `csstype` dependency from 3.2.3 to 3.2.4.
- The development lockfile re-resolves Vite's `rolldown` bundler from 1.1.5 to
  1.1.8 (within Vite's `~1.1.5` range), with its `@rolldown/binding-*` packages
  and `@rolldown/pluginutils` from 1.0.1 to 1.1.1, plus `postcss` from 8.5.32 to
  8.5.34, `source-map-js` from 1.2.2 to 1.3.0, and `@tybys/wasm-util` from
  0.10.4 to 0.10.5. `@rolldown/binding-wasm32-wasi` 1.1.8 pins
  `@napi-rs/wasm-runtime` to exactly 1.1.6 (1.1.5 allowed `^1.1.6`), so that
  optional wasm32-only dependency resolves to 1.1.6 (1.2.6 in 0.13.1).
  Development-only; nothing in the published package changes.
- Calendar start years are limited to 1900–2200 and effective plan spans to
  120 years. Full-plan documents previously accepted outside those bounds must
  be adjusted before import.
- Full plans, calculations, caveats, update batches, and serialized responses
  now have explicit structural and work limits sized above documented household
  usage.
- The opt-in loopback HTTP research gateway now requires a transport-only bearer
  token and the exact bound loopback authority on every request.

## 0.13.1

**Moves the exact `@retiregolden/engine` dependency from 0.5.0 to 0.6.0, and
`highs` with it from 1.15.2 to 1.15.4.** A patch, as 0.11.1 was for engine
0.4.1: no tool, argument, result field or tool description changes, the tool
contract (`schemas/tools.v1.json`) regenerates unchanged, and plans stay
plan-schema 7 with a byte-identical `describe_plan_schema` and `plan-schema`
resource. What changes is figures the engine corrects, for a plan document that
reaches them (below). Engine 0.6.0 is a minor because its `ParameterPack` type
(`@retiregolden/engine/params/types`) gains the required
`contributionLimits.section401a17CompensationLimit`, which breaks a host that
builds a parameter pack itself. This package does not: it never imports
`params/types` or builds a `ParameterPack`, it reads only the engine's state
packs (`stateParamsFor`), every projection takes the engine's own year data, and
no type this package publishes names a parameter pack. So the engine's break
does not reach this package's callers or embedders.

**The `@retiregolden/planner-ui` dev dependency moves from 0.12.0 to 0.13.0**,
whose engine range is `^0.6.0`, so the tree holds one engine. Engine 0.6.0 and
planner-ui 0.13.0 both declare `highs` at exactly 1.15.4, and this package pins
the same version, so the tree also holds one solver. Engine 0.6.0's optimizer
reads HiGHS through the highs package's persistent model API (`withModel`),
which highs 1.15.2 does not have, so on 1.15.2 every solve fails closed. The lockfile otherwise moves only planner-ui's own `idb`
(8.0.3 to 8.0.4, development only).

### Changed (engine 0.6.0)

What engine 0.6.0 corrects, for a plan that reaches it. The typed `household`
path reaches none of it: it refuses wages, writes no employer plan, QCD or HSA
evidence and no New Jersey IRA basis, and a typed single and married plan in
each of the 50 states and the District, with Roth conversions, returned a
byte-identical `run_projection` (detail `years`) under 0.5.0 and 0.6.0.

- **An employer match is measured on wages held to the IRC 401(a)(17)
  compensation limit**, $360,000 for 2026 (Notice 2025-67), growing with the
  other plan limits in later years. Only a plan document with wages above the
  limit and an employer account's `employerMatch` moves. A single filer of 66
  in Texas with $500,000 of wages and an employer traditional account deferring
  $24,500 under a 100% match up to 6% of pay, over a one-year plan: the match is $21,600 where it was
  $24,500, so `run_projection`'s `summary.endingInvestable` falls from
  $1,500,042.39 to $1,496,997.39 ($2,900 less match after a year at the
  account's 5%), `endingEstateHeirTax` by $730.80 (24% of that), and
  `averagePreRetirementSavingsRatePct` from 66.64 to 66.06. With $300,000 of
  wages nothing moves. The engine keeps the match on uncapped wages for an
  account labelled `457b`, and pools a person's wages across employers (its
  CHANGELOG states both limits).
- **Custodian QCD evidence wins over the projection's runtime defaults.** A
  `stateTaxFacts.qcdEventEvidence` row's residency, transaction kind and
  direct-transfer flag are now read, so a full-year New Jersey QCD is priced
  rather than incomplete and a split-interest transfer reaches its refusal. An
  incomplete, unmatched or colliding QCD collection is withheld rather than
  priced: the state year is incomplete and a projection warning
  (`summary.warnings`) names the row.
- **Asserted HSA evidence wins over a runtime zero.** A plan's
  `stateTaxFacts.hsaYearEvidence` deduction is no longer replaced by the zero
  the projection passes when it modeled no contribution (California and New
  Jersey price these facts). The engine's other HSA change, reading the
  residence state's evidence when the runtime has no rows and giving no facts
  without a residence state, fixes its facts adapter; the engine records no
  known projection it changes.
- **New Jersey IRA owner pools** (Worksheet C) keep a partially filled
  exempt-obligation amount, reject a negative one, match basis rows in any
  case and honour an asserted `fullLiquidation`. A projected year with no basis
  evidence uses the modeled December 31 value and the year's distributions,
  QCDs included; a projected QCD with unknown basis stays unpriced
  (`nj-qcd-basis-unknown`).
- **The optimizer reads HiGHS through the highs 1.15.4 persistent model API.**
  The engine reports no figure change, and `run_optimizer_default` in the
  protocol baseline is byte-identical.
- The engine also restates two inherited-IRA approximations as conventions
  (no figure moves) and corrects methodology texts this package does not
  publish.

Not in engine 0.6.0, though the engine's CHANGELOG lists them under Unreleased
beside it: the qualifying-surviving-spouse state filing rows (Georgia,
Virginia, Kansas), Virginia's and Vermont's dependent exemption counts, and the
later New Jersey QCD and Wisconsin and Delaware changes landed after the
`engine-v0.6.0` tag (RetireGolden cac78f74) and wait for a later engine
release. The engine's CHANGELOG (RetireGolden `CHANGELOG.md`, the "Prepared
`@retiregolden/engine` 0.6.0" entry and the entries it references) has the rest.

### Verified

- The protocol baseline was regenerated by `pnpm run baseline:capture` and
  read leaf by leaf; 21 leaves move, and no figure. `meta.enginePackage`
  0.5.0 → 0.6.0 and `meta.solverPackage` 1.15.2 → 1.15.4; the six
  `engineVersion` stamps (`get_session` three times, `export_plan` twice,
  `explain_modeled_result`) with each step's `payloadHash` and `envelopeHash`;
  and the `build_plan` round trip's `argsDigest`, which carries the stamp.
  The inventory, the resources, `run_optimizer_default` and every other step
  are byte-identical. A second capture matched the first byte for byte.
- The goldens pass unregenerated: they are retired full-year Kentucky plans
  with no wages, employer plan, QCD or HSA evidence or New Jersey year.
- `tests/engine060Corrections.test.ts` takes full plan documents through the
  `build_plan` and `run_projection` handlers, one case per correction, each
  expected value derived from the cited authority:
  - A $500,000 earner's match is $21,600 (6% of the $360,000 limit) and a
    $300,000 earner's $18,000 (6% of all pay), each measured as the matched
    plan's ending traditional balance minus its no-match twin's at a 0%
    return.
  - A New Jersey custodian QCD row with no executed distribution is named in
    `summary.warnings` as leaving the year's state QCD collection incomplete.
  - An asserted $4,300 federal HSA deduction on an HSA with no modeled
    contribution adds $399.90 of California tax (9.3% of the Schedule CA
    add-back) to a $150,000 earner's year.
  - A $20,000 New Jersey QCD from two IRAs, one asserting $5,000 of
    exempt-obligation earnings, is taxed on $19,500 by Worksheet C (ratio
    195,000 / 200,000), $31.85 less tax at 6.37% than with neither IRA
    asserting any.

  Run against engine 0.5.0, the four corrected cases fail (a $24,500 match, no
  QCD warning, no HSA add-back, the $5,000 dropped) and only the $300,000
  control passes.
- `pnpm test` (390 tests), `pnpm run build` and `pnpm run test:packed` pass on
  Node 24, and `pnpm run contract:generate` leaves `schemas/tools.v1.json`
  unchanged.

### Dependencies

- **MCP v2 packages move to 2.4.0, plus two patch bumps.** The locked
  `@modelcontextprotocol/server` runtime dependency moves from 2.3.0 to 2.4.0
  (the published `^2.0.0` range is unchanged), and the
  `@modelcontextprotocol/client` dev dependency from 2.3.1 to 2.4.0; both now
  share `@modelcontextprotocol/core` 2.4.0. `@types/node` is locked at 26.6.6
  (from 26.6.5; range unchanged). The frozen v1 observer,
  `@modelcontextprotocol/sdk`, is re-pinned from 1.32.1 to 1.32.2 by the
  documented procedure: the full baseline was re-captured through 1.32.2 and is
  byte-identical to the committed one except `meta.sdkPackage`, so that is the
  only baseline change. The tool contract regenerates unchanged, and the suite
  runs the same 385 tests. The lockfile refresh also moves two development-only
  transitive packages: `tslib` 2.8.1 to 2.9.1 (through `@emnapi/*` and
  `@tybys/wasm-util`) and `postcss` 8.5.31 to 8.5.32 (through `vite`). The
  server's `normalizeRawShapeSchema` was re-checked at 2.4.0: its body is
  unchanged from 2.3.0, so the shared compiled-schema note in
  `src/toolTable.ts` still holds.
- **Four development-only patch bumps, with no change to the published
  package's dependency tree.** The `@modelcontextprotocol/client` dev
  dependency moves from 2.3.0 to 2.3.1 (it brings its own
  `@modelcontextprotocol/core` 2.3.1; the server stays on 2.3.0). `vitest` is
  locked at 5.0.5 (from 5.0.1; range unchanged), and `@types/node` at 26.6.5
  (from 26.6.2; range unchanged). The frozen v1 observer,
  `@modelcontextprotocol/sdk`, is re-pinned from 1.32.0 to 1.32.1 by the
  documented procedure: the full baseline was re-captured through 1.32.1 and is
  byte-identical to the committed one except `meta.sdkPackage`, so that is the
  only baseline change. The suite runs the same 385 tests.
- **`zod` moves from 4.4.3 to 4.6.7**, which clears GHSA-mrhx-c7xc-m3w5
  (high: zod before 4.6.6 can exhaust memory validating oversized
  constrained collections, and this server validates untrusted tool
  arguments with it). The published input schemas in `schemas/tools.v1.json`
  change only in how zod 4.6 emits JSON Schema, with no tool, argument or
  result change. Nullable strings are written as `"type": ["string", "null"]`
  instead of an equivalent `anyOf`. The two-number tuples
  (`conventions.irmaaLookbackMagis`, `household.pre_horizon_magi`) now carry
  `items: false`, `minItems: 2` and `maxItems: 2`, so the schema states the
  length the server already enforced. The protocol baseline was re-captured
  deliberately for the bump. Only those `tools/list` schema fields, the
  inventory hash and `meta.zodPackage` change.
- **`@modelcontextprotocol/server` is now locked, tested and packed at 2.3.0
  (from 2.0.0); the declared range stays `^2.0.0`.** No tool, argument, result
  or protocol field changes, and the committed protocol baseline replays
  unchanged. One upstream change matters to programmatic embedders: from 2.3.0
  a `McpServer` serves one connection at a time (a second `connect()` rejects
  with `ALREADY_CONNECTED`). Build a server and call `registerTools` on it per
  connection, as this package's own stdio entry point does. The range already
  admitted 2.3.0, so an embedder's install could resolve it before this change.
- **The `@modelcontextprotocol/client` dev dependency moves from 2.0.0 to
  2.3.0.** It is the client the tests and the protocol baseline's in-memory
  lane connect with. The committed baseline replays unchanged through it, so
  nothing was regenerated; the frozen v1 observer (`@modelcontextprotocol/sdk`)
  is a separate pin.
- **The frozen v1 observer, the `@modelcontextprotocol/sdk` dev dependency, is
  re-pinned from 1.30.0 to 1.32.0, a decision the maintainer approved.** It is
  the stdio client the protocol baseline is observed through. Before the move,
  the full baseline was re-captured through 1.32.0 and compared with the
  committed one: every `inventory`, resource, `payloadHash` and `envelopeHash`
  value is byte-identical. Only `meta.sdkPackage` changes, which records the
  new observer. The 1.31.0–1.32.0 client changes (an OAuth credential `issuer`
  field, same-origin-only redirects, accepting omitted `arguments`) do not
  reach this stdio observer's captures.
- **The `@types/node` dev dependency is locked at 26.6.2 (from 26.2.0)**; the
  declared range stays `^26.1.1`. Its `undici-types` dependency moves with it
  (8.3.0 → 8.9.0), and the `vite`/`vitest` lock entries are re-keyed on the new
  `@types/node` version without changing their own versions. Type declarations
  only, so nothing at runtime changes.
- **The `vitest` dev dependency moves from 4.1.11 to 5.0.1** (range `^4.1.10` →
  `^5.0.1`), a major version of the test runner only. No test, config or
  runtime source changes (the shipped `package.json` changes only in its
  `devDependencies`), and the suite runs the same 385 tests. Its own
  dependencies move with it in the lockfile (`@vitest/*`, `chai`, `tinybench`,
  `std-env` and similar; `tinyexec` goes from 1.3.1 to 1.3.0 because vitest
  5.0.1 pins it exactly); none of them is in the published package's
  dependency tree. vitest 5 declares `node: ^22.12.0 || ^24.0.0 || >=26.0.0`,
  so the development toolchain no longer supports Node 25: develop on Node 24
  or 26+. The published package's own `engines.node` (`>=24`) is unchanged.

## 0.13.0

**`run_optimizer` returns engine 0.5.0's conversion optimizer: a solve with no
solution publishes no figures and names the year the plan's projection runs
short, the solver is read at full precision and stops at a node limit instead
of a clock, and `endingAfterTax` is stated on the projection's today's-dollar
basis.** A minor, because `run_optimizer`'s output changes meaning: `lifetimeTax`
can now be null (`endingAfterTax` already could), a status value is added, and
every `endingAfterTax` moves. The tool
returns the engine's schedule whole and its tool schema does not type it, so
each change reaches callers as the engine publishes it (engine decision
D-OPTIMIZER-SOLVER-OUTPUT, RetireGolden#793).

**The release moves the exact `@retiregolden/engine` dependency from 0.4.3 to
0.5.0, and the `@retiregolden/planner-ui` dev dependency from 0.11.0 to
0.12.0**, whose engine range is `^0.5.0`, so the tree holds one engine. `highs`
stays at 1.15.2, which engine 0.5.0 now declares exactly too (0.4.3 declared
`^1.15.2`). Plans stay plan-schema 7, and no other tool, argument or result
field changes.

### Changed (wire-visible): `run_optimizer`

- **No solution, no figures.** When the solver finds no feasible solution (an
  infeasible model, or a limit reached before any incumbent),
  `schedule.endingAfterTax` and `schedule.lifetimeTax` are null,
  `schedule.schedule` and `schedule.conversions` are empty and
  `schedule.conversionTotal` is 0, and the new `schedule.projectionDepletionYear`
  gives the depletion year of the plan's own projection (null when it does not
  deplete). 0.12.0 returned the solver's objective as `endingAfterTax`
  (infinite, so JSON null, when the model has IRMAA binaries, and 0 when it has
  none), a `lifetimeTax` of 0 and a row of zeros per year. A 10-year single
  Kentucky plan spending $90,000 a year on $130,000 of savings is infeasible
  either way: 0.12.0 returned `lifetimeTax: 0` and ten zero rows, 0.13.0
  returns nulls, no rows and `projectionDepletionYear: 2027`, the
  `depletionYear` `run_projection` reports. The result is still `ok: true` with
  the status and the exact-ledger `tournament`. A caller that reads either
  figure must handle null.
- **Full precision.** Per-year amounts and conversions are read from HiGHS's
  raw solution and rounded to cents, where the highs package's
  six-significant-digit parse published a $107,028.88 conversion as $107,029.
  Figures move by up to half a unit in the sixth significant digit: up to
  $0.50 on a six-figure balance. If the raw solution is missing or does not
  parse, the engine throws, and `run_optimizer` returns that as any solver
  failure: `ok: false` with `OPTIMIZER_FAILED`.
- **A node limit, status `node-limit`.** The solve stops at 5,000
  branch-and-bound nodes with status `'node-limit'` and the incumbent it held,
  so a plan stops at the same schedule on any machine. The time limit rises
  from 10 to 60 seconds and is now a guard against a hang: `'timeout'` appears
  only on a machine too slow to reach the node limit in 60 seconds. A plan that
  stopped at 10 seconds can take longer to return (the engine reports its
  rmd-irmaa example stopping at the node limit in about 8 seconds).
- **`endingAfterTax` on the projection's basis.** The objective is deflated by
  the plan's general-inflation factor for its last year (n − 1 years), the
  basis of the projection's today's dollars, where 0.12.0 deflated over n
  years. Every `endingAfterTax` with a solution moves by one year of the plan's
  inflation (a factor of 1.025 at 2.5 percent), plus cents. It is still the
  solver's own figure, not the projection of the schedule.
- **Property-sale proceeds and a death benefit are the year's cash** in the
  solver's model: a planned sale's net proceeds and a permanent-life death
  benefit. A plan with neither solves the same model. The engine's
  example-couple, with a $350,000 death benefit, moves from $1,102,321.89 to
  $1,353,421.34 (`endingAfterTax`) and from $494,228.41 to $475,933.01
  (`lifetimeTax`).
- The tool description says that the schedule's dollar figures are the
  solver's own, not the plan's projection, and what a solve with no solution
  returns. Programmatic callers of `adapter.runOptimizer` see the engine's
  types: `endingAfterTax` and `lifetimeTax` are `number | null`, and `status`
  includes `'node-limit'`. The description also names each status: `node-limit`
  is the solver's search limit, its figures describing the best schedule it had,
  and `timeout` is its 60-second guard.
- The skill (`skills/retiregolden/SKILL.md`) says that a `run_optimizer` with no
  solution is still `ok: true`, with null figures, no rows and
  `projectionDepletionYear`, so an assistant says the plan runs short rather
  than quoting $0.

The engine's CHANGELOG (RetireGolden `CHANGELOG.md`, the entries above
"Prepared `@retiregolden/engine` 0.4.3") has the rest: the restated optimizer
calculation records, the output census that now covers the whole schedule this
tool returns, and text fixes that move no figure.

### Verified

- The protocol baseline was regenerated and read leaf by leaf; 79 leaves move,
  each for one of these reasons:
  - **`run_optimizer_default`** (the 10-year single Kentucky fixture, 2.5
    percent inflation; status `optimal` before and after). `endingAfterTax`
    moves from $775,795.86 to $795,190.74, a factor of 1.02499998: the basis
    change. Recomputed from the published 2035 balances with the engine's
    eight-decimal weights, the same solution gives $775,795.86 deflated over
    10 years and $795,190.74 over 9, so only the basis moved; the $0.02 short
    of exactly 1.025 times is the conversion tie-break ($0.000001 per converted
    dollar, $0.27 here), which is not deflated, and the weights' rounding. Full
    precision moves 45 of the 110 per-year amounts and 8 of the 10 conversions
    by cents, each old figure the six-significant-digit reading of the new one
    (the largest, 2026's ending traditional balance, $760,404 to $760,403.50),
    and `conversionTotal` from $272,086.10 to $272,086.26. `lifetimeTax` stays
    $27,757.51: it is recomputed from each year's taxable ordinary income,
    which moves by a cent in two years. No `projectionDepletionYear` appears
    (the solve has a solution), and the tournament and warnings do not move.
    With the step's payload and envelope digests, 57 leaves.
  - **The inventory**: the `run_optimizer` description and the inventory
    digest.
  - **The engine stamp**: `meta.enginePackage` and the six `engineVersion`
    stamps, 0.4.3 → 0.5.0 (`get_session` three times, `export_plan` twice,
    `explain_modeled_result`), with their digests and the `build_plan` round
    trip's argument digest, which carries one (recomputed from the recorded
    export, it matches).
- No other tool moves. The projection, Monte Carlo, `batch_evaluate`,
  `solve_max_spending` and `compare_scenarios` steps are byte-identical; none
  reads the optimizer. The baseline has no solve without a solution and none
  stopped at a limit, so neither the null figures nor `node-limit` appears in
  it. A new test (`tests/adapter.extended.test.ts`, "runOptimizer with no
  solution") pins the no-solution shape on the single Kentucky fixture spending
  $90,000 a year on $130,000 of savings: `ok: true`, status `infeasible`, null
  figures, no rows or conversions, a total of 0, and `projectionDepletionYear`
  equal to `run_projection`'s `depletionYear`. `node-limit` is the engine's own
  tested status; no fixture here reaches 5,000 nodes.
- The baseline replays' time budgets cover two captures that can each reach
  the optimizer's 60-second guard under contention: 180 seconds for the
  protocol replay (was 120) and 360 for the packed one (was 300).
- The goldens pass unregenerated: they run the projection, Monte Carlo and
  batch evaluation, never the optimizer, and `pnpm run goldens:print` prints
  every committed literal unchanged.
- The lockfile moves only the engine and planner-ui entries, resolved from npm
  (integrity `sha512-ypPfJt6T…` and `sha512-S+kygapv…`), and `pnpm why` finds
  one engine, 0.5.0, and one `highs`, 1.15.2.
- `pnpm test`, `pnpm run build` and `pnpm run test:packed` pass (the packed
  artifact installs one engine at 0.5.0 and one `highs` at 1.15.2 through
  npm). `pnpm run contract:generate` leaves `schemas/tools.v1.json` unchanged:
  it publishes input schemas, and `run_optimizer` takes no input.

## 0.12.0

**`run_monte_carlo` with no arguments now runs the RetireGolden app's headline
Monte Carlo configuration, and `compare_scenarios` publishes the app's
Compare-page comparison of the two after-tax estates, with its money basis,
beside the nominal delta, which is renamed.** A minor, because default outputs
change and a result field is renamed. Both were known differences from the app
when 0.11.0 shipped. Everything those two changes read has been in the engine
since 0.4.0 (`headlineMonteCarloOptions`, `DEFAULT_MONTE_CARLO_SEED`,
`buildLognormalModelConfigForPlan`, `comparePlanHeadlines`).

**The release also moves the exact `@retiregolden/engine` dependency from 0.4.1
to 0.4.3**, a patch of state income tax and required-distribution corrections
(below). Engine 0.4.2 was never published; 0.4.3 contains it. The engine move
changes no tool, argument or result field, and plans stay plan-schema 7.
`@retiregolden/planner-ui` stays 0.11.0: its `^0.4.0` admits 0.4.3, and the
tree holds one engine. `highs` stays at 1.15.2, still the version in the engine
repository's lockfile at the 0.4.3 commit (RetireGolden 084ee643 resolves
`highs@1.15.2`), and engine 0.4.3 still declares `^1.15.2`.

### Changed (wire-visible)

- **`run_monte_carlo` defaults to the app's headline run** (the engine's
  `headlineMonteCarloOptions`, decision D-MC-DEFAULT-SEED): 1,000 paths where
  0.11.x ran 200, the engine's `DEFAULT_MONTE_CARLO_SEED` (6,221,293, 0x5eeded)
  where it used 42, and the lognormal model the engine builds from the plan
  (`buildLognormalModelConfigForPlan`: the plan's inflation mean, 12 percent
  return volatility, and per-asset-class shocks when an account holds an asset
  allocation) where it built a plain lognormal model. Priced with the tax stack
  the app runs, with no stochastic longevity and no care shock, that is every
  condition the engine names for a host to show the app's rate, so a defaulted
  `successRate` is now the rate the app shows for the same plan document and
  start year. On the parity suite's Kentucky couple (a 30-year plan from 2026)
  the default success rate is 84.0 percent; 0.11.x's defaults gave 83.5. On
  the MFJ test fixture both give 100 percent, and the median ending investable
  balance moves from $2,828,144.72 to $2,567,617.46: different paths, not a
  different model, since that plan holds no allocated account.
- **Each argument replaces only its own default.** An explicit `seed` or
  `pathCount` wins as before; an explicit `returnVolPct` rebuilds the plan's own
  model at that volatility. On a plan with no allocated account the model is the
  plain one 0.11.x built, so a run that names its seed and path count returns
  exactly what 0.11.x returned. On a plan with an allocated account every run
  now draws the per-class shocks the app's model draws, so even such a run
  moves.
- **A defaulted run costs about five times as much** (five times the paths):
  about 11.6 seconds for the Kentucky couple on a development machine, where
  0.11.x's default took 2.2. Path i is the same market at any `pathCount`, so a
  smaller count is a quick look at the first paths of the headline run.
- The tool description and the `pathCount`, `seed` and `returnVolPct` input
  descriptions state the defaults and where they come from; the result still
  echoes `pathCount`, `seed` and `returnVolPct`. The programmatic
  `adapter.MC_DEFAULT_PATH_COUNT`, `adapter.MC_DEFAULT_SEED` and
  `adapter.MC_DEFAULT_RETURN_VOL_PCT` are now the engine's constants: 1000,
  6221293 and 12.
- **`compare_scenarios` gains `headline`**, the engine's `comparePlanHeadlines`
  over the two projections and summaries the tool reports, as the app's Compare
  page reads it (owner decision R13): `headline.moneyBasis`, `headline.endYear`
  (each plan's last projection year and the difference) and
  `headline.endingAfterTaxEstate` (both estates and their delta, Plan B the
  proposal minus Plan A the baseline). The basis is `nominal` when the plans end
  in the same year and `today` (start-year dollars, each estate divided by its
  own plan's published inflation factor at its own end year) when they do not.
  A pair the engine refuses to compare returns `COMPARISON_FAILED` with the
  engine's reason. The headline adds one refusal 0.11.x did not have: a side
  with no birth date (`PlanHeadlineRefusal`), and such a pair now loses the
  nominal delta and the summaries too, since both come from one call. A parsed
  plan always carries the birth date, so this is not expected in practice.
- **`deltaEndingAfterTaxEstate` is renamed `deltaEndingAfterTaxEstateNominal`**,
  with the same value as before: each estate in its own plan's last-year
  dollars, subtracted as they are. Redefining the old name would have changed
  what it meant for every caller that reads it, without a word; keeping it
  would have left the obvious name on the basis the app does not show. Renamed,
  a caller that reads the old name gets nothing instead of a different number,
  and the new name says its basis. When the two plans end in the same year (the
  common case: one household, another policy) the two deltas are one number.
  When they do not, the nominal one counts inflation as a difference between
  the plans: the Kentucky couple at 30 and 35 years from 2026 ends with
  $3,265,770.78 in 2055 and $3,468,227.63 in 2060, a nominal delta of
  +$202,456.85, while in today's dollars the estates are $1,595,855.64 and
  $1,497,946.04, a delta of −$97,909.59.

### Changed (engine 0.4.3)

What engine 0.4.2 and 0.4.3 correct, for a plan that reaches it. No recorded
figure here moves: every protocol-baseline fixture and golden is a full-year
Kentucky plan with an untagged pension, no state move and no inherited IRA.

- **Military retired pay and Survivor Benefit Plan annuities take each state's
  own rule.** A pension whose `source` is `militaryRetirement` or
  `militarySurvivor` now takes the state's own subtraction first, per
  recipient, where engine 0.4.1 priced it under the state's general retirement
  rules: in full in Wisconsin, Indiana, Minnesota, Louisiana, Maine, Michigan,
  Oklahoma and Pennsylvania; capped or age-tested in Colorado, Maryland,
  Georgia, New Mexico and Montana; and in Kansas with no plan code. A single
  filer with a $100,000 military pension in 2026 paid $2,950.00 of Indiana tax
  and now pays $0.00, and $3,691.60 of Colorado tax at 60, now $2,811.60.
  Military retired pay is no longer an early distribution at any age (South
  Carolina under 59½: $4,244.00 and incomplete, now $0.00 and complete), and
  Missouri taxes a survivor annuity as a public pension ($0.00 at 60, now
  $1,461.22). The typed `household` path writes an untagged pension, so only a
  plan document reaches this. No baseline fixture or golden carries a military
  pension.
- **Utah's credits are priced in every projected year.** Through engine 0.4.1
  every projected Utah year withheld the retirement, Social Security and
  military credits and was marked incomplete, an ordinary plan's included: the
  credit election asked for Utah's MAGI additions, which the projection never
  supplied. Single filers, 2026: born 1956 with Social Security and $20,000 of
  other income, $1,063.55 and incomplete, now $890.00; born 1950 with $25,920
  of Social Security and a $20,000 pension, $1,067.11 and incomplete, now
  $617.11; born 1960 with $60,000 of other income, $2,670.00 either way, now
  complete. The Social Security credit now phases out on income after the
  railroad retirement subtraction, as the 2025 TC-40 worksheet computes it. A
  typed Utah `household` reaches this. No baseline fixture or golden is in
  Utah.
- **New Jersey's personal exemptions** (N.J.S.A. 54A:3-1), none of which was
  modeled, now come off New Jersey gross income: $1,000 for the taxpayer and
  for a spouse on a joint return, $1,000 more for each 65 or older, $1,000 for
  each blind or disabled and $6,000 for each honorably discharged veteran.
  $50,000 of income in 2026: single at 60, $1,270.00, now $1,214.75; joint,
  both 60, $805.00, now $770.00. A typed New Jersey `household` takes the
  personal and age exemptions; blindness comes from a plan's stored
  eligibility, disability from a pension marked for a disabled recipient, and
  the veteran exemption from a pension tagged Military retirement, which only a
  plan document carries. No baseline fixture or golden is in New Jersey.
- **The District of Columbia's standard deduction** now rests on its permanent
  law (D.C. Law 26-189, in force October 2, 2026). No figure moves: $15,000
  single and $30,000 joint for 2026.
- **Pooled spousal-election RMDs.** In the year a surviving spouse's
  treat-as-own election takes effect on two or more inherited IRAs from one
  decedent, each IRA's owner RMD is now figured on its own prior December 31
  balance (Treas. Reg. 1.408-8), where every IRA took it on the pool's one
  shared reference balance, and a distribution taken before the election
  counts once toward the pool. A $29,600 IRA pooled with a $100,000 one under a
  $100,000 reference, owner 75: $4,065.04 required on the $29,600 IRA and
  $8,130.08 for the owner, now $1,203.25 and $5,268.29. Only a plan document
  with spousal election facts reaches this. No baseline fixture or golden
  holds an inherited IRA.
- **A year split between two states is priced by each state's own part-year
  method** (phase 1 in engine 0.4.2, phase 2 in 0.4.3). Through 0.4.1 every
  state but Virginia priced its part of the year as the months' share of a
  full-year resident's tax. Now the resident-period states tax the income of
  the months resident on their ordinary schedule, and the income-percentage
  states take the tax on the whole year's income as if resident, times their
  own income ratio; a dated distribution or QCD goes whole into the slice of
  its month, Social Security by the months it is paid, and each slice sees the
  year's household facts. A single filer of 50, resident six months in the
  state and six in Texas, with $100,000 of ordinary income spread over the
  year: New Jersey $2,090.03, now $1,242.38; Hawaii $2,941.60, now $2,395.20;
  Wisconsin $1,798.39, now $2,232.31. Only a plan document with
  `household.stateMoves` splits a year; the typed path writes none. No
  baseline fixture or golden moves between states.
- **Kentucky's part-year cap.** A Kentucky slice takes the pension income
  received while resident up to the whole $31,110 exclusion, as its 2025
  Schedule P does, where 0.4.1 prorated the cap by the months. A full-year
  Kentucky resident's exclusion does not change, so no baseline fixture or
  golden moves.

The engine's CHANGELOG (RetireGolden `CHANGELOG.md`, the entries above
"Prepared `@retiregolden/engine` 0.4.1") has the rest: each state's part-year
method and the form it follows, the limits that remain, and the changes that
move no MCP figure (the stated limits of state military pricing, the Railroad
Tier I label, and the app's bundle headroom).

### Verified

- The protocol baseline was regenerated and read leaf by leaf. The inventory
  moves (the `run_monte_carlo` and `compare_scenarios` descriptions, new
  `pathCount` and `seed` input descriptions, the `returnVolPct` description,
  and so the inventory digest), and so does the `compare_scenarios` step:
  `deltaEndingAfterTaxEstate: 0` becomes `deltaEndingAfterTaxEstateNominal: 0`
  and `headline` is added (basis `nominal`, both plans ending in 2035, both
  estates $983,477.50, delta 0), with that step's payload and envelope digests.
  No figure moves. The seeded Monte Carlo step names its seed (7) and path
  count (300) and its plan holds no allocated account, so its model
  configuration is the one 0.11.x built and its payload is byte-identical.
  The engine move adds only `meta.enginePackage` and the six `engineVersion`
  stamps, 0.4.1 → 0.4.3 (`get_session` three times, `export_plan` twice,
  `explain_modeled_result`), with the `build_plan` round trip's argument
  digest, which carries the stamp (recomputed from the recorded export, it
  matches). No other leaf moves, so every recorded figure is byte-identical
  across the move.
- The goldens pass unregenerated for the same reason: every Monte Carlo golden
  is a 300-path, seed-7 run on a plan with no allocated account. Across the
  engine move, `pnpm run goldens:print` prints every committed literal
  unchanged.
- The figures above, computed on engine 0.4.1, were recomputed on 0.4.3 and
  hold: the Kentucky couple's 84.0 and 83.5 percent, the MFJ fixture's
  $2,567,617.46 and $2,828,144.72, and the 30- and 35-year comparison's
  estates and deltas.
- The lockfile moves only the engine entry, resolved from npm (integrity
  `sha512-ITX3pZK7…`), and `pnpm why` finds one engine, 0.4.3, and one
  `highs`, 1.15.2.
- New tests: the browser-parity suite runs the app's headline construction
  (`headlineMonteCarloOptions`, `createMarketModel`, the app's tax stack) beside
  `run_monte_carlo` on a single-return plan and on one with an allocated
  account, and the Compare page's `comparePlanHeadlines` beside
  `compare_scenarios` for plans ending in the same year and five years apart;
  wiring tests hold that the defaults reach the engine as the headline options
  (1,000 paths, checked where they are handed over, without a 1,000-path run),
  that each argument replaces only its own default, and that `headline` is the
  engine's. Reverting the default seed, the model, the path count, the
  headline delta or its basis each fails the suite.
- `pnpm test`, `pnpm run build` and `pnpm run test:packed` pass (the packed
  artifact installs one engine at 0.4.3 and one `highs` at 1.15.2 through
  npm), and `pnpm run contract:generate` rewrote `schemas/tools.v1.json` with
  the three `run_monte_carlo` input descriptions.

## 0.11.1

**Moves the exact `@retiregolden/engine` dependency from 0.4.0 to 0.4.1, a patch
of state income tax fixes.** No tool, argument or result shape changes, and
plans stay plan-schema 7. `@retiregolden/planner-ui` stays 0.11.0: its
`^0.4.0` admits 0.4.1, and the tree holds one engine. `highs` stays at 1.15.2,
still the version in the engine repository's lockfile at the 0.4.1 commit
(RetireGolden 3a6e845b resolves `highs@1.15.2`).

### Changed

- **State income tax, as engine 0.4.1 corrects it.** Virginia's age deduction
  ($12,000 for each taxpayer 65 or older, reduced dollar for dollar above
  $50,000 of adjusted federal AGI single or $75,000 married) is applied again,
  as Form 760's worksheet computes it: since engine #710 no projected Virginia
  year took it, so a couple both 70 with $60,000 of pensions now pays $622.00
  of 2026 Virginia tax, not $1,987.30. Virginia's $800 aged exemption counts a
  January 1 birthday, and a part-year resident is taxed as Form 760PY taxes
  one. Kansas flags a missing plan code only where the code decides the tax,
  so an IRA, a private pension or a 401(k), 401(a) or 457(b) plan no longer
  shows incomplete years for it, and it subtracts Washburn University's
  403(b). A Roth conversion follows each state's own rule instead of counting
  as a retirement distribution everywhere: Maine gives it no pension
  deduction, Pennsylvania does not tax it, South Carolina counts it toward the
  $3,000 deduction at any age, and Michigan and New York count it only when it
  is made at 59 and a half or older. Connecticut subtracts IRA distributions,
  conversions included, on its federal-AGI schedule (all of them below $75,000,
  $100,000 joint; none from $100,000, $150,000 joint) and nothing of a Roth
  IRA's taxable earnings, where it subtracted every IRA dollar at any income.
  New Jersey's pension exclusion is income-tested and per return: up to
  $75,000, or $100,000 joint, at $100,000 of income or less, stepping down to
  nothing above $150,000, where it gave $50,000 to each member 62 or older.
  Until this release MCP 0.11.0's state tax had each of these defects. Two
  more engine changes move no figure: Colorado's 2026 rate is confirmed (no
  TABOR cut), and the engine's changelog now records #710, which the 0.11.0
  entry below traced from the engine's history.

### Verified

- Every recorded figure here is a Kentucky plan: the protocol baseline's
  fixtures, both golden sets and the browser-parity household (whose
  comparison twin is in Florida). California and Texas appear only in
  input-validation tests, and California also in the engine-values parity
  test, which records no literals and recomputes the engine comparison at
  run time. None is in a state engine 0.4.1 corrects, and
  Kentucky's treatment does not change, so the goldens pass unregenerated.
- The protocol baseline was regenerated and read leaf by leaf. Only
  `meta.enginePackage` and the six `engineVersion` stamps move, 0.4.0 → 0.4.1
  (`get_session` three times, `export_plan` twice, `explain_modeled_result`),
  with the `build_plan` round trip's argument digest, which carries the stamp.
  No figure, tool, resource or schema moves.
- The lockfile moves only the engine entry, resolved from npm (integrity
  `sha512-VPj04CY8…`).
- `pnpm test`, `pnpm run build` and `pnpm run test:packed` pass, and
  `pnpm run contract:generate` leaves `schemas/tools.v1.json` unchanged.

## 0.11.0

**Moves the exact `@retiregolden/engine` dependency from 0.3.0 to 0.4.0 and the
`@retiregolden/planner-ui` dev dependency from 0.10.0 to 0.11.0, and ships the
host changes engine 0.4.0 assigns to this package.** A minor, because the wire
surface moves: plans are plan-schema v7, which engine 0.3.x (and so every
earlier release of this package) refuses; a build that names no `startYear`
starts in the clock's year instead of 2026; `build_plan`, `update_plan` and
`compare_scenarios` refuse a plan the engine's start-year check rejects, and
`validate_plan` reports it; seven tools echo the
`startYear` they ran from and four return the projection's `warnings`; and the
programmatic API loses `DEFAULT_START_YEAR`. The protocol baseline and the
golden numbers were regenerated, and every figure that moved is traced to the
engine change that moves it under **Verified**. `highs` stays at 1.15.2, the
version in the engine repository's lockfile at the 0.4.0 commit; engine 0.4.0
still declares `^1.15.2`.

Until this release the MCP priced no 2027 ACA premium tax credit, because
engine 0.3.0 has none. Engine 0.4.0 prices the 2027 credit from its published
figures (engine #750, Rev. Proc. 2026-26 and the HHS 2026 poverty guidelines),
so a plan with Marketplace coverage in 2027 now shows a credit in that year;
2028 and later stay unpriced until their figures are published. The typed
`household` path sets `applyAcaCredit: false`, so only a full plan document
with Marketplace coverage reaches it.

### Changed (wire-visible)

- **Plan schema v7.** `describe_plan_schema` and the `plan-schema` resource
  serve the engine's v7 schema (`https://retiregolden.org/schemas/plan/v7.json`;
  v6 came with the engine's premium-credit contracts, v7 with its people-order
  change: `expenses.phasesAgeOf`, `contributionScheduleAgeOf`, and an owner on
  every pension and annuity). Every plan this package builds or exports carries
  `schemaVersion: 7` and four fact blocks engine 0.4.0's `parsePlan` writes
  empty when a plan has none (`annualFederalTaxFacts`, `stateTaxFacts`,
  `inheritedRothTaxCharacterPools`, `employerElectiveDeferralHistory`). A v1 to
  v6 document still imports, migrated forward with the plan-schema migration
  caveat; a v7 export does not open in 0.10.0 or earlier.
- **The default start year follows the clock.** A `build_plan` that names no
  `startYear` starts in the clock's calendar year on the local calendar, as the
  RetireGolden app projects a user's plan and as RetireGolden Pro's MCP host
  does (`guiStartYear()`). Through 0.10.0 it was the literal 2026, so from
  1 January 2027 the same document would have answered differently here and in
  the app. A session's `startYear` before any build (what `get_session`
  reports, and what `validate_plan` and `compare_scenarios` judge against when
  they name no year) is the clock's year too, and `clear_session` returns it
  there instead of keeping the last build's year, so before any build every
  path judges a plan in the same year. Pass `startYear` to reproduce a
  projection from another year: an exported plan carries it.
- **Plans are stamped from the same clock.** A typed build's `createdAtIso` and
  `updatedAtIso` are the build instant, not a frozen `2026-01-01T00:00:00.000Z`,
  and `update_plan` advances `updatedAtIso` from the session's clock instead of
  `Date.now()` (still strictly past the prior value).
- **Every tool that takes in or prices a plan document runs the engine's
  start-year check.** Engine 0.4.0's `parsePlan` no longer refuses an elected
  pension lump sum dated before the plan starts, and leaves that check
  (`asOfIssues`) to the host. Without it the ledger would model a pension that
  pays nothing and a rollover credited in no year. The engine's issue,
  `accounts.N.lumpSumOffer.electionYear: The lump-sum election is dated …`,
  names both restatements, and every tool below returns it as written:
  - `build_plan` refuses such a plan, against its start year.
  - `update_plan` refuses the edit as `INVALID_PLAN`, against the session's
    start year, and leaves the session plan untouched.
  - `compare_scenarios` refuses a side as `INVALID_PLAN_A` or `INVALID_PLAN_B`,
    against the start year it projects both sides from.
  - `validate_plan` reports the issue as a validation error, against the
    `startYear` it is given (a new optional argument) or the session's.

  Every arm of `compare_scenarios` and `validate_plan` echoes the year it
  judged, including a side that does not parse and `validate_plan`'s
  `NO_PLAN`.
- **Every projecting tool echoes the `startYear` it ran from.**
  `run_monte_carlo`, `batch_evaluate`, `run_optimizer`, `solve_max_spending`,
  `compare_scenarios` (its argument or the session's), `explain_modeled_result`
  and `update_plan` gain a top-level `startYear`, beside `build_plan`'s and
  `run_projection`'s.
- **The projection's warnings reach the tools that publish something else.**
  `run_monte_carlo`, `batch_evaluate`, `run_optimizer` and `solve_max_spending`
  return `warnings`, the engine's list for the session plan's own deterministic
  projection, the same list `run_projection` returns as `summary.warnings`.
  They returned none, which dropped, among others, the engine's warning that a
  pension's lump-sum offer year has passed and the pension pays its annuity.
  The cost is one extra deterministic projection per `run_monte_carlo`,
  `batch_evaluate` and `run_optimizer` call (`solve_max_spending` reads the
  baseline it already runs), paid for those warnings, and a conversion-free
  run for each published summary of a plan that converts, paid for FI parity
  with the app (below).
- **`solve_max_spending` publishes the engine's whole answer.** Beside
  `maxBaseAnnual` (the published amount, rounded down to $100) it returns
  `feasibleBaseAnnual` (the highest level that passed), `maxBaseAnnualRounding`
  (`'down-to-hundred'`, or `'none'` when the engine publishes the exact amount),
  `maxBaseAnnualNote` (the engine's own sentence saying why it did, under
  guardrail spending or a required floor, passed through as the string the
  engine writes; null otherwise) and `sustainsCurrentBase` (the
  engine's verdict on today's base spending). The slack is measured from the
  rounded amount, so it can read between −$100 and 0 beside a base the plan
  sustains: the protocol baseline's single household, set to spend $121,450,
  sustains it, and the engine publishes $121,400 with a slack of −$50. When the
  engine judges the base sustained and its slack is negative,
  `spendingSlackDollars` is now `null` and `spendingSlackNote` says the base is
  sustained with less than $100 a year to spare, as the app's spending page
  shows "Under $100/yr". A negative slack beside a base the engine does not
  judge sustained is published as before.
- **`batch_evaluate` respects Social Security claims already made**, by the
  engine's one test for them (`socialSecurity/openClaims`: the claim year,
  birth year plus the claim age's whole years, is before the start year). A
  person whose stored claim is already made keeps it in every row, as the
  engine holds such a claim fixed in its own claim-age searches; a row that
  asked for a different age for them is still priced, on the claim made, and
  its caveats say so. A row that asks for a claim age whose claim year falls
  before the start year fails with `ok: false`, naming the person, that year
  and the earliest claim age still open: the claim would be backdated, and the
  engine's claim-age grid never offers it. Before, every row wrote every
  person's claim age, so a sweep could price claims the household cannot make.
- **Fields the engine or the typed inputs drop are named.** When `parsePlan`
  drops fields this engine does not read, which is how engine 0.3.0 lost
  `incomes[].disability.onsetMonth`, or a typed `build_plan` input strips a key
  it does not declare, the tool that took them in now says so and refuses
  nothing. It names up to five dropped paths and counts the rest; an array item
  past the end of what was kept is named by index (`accounts.3`).
  - Typed `build_plan`: the `household`, `policy`, `assumptions` and
    `conversion` schemas are plain `z.object`s, which strip an undeclared key
    rather than refuse the call, so `onsetMonth` on a person was lost without a
    word. A `fields dropped:` caveat now names every stripped key at any depth
    (`household.persons.0.onsetMonth`, `policy.claimAge`), compared between the
    arguments as sent and as parsed, over stdio, the HTTP gateway and the
    programmatic call alike. The schemas stay non-strict: `.strict()` would
    change the published input schema and refuse calls that work today.
  - `build_plan`, with no version siblings or siblings that match this build:
    a `fields dropped:` caveat names them.
  - `build_plan` on the skew path: the first skew caveat that fires names them
    instead of calling the document "unchanged"; when both the
    `schemaVersion` and the `engineVersion` caveat fire, the second refers to
    the first, and no `fields dropped:` caveat is added, so nothing is
    reported twice.
  - `update_plan`: each fragment is compared with the merged plan after
    `parsePlan` (the last operation that wrote an entry or field), and the
    response's caveats name what was dropped. The note rides on that response
    only.
  - `validate_plan`: listed in a new `warnings` array, as a warning, not an
    error.
  - A migrated document is not checked: a migration may move fields. Its
    engine-skew caveat no longer calls it "imported unchanged"; it says the
    engine upgraded it from its plan-schema version, as the migration caveat
    does.
  - A current export, the `plan-json.md` example, a clean typed call and the
    protocol baseline's typed builds drop nothing, so they get no such caveat.
- **FI figures are priced as the app prices them.** Engine 0.4.0's
  `summarizeProjection` takes a third argument, the plan's conversion-free run
  or `null`. Every summary a response carries (`run_projection`,
  `compare_scenarios`, `explain_modeled_result`'s `lastProjectionSummary`) now
  passes `conversionFreeRun(plan, options)`, as planner-ui's `projectPlan` does,
  so a Roth conversion's one-off tax is not priced as FI spending, and the
  summary carries the engine's new `fiBasis` (`spendingSource:
  'conversionFreeProjection'` for a converting plan). `fiNumber` and
  `coastFireNumber` are `null` when nobody in the plan retires. The batch rows
  and the spending solver's baseline read no FI figure and pass `null`, as the
  engine's own decision context does.
- **Tool text.** The `startYear` fields of `build_plan`, `compare_scenarios`
  and `validate_plan` have descriptions; `build_plan`, `validate_plan`,
  `run_monte_carlo`, `batch_evaluate`, `run_optimizer`, `solve_max_spending`,
  `compare_scenarios`, `explain_modeled_result`, `export_plan` and
  `update_plan` describe the
  behaviour above. No description names a year, so `tools/list` does not move
  with the clock. `build_plan`'s `assumptions.sex` says what `average` is, in
  the engine's words: the mean of the male and female survival probabilities.
- **Figures that move with the engine**, each measured under **Verified**:
  Kentucky residents' state tax (engine #710), Medicare IRMAA premiums at four
  of the five tiers (engine #770), every converting plan's FI number (engine
  #765 with the conversion-free run above), `solve_max_spending`'s
  `maxBaseAnnual`, now rounded down to $100 as every RetireGolden surface shows
  it, with `spendingSlackDollars` measured from it (engine #752), and
  `run_optimizer`'s
  `schedule`, which gains `conversionTotal` (engine #754).
- **Three figures are now the engine's published values, not arithmetic in the
  adapter** (#81, unreleased until now). `batch_evaluate`'s `cumulative_tax`
  objective reads the summary's `lifetimeTaxesAndPenalties`, `ending_trad` reads
  `endingByCategory.traditional`, and `compare_scenarios`'
  `deltaEndingAfterTaxEstate` reads the engine comparison's
  `headline.endingAfterTaxEstate.delta` (proposal minus baseline, each plan
  priced with its own tax calculator, as before). The adapter now only selects
  them, as its money-math-stays-in-the-engine rule requires. No number moved
  beyond floating-point association: the parity tests
  (`tests/adapter.engineValues.parity.test.ts`) hold each figure equal to the
  engine value and within a cent of the arithmetic it replaces, and the protocol
  baseline did not change with it. A wiring test
  (`tests/adapter.engineValues.wiring.test.ts`) checks that the adapter reads
  each figure from the engine and hands the comparison its own tax stack. One
  behaviour difference: a comparison the engine refuses (it throws on a
  non-finite figure) returns `ok: false` with error `COMPARISON_FAILED` and the
  engine's message, instead of a non-finite delta.

### Fixed

- **A disability onset month survives an import.** Engine 0.3.0 did not know
  `incomes[].disability.onsetMonth` and dropped it on parse, so through 0.10.0
  `build_plan` lost it without a word, `update_plan` could not keep it, and
  `export_plan` wrote the plan without it. The plan then read as a disability
  that began on 1 January, which can pay up to 12 months more than the month
  the user gave, or turn a retirement claim into a disability benefit. Engine
  0.4.0 keeps the month. A document that already made a round trip through
  0.10.0 or earlier lost the month and cannot recover it, because nothing left
  in it records the month: re-enter it.
- **The optimizer's solver is pinned to the version it is tested with** (#82).
  The engine declares `highs` as a caret range, so an npm install of this
  package (every `npx @retiregolden/mcp` user) has resolved the newest match
  since `highs` 1.15.3 was published on 2026-09-11, while the engine's lockfile
  and this package's protocol baseline use 1.15.2; `run_optimizer`'s result
  moved with it, which is what `test:packed` reported on every CI run since.
  This package now depends on `highs` exactly, so npm hoists the pinned solver
  and the engine uses it, and `test:packed` asserts exactly one solver at the
  pinned version. The protocol baseline records the solver it was captured
  with (`meta.solverPackage`), its drift messages name the solver, Dependabot no
  longer proposes solver bumps on their own, and CONTRIBUTING.md says to move it
  with the engine. The pin binds npm and `npx` installs; a consumer installing
  with pnpm or Yarn Berry still resolves the engine's own range until the
  engine pins its solver exactly.

### Changed (programmatic embedders only)

- `DEFAULT_START_YEAR` is removed from the package root: the default is no
  longer a constant. `clockStartYear(clock)` gives it, and `systemClock`,
  `Clock`, `CreateSessionOptions` and `BuildPlanOptions` are exported.
- `createSession(startYear?, { clock? })` takes an optional clock, and
  `SessionState` has a required `clock`; a session built with `createSession`
  needs no change. `buildPlanFromParams(input, { clock?, defaultStartYear? })`
  reads the clock for the default start year and the build stamp;
  `setPlanFromBuild` passes the session's.
- A year passed to `createSession(startYear)` is now the session's default
  start year for its whole life (`SessionState.defaultStartYear`): a
  `build_plan` that names no year uses it, and `clearSession` returns to it,
  as `validate_plan` and `compare_scenarios` already did through
  `session.startYear`. `sessionDefaultStartYear(session)` gives the default
  (that year, else the clock's). Without it a build used the clock while the
  checks used the pinned year. Server and gateway sessions pin no year and
  follow the clock.
- `exportPlan`'s `plan` is declared as the engine's `Plan`. Inferred, its type
  named the zod brand of the engine's own zod (engine 0.4.0 needs `^4.6.2`;
  this package keeps its tool schemas on its exact zod 4.4.3), which a
  declaration file cannot reference.

### Changed (tooling and tests only)

- The protocol baseline pins the clock: `scripts/capture-protocol-baseline.mjs`
  starts the stdio server with `node --import scripts/baseline-clock.mjs` and
  `BASELINE_NOW` (mid-2026), which moves that child's `Date` to that instant,
  and the in-memory lane injects the same instant as its session clock.
  Without it `get_session`'s pre-build `startYear` would drift every 1 January.
  The package never loads the file. The whole suite also passes with the test
  process's clock moved to 1 January 2027.
- `tests/startYear.test.ts` covers the clock default on both sides of New
  Year, the build and update stamps, the start-year check on both tools, the
  `startYear` echo on all nine projecting tools, and the forwarded warnings
  (with a passed lump-sum offer). Tests that built without a `startYear` and
  asserted 2026 now name the year or inject a clock.
- `tests/browserParity.test.ts` transcribes planner-ui's `projectPlan` summary
  call (the conversion-free run) as the app's reference; its fixture converts
  for six years, so the FI figures are part of what it compares.
- planner-ui 0.11.0's `projectPlan` takes its start year from the caller;
  `tests/planForAiRoundtrip.test.ts` passes `projectionStartYear(plan)`, as the
  app does, and its "dropped startYear" control injects the clock. Its
  `./projection` entry now re-exports planner-ui's New Year hook, so the
  parity typecheck (`tsconfig.parity.json`) adds the DOM library and the
  `@types/react` dev dependency; the root program keeps `lib: ["ES2022"]`.
- `tests/solveMaxSpendingSlack.test.ts` pins the sustained base whose engine
  slack reads −$50, and `tests/batchClaimsMade.test.ts` the claim held fixed
  and the backdated age refused. The person-order test in
  `tests/adapter.extended.test.ts` now sweeps ages still open in 2026 (70 and
  68), since an age already passed fails its row.
- `tests/solveMaxSpendingSlack.test.ts` also pins a non-null
  `maxBaseAnnualNote`, on a required spending floor of $121,450 where the
  engine publishes the exact amount. `tests/startYear.test.ts` covers the
  start-year check in `compare_scenarios` (either side) and `validate_plan`
  (the given year and the session's), the year every refusal echoes, and
  that `validate_plan` and `build_plan` agree after a clear and on a session
  pinned at creation. `tests/droppedFields.test.ts` plants unknown fields and
  checks the caveat with no siblings, matching siblings, one skew and both
  skews, the count past five, a truncated array tail, a migrated document's
  skew caveat, and the `update_plan` and `validate_plan` reports; the browser
  round trip asserts its payload drops nothing, and
  `tests/planJsonExample.test.ts` builds the `plan-json.md` example and
  asserts it drops nothing and is not refused. `tests/typedArgumentsDropped.test.ts`
  sends a person's `onsetMonth`, an unknown policy key and an unknown
  assumptions key over the programmatic call, stdio and the gateway path, and
  a clean typed call that drops nothing.
- To give a handler the arguments as sent beside the parsed ones,
  `registerTools` registers a thin wrapper around each tool's compiled schema
  that records them, and the gateway records them in `parseToolArgs`. The
  wrapper's `~standard.jsonSchema` is the zod schema's own, so `tools/list` is
  byte-identical.
- The protocol-baseline capture passes the SDK's default environment
  (`getDefaultEnvironment()`) plus `RETIREGOLDEN_MCP_BASELINE_NOW` to the stdio
  child explicitly, instead of relying on the SDK merging them.

### Changed (docs, skill, and tool contract)

- `skills/retiregolden/SKILL.md` and `references/plan-json.md` tell agents to
  pass `startYear`, and say what happens without it. `plan-json.md`'s example
  is a current (plan-schema v7) export again, the four empty fact blocks
  included, and still round-trips through `build_plan`. SKILL.md,
  `references/examples.md` and `references/plan-ingestion.md` describe the
  `warnings` list, the `startYear` echo and the start-year refusal, and
  `examples.md`'s worked `build_plan` calls pass `startYear`.
  `plan-json.md` lists `incomes[].disability.onsetMonth` and what a blank month
  means, and says its example's stamps are example values from the server's
  clock.
- `schemas/tools.v1.json` is regenerated (`pnpm run contract:generate`): the
  `startYear` descriptions of `build_plan` and `compare_scenarios`,
  `validate_plan`'s new `startYear` argument, and the `assumptions.sex`
  description are the only changes.

### Verified

The baseline fixture and the four golden fixtures (with the golden batches'
no-conversion plans) were replayed on the engine at its 0.3.0 tag and at each
of the 137 first-parent commits after it up to the 0.4.0 commit: the
deterministic ledger, the Monte Carlo summary (300 paths, seed 7) and, for the
baseline fixture, the optimizer and the spending solver. Four commits move a
recorded figure: engine #710, #752, #765 and #770. The optimizer's new
`conversionTotal` field comes from #754. Engine #761 (one default Monte Carlo
seed; this package passes its own), #762 (state tax figures), #768 (the 2027
rollover; every fixture starts in 2026) and #771 (railroad annuities and
§4974) move none of them.

- **Kentucky, engine #710** ("Complete the remaining state and federal
  calculation audit implementation", 2026-09-12). **The engine CHANGELOG has
  no entry for it.** Two Kentucky changes, each reproduced by hand at 3.5%:
  the $31,110 retirement exclusion now applies to each owner's own IRA
  distributions, Roth conversions included, where engine 0.3.0 applied the
  household's combined cap to traditional withdrawals only; and the standard
  deduction is $3,360 once per joint return, not $6,720. The baseline single
  household (conversions in 2026 to 2028) pays $1,098.88 less KY tax in 2026
  ($31,110 newly excluded, and $286.49 less gain sold to pay); over the plan,
  lifetime taxes fall $4,319.66, ending net worth rises $6,588.41, the
  after-tax estate $5,007.20 and its heir tax $1,581.22, and the Monte Carlo
  ending-balance percentiles rise $3,477.58 (p10) to $12,318.06 (p90), success
  rate unchanged at 100%. In the goldens the single fixtures pay $1,102.46 less
  KY tax in 2026. In the MFJ fixtures the
  halved deduction adds $117.60 a year, the conversions newly excluded in 2028
  and 2029 take more than that off, and in the no-conversion rows the
  per-owner cap adds tax wherever the withdrawals from the smaller IRA fall
  below it.
- **Medicare IRMAA from CMS's published table, engine #770.** The Part B
  amounts move 4 or 8 cents a month a person at four of the five tiers. On the
  baseline fixture: lifetime taxes +$0.19, ending net worth −$1.07, after-tax
  estate −$0.81, p10 to p90 −$1.21 to $0.
- **The FI number, engine #765 with this release's conversion-free run.** The
  baseline fixture's `fiNumber` and `coastFireNumber` go from $2,229,102.89 to
  $1,571,682.22: −$28,649.42 from the Kentucky change and −$628,771.25 because
  the 2026 spending year is now priced without that year's conversion tax.
  The new `fiBasis` names it (`conversionFreeProjection`, spending year 2026,
  person-0's retirement in 2025 by `retirementAge`).
- **Spending, engine #752** (the solver's answer published rounded down to the
  nearest $100): `maxBaseAnnual` $121,407 → $121,400 and `spendingSlackDollars`
  $61,407 → $61,400.
- **Optimizer, engine #754**: `schedule.conversionTotal` (272,086.1) is new; the
  schedule, its conversions and the tournament are byte-identical.
- **Protocol baseline**, regenerated and read leaf by leaf. Besides the figures
  above: `meta.enginePackage` and every `engineVersion` 0.3.0 → 0.4.0; the
  plan-schema resource, both `describe_plan_schema` payloads and every plan
  document move from v5 to v7 (plans gain only the four empty fact blocks); the
  `tools/list` inventory moves with the descriptions; the new `startYear` and
  `warnings` leaves appear (the fixture's one warning, "Spending withdrawals
  from traditional accounts pushed income above the Roth-conversion target in
  some years.", is the one its `run_projection` summary already carried).
  `get_session`'s `startYear` stays 2026 on the pinned clock. The
  `run_projection` round trip after `update_plan` moves by the same causes
  (lifetime taxes −$4,319.26, ending net worth +$6,587.04, FI −$657,421.76).
  This release's own `solve_max_spending` fields add five leaves and move no
  figure: `feasibleBaseAnnual` 121,407, `maxBaseAnnualRounding`
  `"down-to-hundred"`, `sustainsCurrentBase` true, and both notes null (the
  slack, $61,400, is positive). The claims check moves no batch row: the
  fixture's claim at 67 falls in 2027, still open. `validate_plan` gains
  `startYear` (2026) and an empty `warnings` list, and no recorded document
  trips the start-year check or drops a field. `get_session` after
  `clear_session` still reports 2026: the cleared session returns to the
  clock's year, which the capture pins to 2026.
- **Golden numbers**, regenerated (`pnpm run goldens:print`), every moved
  literal from the causes above:

  | Fixture | Figure | 0.10.0 | 0.11.0 | #710 | #770 | #765 |
  |---|---|---:|---:|---:|---:|---:|
  | single, legacy conventions | lifetime taxes | 250,388.28 | 246,942.48 | −3,445.68 | −0.13 | |
  | | ending net worth (= after-tax estate) | 668,917.73 | 685,126.95 | +16,201.16 | +8.06 | |
  | | FI number | 3,072,179.65 | 2,335,173.69 | −29,159.38 | | −707,846.58 |
  | MFJ, legacy conventions | lifetime taxes | 447,253.22 | 447,275.42 | +22.29 | −0.10 | |
  | | ending net worth | 5,217,056.35 | 5,223,715.32 | +6,632.98 | +25.99 | |
  | | FI number | 6,931,783.77 | 3,527,917.00 | +3,698.30 | | −3,407,565.06 |
  | | no-conversion batch row | 4,517,886.08 | 4,491,786.43 | −26,099.65 | | |
  | single, engine defaults | lifetime taxes | 248,916.78 | 247,155.98 | −1,760.81 | | |
  | | FI number | 3,072,179.65 | 2,335,173.69 | −29,159.38 | | −707,846.58 |
  | | Monte Carlo success | 32% | 33% | +1 point | | |
  | MFJ, engine defaults | lifetime taxes | 449,374.11 | 449,300.61 | −73.39 | −0.11 | |
  | | ending net worth | 3,258,662.96 | 3,265,770.78 | +7,082.34 | +25.48 | |
  | | FI number | 6,931,783.77 | 3,527,917.00 | +3,698.30 | | −3,407,565.06 |
  | | no-conversion batch row | 2,929,503.54 | 2,900,010.70 | −29,492.84 | | |

  The single fixtures' 2026 tax falls $1,166.38 ($1,102.46 of it Kentucky's,
  the rest federal tax on $388.79 less realized gain); the MFJ fixtures' 2026
  tax rises $147.93 and their last year's $119.08. The other three Monte Carlo
  rates hold. No depletion year moves. The claims check and the spending fields
  move no golden: every fixture's claims fall in 2029 or 2030.
- `pnpm test`, `pnpm run build` and `pnpm run test:packed` pass; the packed
  artifact installs one engine at 0.4.0 and one `highs` at 1.15.2 through npm.
### Known differences

Both are resolved in 0.12.0.

- `run_monte_carlo`'s defaults (seed 42, 200 paths, plain lognormal) are not
  yet the app's headline Monte Carlo options (`DEFAULT_MONTE_CARLO_SEED`,
  `headlineMonteCarloOptions`), so its default success rate for a plan can
  differ from the rate the app shows.
- `compare_scenarios`' `deltaEndingAfterTaxEstate` still subtracts nominal
  estates, so two plans that end in different years are compared in two
  different years' dollars; the app's Compare page reads
  `comparePlanHeadlines`, which this tool does not yet.

### Why this release exists

Engine 0.4.0 writes plan-schema v7, which engine 0.3.x refuses as newer than it
can read, so until a host moves its pin a plan saved by the app does not open
in it. The engine also names this package's follow-ups for the release: the
`summarizeProjection` argument, a start year that follows the clock with an
injected clock for tests, the start-year check on `build_plan` and
`update_plan`, the stamps from that clock, the forwarded warnings, the
`startYear` echo and its schema description, and the skill's advice to pass it.
Its notes to this package also ask for the spending solver's whole answer, the
already-made claims check in `batch_evaluate`, the engine's wording for
`average`, and caveats that do not call a stripped document unchanged. It also
ships #81 and #82, merged since 0.10.0.

## 0.10.0

**A minor, because the tool surface moved.** `build_plan`'s `conventions` loses
`lawSunsetFreezeYear` (an input for an engine knob that does not exist),
`run_monte_carlo` gains `returnVolPct` and echoes it, and
`explain_modeled_result`'s `limitations` list changes shape and content. Three
sections of the protocol baseline were regenerated deliberately and inspected
leaf by leaf (see **Verified**); every engine-numeric leaf, and every literal in
`tests/goldens.test.ts`, is byte-identical. The earlier subsections below —
adapter hygiene, the HTTP research transport, tooling and tests, and the docs /
skill / tool-contract pass — ship in the same release and moved nothing on the
wire themselves.

### Changed (wire-visible)

- **`batch_evaluate` maps `claim_ages` by person.** The tool documents them as
  "aligned to household.persons order"; the implementation walked `plan.incomes`
  and gave the i-th claim age to the i-th Social Security income. Those orders
  agree only for a plan this package built itself, so an imported document — or
  one reshaped by `update_plan` — could silently hand each spouse the other's
  claim age. Ages are now matched to `household.people[i].id`.
- **`batch_evaluate` reports an unmappable policy as a per-ROW `ok: false`**, not
  a throw, in three cases: `claim_ages.length` differs from the number of people
  (the old check only rejected *too few*, and counted Social Security incomes
  rather than people), a person with no Social Security income, and a person
  owning more than one.
- **`run_monte_carlo` accepts `returnVolPct`** (0–100, percent) and echoes it
  beside `pathCount` and `seed`; the description now states all three defaults
  (200 / 42 / 12). The volatility was previously a hardcoded `12` that no caller
  could set and no response reported. Omitting it reproduces the old numbers
  exactly.
- **`explain_modeled_result.limitations` states only what is true.** The "single
  IRMAA lookback MAGI scalar" line was false — the build writes
  `historicalAnnualMagiByYear` for both lookback years, which the engine prefers,
  and `recentAnnualMagi` is only a compatibility fallback; the new line says
  that. "Law-sunset freeze is best-effort pending engine knobs" is gone with the
  knob. The `traditional-first` line is now emitted only when that ordering is in
  effect, instead of being told to every taxable-first caller.
- **`build_plan`'s `conventions` loses `lawSunsetFreezeYear`.**
  `@retiregolden/engine` 0.3.0 has no law-sunset or parameter-freeze option (its
  only `sunsetting` is a volatility *label* on tax rule records), so the build was
  pushing a caveat implying a best-effort freeze that was never attempted. Old
  documents still import: the `conventions` object is non-strict, so the tool
  layer drops the unknown key. `ConventionKnobs.lawSunsetFreezeYear` stays on the
  exported TypeScript interface, marked `@deprecated`, so a programmatic consumer
  that still sets it keeps compiling; nothing reads it.
- **`build_plan`'s `conventions` is now documented.** It was the only `build_plan`
  field reaching the model with no description at all; it and both of its knobs
  now carry one. The accepted shape is otherwise unchanged.
- **One `traditional-first` caveat wording, not three.** The typed build path, the
  conventions overlay and `batch_evaluate` each said the same thing differently.
  All three now emit "withdrawal ordering traditional-first has no exact engine
  equivalent; modeled as sequential drain (taxable before traditional), so the
  ledger is approximate", and no site repeats it: a batch row does not re-add a
  caveat the session already carries, and the conventions overlay does not re-add
  the one the typed ordering just recorded (with a single wording, an unguarded
  push would have printed the identical sentence twice for every typed build
  using `conventions.withdrawalOrdering: "traditional-first"`).
- **Both transports word a bad `build_plan` argument identically.** One exported
  `validateTypedPathInputs` now owns the plan-or-both rule, `household.state`
  presence and 2-letter format, and `assumptions.state` format. The HTTP gateway
  previously reported a MALFORMED state as "household.state is required" — telling
  a caller who supplied `"California"` that they had supplied nothing — and
  checked `assumptions.state` not at all.
- **`build_plan` rejects a `claim_ages` array LONGER than `persons`.** The typed
  path checked `claim_ages.length < persons.length` and silently discarded the
  surplus, so the same policy that `batch_evaluate` now rejects could still
  build. Both paths require exactly one age per person; the message is
  "policy.claim_ages must have exactly one entry per person".
- **The HTTP gateway hands handlers PARSED arguments.** It validated with the
  tool's zod shape and then invoked the handler with the raw request body, so
  unknown and retired keys survived on that transport only — an HTTP
  `build_plan` could still push `conventions.lawSunsetFreezeYear` into session
  state and round-trip it through `export_plan`, which the stdio path (where the
  MCP SDK parses with the same compiled schema) never did. `parseToolArgs` now
  returns the parsed value and the gateway uses it. `plan` is `z.unknown()`, so
  full plan documents are untouched; only the declared object shapes are pruned.
- **`solve_max_spending`'s `SPENDING_SOLVER_FAILED` arm carries `caveats`**, as
  `run_optimizer`'s failure arm already did. A solver that could not converge is
  exactly when the plan's approximations matter.
- **Two dead `SUPERSEDED_CAVEATS` matchers removed.** The `recentAnnualMagi` and
  `historicalAnnualMagiByYear` entries matched caveat prefixes (`IRMAA-lookback:`,
  `convention irmaaLookbackMagis=`) that nothing emits — the unit suite pins their
  absence. `update_plan` still clears a seeded `irmaaLookbackMagis` convention when
  either MAGI field is set directly; that is a separate step and is unchanged.
- **`export_plan`'s description interpolates `DEFAULT_START_YEAR`** where "2026"
  was spelled out. The rendered string is byte-identical today; it can no longer
  disagree with the constant tomorrow.
- The `retiregolden` skill's caveat, limitations and "Conventions knob" text now
  describes what is actually emitted.

### Verified

- The protocol baseline was regenerated **deliberately** and diffed leaf by leaf
  against a saved copy before being trusted. Of the 25 recorded envelopes plus
  the inventory and resource sections, exactly **three** moved:
  - **`inventory`** (`8ddeae53…` → `3129545f…`), 13 leaves: the four
    `conventions.lawSunsetFreezeYear` schema leaves removed; descriptions added on
    `conventions` and on both surviving knobs; `run_monte_carlo`'s description
    extended with the three defaults; and four new `returnVolPct` leaves (type,
    minimum, maximum, description). `export_plan`'s description is byte-identical
    across the interpolation.
  - **`run_monte_carlo_seeded`**, one leaf: `returnVolPct: 12` added. `successRate`,
    `requiredFloorSuccessRate` and all five percentiles are byte-identical.
  - **`explain_modeled_result`**, four leaves, all inside `limitations`, which goes
    from four entries to **two** for this fixture: the IRMAA line replaced
    (index 0), the law-sunset line removed, the traditional-first line absent
    because the fixture plan is `taxable-first`, and the `stateEffectiveTaxPct`
    line unchanged in content but moved from index 3 to index 1. A session that
    IS running `traditional-first` gets three.
- Byte-identical: `meta`; `resource` (both URIs and all four digests); and every
  other matrix step, including `batch_evaluate_fixture` (person-ordered, one
  person, one claim age — the claim-age fix cannot reach it), `build_plan_invalid`
  (`{ household: 42 }` still fails the zod shape before any cross-field rule),
  `run_projection_years`, `run_projection_round_trip_summary`,
  `run_optimizer_default`, `solve_max_spending_default`,
  `compare_scenarios_identical_export`, both `export_plan` steps, both
  `get_session` steps, `update_plan_base_annual`, `build_plan_round_trip`
  (including its `argsDigest`), both `describe_plan_schema` payloads, and all
  three authorization-lane steps.
- `tests/goldens.test.ts` is untouched — `git diff origin/main` reports no change
  to that file — and the golden-number suite passes without regeneration.

### Why this release exists

Correctness first: `batch_evaluate` was quietly swapping spouses' Social Security
claim ages on any plan whose incomes were not in the order this package happens to
write them, which is a wrong answer with nothing in the response admitting it.
Then honesty: `explain_modeled_result` was reporting a limitation the build does
not have and one for a knob the engine never had, and `build_plan` was accepting
an input — `lawSunsetFreezeYear` — that froze nothing and answered with a caveat
implying it had tried. A tool that documents its own approximations has to be
right about them, so both the false lines and the input that produced one are
gone, and the remaining approximation is stated once, in one wording, only when it
applies.

### Changed (programmatic embedders only)

Adapter hygiene. Nothing in this subsection moves a tool's wire output or a
`tools/list` description; the baseline movement above is entirely the
wire-visible section's.

One addition here: `ConventionKnobs` is now derived from a
`ConventionKnobsSchema` that lives in `src/buildPlan.ts` beside the zod
`build_plan` validates it with — the shape was declared twice and could drift.
`src/session.ts` re-exports the type (type-only, so no runtime import cycle), so
`SessionState` and the package root still name it from there.
`WithdrawalOrderingSchema` is likewise the single definition of the ordering
enum, which was written out three times.

- `BuildPlanResult` (exported from the package root) is now a discriminated
  union on `ok` instead of one interface with optional `plan`/`issues`:
  `{ ok: true; plan; startYear; endYear?; caveats; ordering_unsupported? }`
  or `{ ok: false; startYear; caveats; issues; ordering_unsupported? }`.
  Runtime shape is identical — the same fields were already present or absent
  on the same branches — but TypeScript now narrows on `result.ok` alone.
  Embedders that read `result.plan` without checking `result.ok` (or that
  wrote `result.plan!`) will see a type error; guard on `result.ok` first.
- Every handler now returns COPIES of `session.caveats` and
  `session.conventions` rather than the live values. `export_plan` already
  did; `run_projection`, `run_monte_carlo`, `batch_evaluate`, `run_optimizer`,
  `solve_max_spending`, `explain_modeled_result`, `update_plan` and
  `get_session` now do too. A consumer that relied on mutating a returned
  `caveats` array to edit the live session no longer can — that was never the
  documented contract.
- The same now holds for the other two session-owned objects that reached a
  response by reference: `run_projection`'s `summary` (which is also cached on
  the session) and `explain_modeled_result`'s `assumptions` (the live plan's)
  and `lastProjectionSummary`. `build_plan` also deep-copies the `conventions`
  it is given, so a caller that keeps its own `irmaaLookbackMagis` tuple can no
  longer mutate live session conventions through it.
- `adapter.snapshotCaveats(session)` and `adapter.snapshotConventions(session)`
  are exported (via the `adapter` namespace) for embedders composing their own
  handlers on the same isolation terms.
- `SessionState.lastProjection` is typed as
  `{ result: ProjectionResult; summary: ProjectionSummary } | null` instead of
  `unknown | null`.
- `DEFAULT_START_YEAR` (2026) is exported from the package root.

### Changed (HTTP research transport only — opt-in, loopback-only)

- Each `startHttpGateway()` instance now owns its session store and releases
  it when the server closes; sessions are also swept on a 60-second timer
  (`unref()`'d) in addition to the existing per-request sweep. Two gateways
  in one process no longer share sessions or a `MAX_SESSIONS` cap. Error
  codes, TTL, and cap semantics are unchanged.
- A tool handler that throws now answers `500 { error: 'TOOL_FAILED' }` and
  logs the exception to stderr, instead of echoing the exception text on the
  wire.
- A failed bind (`EADDRINUSE` on the default port, say) now rejects the
  `startHttpGateway()` promise and releases the sweep timer, instead of raising
  an unhandled `'error'` event that takes down the process without telling the
  caller the gateway is not listening.
- `GET /health` reports `transport: 'http-research'` (was `'http-stub'`), and
  the undocumented `azure` alias for `http` is gone from `src/cli.ts` — which is
  the published `retiregolden-mcp` bin. The repo-root `bin/retiregolden-mcp.js`
  launcher also accepted it; that file is removed below. The stdio server
  and every MCP tool are untouched.

### Changed (tooling and tests only)

No item in this subsection moves a tool's wire output; every golden literal is
unmoved, and none of the baseline movement recorded above is theirs. One item
below does reach the published package: `src/versions.ts`
gains an exported `resolveInstalledPackageVersion`, so `dist/versions.js` ships
it. It is a refactor of the resolver `getVersions()` already used — same lookup,
same null-on-failure contract — and it is not re-exported from the package root.

- The dual-era MCP client harness lives in `tests/helpers/eraHarness.ts`. The
  checkout suite and the packed-artifact release gate share that one copy
  instead of carrying near-identical clients.
- `pnpm run goldens:print` (`scripts/gen-goldens.mjs`) is committed: the
  generator that prints the golden numbers in `tests/goldens.test.ts`, so a
  deliberate engine bump can be re-derived rather than hand-transcribed.
- `resolveInstalledPackageVersion` is one walk-up resolver shared with
  `scripts/capture-protocol-baseline.mjs`, not two copies.
- `fast-uri` is raised through a `pnpm.overrides` entry (`^3.1.6`), which the
  lockfile resolves to 3.1.7 — clearing 4 high Dependabot alerts. It is a
  transitive dev-only dependency, reached through the v1 MCP SDK's `ajv`.
- `dist/` is built once per vitest run by a `globalSetup`
  (`tests/globalSetup.ts`), replacing the per-file `pnpm run build` spawns in
  the dist-backed suites. Those spawns raced on CI, where `pnpm test` runs
  before `pnpm run build`; `ensureBuild()` now only asserts freshness. The
  freshness check is content-based (a digest of `src/**/*.ts`, the emitted
  `dist/*.js`, both tsconfigs, and the package and TypeScript versions, cached
  under `node_modules/.cache/`), falling back to mtimes, so a `dist/` left over
  from — or swapped in by — another HEAD is rebuilt rather than trusted.
- `tests/buildFreshness.test.ts` pins that stamp's behaviour and the
  null-on-failure contract of `resolveInstalledPackageVersion`.

### Changed (docs, skill, and tool contract)

- `bin/retiregolden-mcp.js` is gone. It was a dead duplicate of `dist/cli.js`
  that had already drifted from `src/cli.ts`: the `bin` field in
  `package.json` points at `dist/cli.js`, `files` never shipped `bin/`, and
  only one README line kept the script alive. README now documents
  `pnpm run mcp` for running from a checkout, and `docs/hosted-transport.md`
  no longer sends readers to the launcher or its `azure` alias.
- `schemas/tools.v1.json` now publishes an `inputSchemas` block: one JSON
  Schema (draft 2020-12) per tool, generated from the zod `inputShape`s in
  `src/toolTable.ts`, plus a `contractVersion: 1` marker. The document-level
  `$schema` key is dropped — the file is a tool contract, not a JSON Schema
  document, and claiming otherwise was misleading. Every key the contract
  already had (`$id`, `title`, `description`, the tool list, the arm
  groupings) is kept, and publishing the block changed no tool name,
  description, or input shape — the two shapes that do move in this release
  are the wire-visible section's, and the committed block is regenerated to
  match them.
  The block is generated in zod's INPUT mode (`io: 'input'`), which is what
  makes each entry deep-equal to the `inputSchema` `tools/list` actually
  advertises; output mode closes the top-level object with
  `additionalProperties: false`, a constraint neither the wire schema nor the
  runtime imposes.
- `pnpm run contract:generate` (`scripts/gen-tool-contract.mjs`) regenerates
  that block from the live table, and `tests/registry-parity.test.ts` now
  fails if the committed contract drifts from it — or from the recorded
  `tools/list` inventory in `tests/protocol-baseline/baseline.json`, so the
  published schema cannot quietly diverge from the one clients are sent.
- `docs/clients.md` no longer carries the units-and-assumptions block twice.
  The Cursor rule keeps the full version; the Codex `AGENTS.md` alternative is
  cut down to the rules that are expensive to get wrong and sends the reader to
  the shipped `SKILL.md` for the rest. The two still overlap on framing, rate
  units, required `state`, and the wage error, so they can still drift — there
  is just one copy of the detail now instead of two, and each says which it is.
- `skills/retiregolden/SKILL.md` states current behavior instead of narrating
  release history ("as of v0.3.0", "v0.5.0 corrected this"), and the sample
  export in `skills/retiregolden/references/plan-json.md` is a current
  (plan-schema v5) export rather than a stale one.

### Changed (release workflow only)

- `publish-mcp.yml` no longer installs `npm@latest` into the release job. It
  installs one exact-pinned npm version on every run (`NPM_PIN` in the
  workflow, 11.18.0 at the time of this entry), asserts the installed version
  and that it meets the OIDC trusted-publishing minimum (`NPM_MIN`, 11.5.1),
  and fails the job otherwise. The npm that performs the publish is therefore
  pinned like every action in the workflow, independent of what the runner's
  Node 24 image bundles; the install path runs on dry-run dispatches too, so a
  broken pin fails there rather than during an approval-gated release.

### Removed

- `bin/retiregolden-mcp.js`. Run the published `retiregolden-mcp` bin
  (`dist/cli.js`), or `pnpm run mcp` from a checkout.

## 0.9.1

**Updates the exact `@retiregolden/engine` dependency from 0.2.0 to 0.3.0, and
the `@retiregolden/planner-ui` dev dependency from 0.9.0 to 0.10.0.** A patch,
because nothing this server publishes changes shape: the plan schema stays v5,
the tool inventory hash and the `plan-schema` resource hash are unchanged, and
every engine-numeric step in the protocol baseline is byte-identical.

### Changed

- The exact engine pin moves 0.2.0 → 0.3.0, and no modeled number moves with
  it: the golden-number suite passes unchanged and every engine-numeric step
  in the protocol baseline is byte-identical across the bump (see
  **Verified**). Neither new engine field (`netPortfolioNeed`, `refusalCode`)
  is read or served anywhere in this package.
- The engine's Plan JSON Schema is now read from
  `@retiregolden/engine/schema/current`, the entry point the engine documents
  for the common case, rather than the legacy `/schema` compatibility barrel
  (which now evaluates every historical generated schema on import). Same
  constants, same bytes; `describe_plan_schema` and the resource are unaffected.
- The dev tree carries exactly one engine copy again: planner-ui 0.10.0
  resolves `^0.3.0`, which this package's exact pin satisfies. The round-trip
  test's engine-lag and schema-migration branches are therefore idle rather
  than live; the test keeps both, and its comments now say which state is
  current and why both survive.

### Verified

- The protocol baseline was regenerated **deliberately** and inspected leaf by
  leaf before being trusted. Of 25 recorded envelopes, exactly six moved
  (`get_session` ×3, `export_plan` ×2, `explain_modeled_result`), and in each
  the only differing leaf is `engineVersion: "0.2.0" → "0.3.0"`; the
  `build_plan` round-trip step's argument digest moved for the same reason
  (it spreads that stamp back in). `run_projection`, `run_monte_carlo`,
  `batch_evaluate`, `run_optimizer`, `solve_max_spending`, `compare_scenarios`,
  `update_plan`, both `describe_plan_schema` payloads, and the round-trip
  summaries are unchanged. The golden-number suite passes without
  regeneration.

### Why this release exists

Engine 0.3.0 publishes two additive `YearResult` fields (`netPortfolioNeed`
and a `refusalCode` on inherited-account evidence), prunes 29 unused
`./actions/<name>` export subpaths (this package imports none of them; every
subpath it does import still resolves), and moves `decisionFixtures` to
`./testing/`. None of that reaches this server's wire surface, so this is a
coordination release: RetireGolden Pro can advance its shared engine copy to
0.3.0 without the MCP sidecar retaining a nested 0.2.0, and the 0.9.0 note
about planner-ui lagging on `^0.1.12` is closed.

## 0.9.0

**Updates the exact `@retiregolden/engine` dependency from 0.1.12 to 0.2.0,
which carries plan schema v5.** A minor rather than the patch this repository
usually ships an engine bump as, because the contract this server serves
changed shape: the Plan JSON Schema now REQUIRES `inflationAdjusted` on a
`oneTime` income stream, and `export_plan` stamps `schemaVersion: 5`.

### Changed

- Keep MCP calculations aligned with engine 0.2.0.
- `describe_plan_schema` (and the `plan-schema` resource) report plan schema
  **v5** with `schemaId` `https://retiregolden.org/schemas/plan/v5.json`. The
  complete v4 → v5 difference in the served artifact, taken from a leaf-level
  diff of the two `describe_plan_schema` payloads rather than from memory:
  - `properties.incomes.items`, the `oneTime` variant: a **required** boolean
    `inflationAdjusted`, the election `recurring` always had. `true` reads the
    amount as today's dollars grown to the year it pays; `false` reads it as
    that year's dollars, taken as written. This is the change that made v5
    a version.
  - `properties.accounts.items`, the `traditional` variant: an **optional**
    `employerPlanType` (`401k` | `403b` | `457b`).
  - `properties.accounts.items`, the `traditional` and `roth` variants: an
    **optional** `inherited.decedentId` string.
  The two account fields are additive and arrived in the engine between
  0.1.12 and 0.2.0 (IRC §4974 RMD shortfall excise work) without a schema
  bump; they appear here because the artifact is the whole schema as of
  0.2.0. Nothing was removed.
- `build_plan` with full plan JSON: a document written against v1–v4 still
  migrates in (the engine writes `inflationAdjusted: false` onto any pre-v5
  one-time income, preserving what it already projected). A document that
  declares `schemaVersion: 5` must carry the field, or `parsePlan` reports it in
  `issues[]` as before. Nothing on the typed `household`/`policy` path changes;
  it never authored a one-time income.
- The `retiregolden` skill's plan-JSON reference now documents the election on
  both income kinds, and no longer claims `schemaVersion` must be `1` — that
  was already stale, since the engine migrates any version it has shipped.

### Verified

- The protocol baseline was regenerated **deliberately**, and inspected
  before being trusted: across all 25 recorded tool envelopes, every
  engine-numeric step — `run_projection`, `run_monte_carlo` (seeded),
  `batch_evaluate`, `run_optimizer`, `solve_max_spending`,
  `compare_scenarios`, `update_plan`, and both round-trip summaries — is
  **byte-identical** to the 0.1.12 baseline. What moved is exactly the
  `engineVersion` stamp (`0.1.12` → `0.2.0`), the `schemaVersion` stamps
  (`4` → `5`), and the two `describe_plan_schema` payloads. No number changed.
- That is the expected shape for engine 0.2.0 **on this fixture**: a retired
  household with pensions and Social Security, no one-time income, default
  horizon. Its two behaviour changes — one-time income stops paying after the
  last household death, and the new election — cannot reach that fixture;
  everything else between the two tags is extraction the engine verified
  byte-identical in its own differential. A plan that authors one-time
  income, or runs stochastic longevity, can project differently on 0.2.0.
  That is the engine change, not baseline drift, and it is why the baseline
  was regenerated rather than the engine pinned back.

### Why this release exists

Engine 0.2.0 is the first breaking engine release (a required new field is
not additive). Until this package re-pinned, `describe_plan_schema` taught
assistants the v4 shape while the engine on `main` had moved to v5. This
release brings the served schema and the installed engine back into
lockstep **with each other**.

The web app is a separate axis, and it is NOT yet in lockstep: the published
`@retiregolden/planner-ui` 0.9.0 still resolves engine `^0.1.12` and writes
`schemaVersion: 4` documents. A payload copied from the app now migrates in
with a `plan-schema migration:` caveat — correct behaviour, visibly reported.
That gap closes when planner-ui republishes on `^0.2.0`.

**Known lag, by design:** `tests/planForAiRoundtrip.test.ts` runs the copied
payload through the *published* `@retiregolden/planner-ui` (0.9.0), which
still resolves engine `^0.1.12` and therefore stamps `schemaVersion: 4`. The
dev tree carries both engines until planner-ui republishes on `^0.2.0`; the
shipped artifact installs exactly one (0.2.0), which `test:packed` asserts.
The round-trip test treats that v4 → v5 migration as the release lag it is
rather than a payload defect, mirroring how it already treats engine-version
lag — and it stays non-vacuous by asserting the migration is reported, not
silent.

## 0.8.0

**Migrates the stdio server to the TypeScript MCP SDK v2, serving both 2025-era
and 2026-07-28 clients from the same command.** No tool names, schemas, or
calculation behavior change. Ordinary stdio configs (`npx -y @retiregolden/mcp`,
the `retiregolden-mcp` bin) are unchanged.

### Breaking (programmatic embedders only)

- Embedders that constructed a v1 `McpServer` from `@modelcontextprotocol/sdk`
  and passed it to `registerTools` must construct a v2 `McpServer` from
  `@modelcontextprotocol/server` instead — v1 server objects can no longer be
  passed in. `registerTools` / `registerResources` / `EDUCATIONAL` /
  `jsonResult` names and signatures are otherwise unchanged. Stdio users are
  unaffected.

### Changed

- Runtime depends on `@modelcontextprotocol/server` ^2.0.0. `startStdioServer`
  uses `serveStdio` so one factory instance is pinned per connection after the
  opening exchange selects the era (legacy `initialize`, or modern
  `server/discover`). Tool definitions do not fork by era.
- A `tools/call` whose `arguments` field is omitted was rejected by the v1 SDK's
  validation and now validates as `{}` (SDK v2 behavior). Affects no known client
  (normal clients always send `arguments`); listed for completeness.

## 0.7.5

**Updates the exact `@retiregolden/engine` dependency from 0.1.11 to 0.1.12.**

### Changed

- Keep MCP calculations aligned with engine 0.1.12.
- Workspace tooling switched from npm to pnpm (no published-artifact change).

### Why this release exists

Engine 0.1.12 ships the IRC §414(v)(7) high-earner designated Roth catch-up
for contribution years 2026+ (with its §415(c) exclusion and the
compensation-minus-other-electives cap), the Plan v4 schema carrying
`priorCalendarYearFicaWages`, and §408(d)(8)(A) post-70½ QCD offset
corrections on the aggregate `qcdAnnual` arm. This coordination release lets
RetireGolden Pro advance its shared engine copy to 0.1.12 (planner-ui 0.9.0
requires it) without the MCP sidecar retaining a nested engine 0.1.11.

## 0.7.4

**Updates the exact `@retiregolden/engine` dependency from 0.1.10 to 0.1.11.**

### Changed

- Keep MCP calculations aligned with engine 0.1.11.

### Why this release exists

Engine 0.1.11 ships the insight detector-governance contract (finding-level
severity, structured evidence tuples, detector versioning), the completed
advisory detector catalog, and the published per-entity facts layer — all
observation-only, with no projection-behavior change; the golden numbers are
verified unchanged under the new pin. This coordination release lets
RetireGolden Pro advance its shared engine copy to 0.1.11 without the MCP
sidecar retaining a nested engine 0.1.10.

## 0.7.3

**Updates the exact `@retiregolden/engine` dependency from 0.1.9 to 0.1.10.**

### Changed

- Keep MCP calculations aligned with engine 0.1.10.

### Why this release exists

RetireGolden Pro consumes the engine, planner UI, and MCP packages together and
requires them to resolve one shared engine copy. Engine 0.1.10 adds the advisor
tax cockpit's engine-side scenario surfaces — the `TaxOpportunityView` per-year
evidence/action view and the `TaxStrategyTradeoffs` seven-dimension comparison —
with no projection-behavior change; the golden numbers are verified unchanged
under the new pin. This coordination release prevents the MCP sidecar from
retaining a nested engine 0.1.9 while the desktop calculation surface advances
to 0.1.10.

## 0.7.2

**Updates the exact `@retiregolden/engine` dependency from 0.1.8 to 0.1.9.**

### Changed

- Keep MCP calculations aligned with engine 0.1.9.

### Why this release exists

RetireGolden Pro consumes the engine, planner UI, and MCP packages together and
requires them to resolve one shared engine copy. Engine 0.1.9 carries the
retirement-action execution-source-integrity work (named conversion, ordinary
withdrawal, and QCD sourcing), inherited-IRA compliance depth, the
tax-exempt-interest SS/MAGI cascade, per-donor QCD limits, IRA-funded annuity
staging, and the new `TaxStrategyEvaluation` strategy contract; this
coordination release prevents the MCP sidecar from retaining a nested engine
0.1.8 while the desktop calculation surface advances to 0.1.9.

## 0.7.1

**Updates the exact `@retiregolden/engine` dependency from 0.1.7 to 0.1.8.**

### Changed

- Keep MCP calculations aligned with engine 0.1.8.

### Why this release exists

RetireGolden Pro consumes the engine, planner UI, and MCP packages together and
requires them to resolve one shared engine copy. Engine 0.1.8 adds the
Advisor-meeting shared-path progress seam; this coordination release prevents
the MCP sidecar from retaining a nested engine 0.1.7 while the desktop
calculation surface advances to 0.1.8.

## 0.7.0

**Updates the exact `@retiregolden/engine` dependency from 0.1.6 to 0.1.7, and
raises the Node floor to 24.**

A minor rather than a patch because the Node requirement moved, which is
breaking for anyone on an older runtime.

### Changed

- Keep MCP calculations aligned with engine 0.1.7.
- `engines.node` is now `>=24`. Node 20 reached end of life in April 2026, and
  the rest of the RetireGolden projects standardized on 24 — the app, engine and
  planner-ui packages plus their CI, and RetireGolden-Pro, which already declared
  `>=24`. CI now tests Node 24 only, instead of a 20/22/24 matrix it would warn on.

### Why this release exists

`@retiregolden/planner-ui` 0.5.0 depends on `@retiregolden/engine` `^0.1.7`,
while this package pinned engine `0.1.6` exactly. A host installing both — the
Pro desktop app — could not resolve a single shared engine copy, and Pro asserts
exactly that invariant so its GUI and MCP sidecar can never compute on different
engine versions. Releasing this unblocks Pro from adopting planner-ui 0.5.0.

## 0.6.1

**Updates the exact `@retiregolden/engine` dependency from 0.1.5 to 0.1.6.**

### Changed

- Keep MCP calculations aligned with engine 0.1.6.

## 0.6.0

**Adds an optional authorization hook to `registerTools`, so a host can gate tool
calls without forking the tool table.** Pass `{ authorize }` as a third argument;
it is consulted before each handler and may allow, or refuse with the exact
payload the model should see. Omit it and behavior is unchanged — `registerTools`
runs the same two statements it always did, with no extra await, and
`tests/registerTools.test.ts` asserts identical tool inventories, identical
descriptors, and identical results across the with-callback and without-callback
paths. That baseline did not exist before this release; `registerTools` had no
test at all.

The callback receives the tool name and its table entry, and deliberately **not**
the call arguments. `build_plan` and `update_plan` accept whole plan documents,
so passing arguments would route a user's financial data into a host's policy
layer — and a host that logged its authorization decisions would be logging plan
contents by accident. Withholding them makes that a property of the signature
rather than a rule each caller has to remember. The trade: a callback cannot make
argument-dependent decisions, which belong in the caller's own handler.

A refusal returns a result, never a throw. The MCP SDK converts a thrown handler
into an opaque `isError` result that flattens to a message string, discarding any
structured code or remedy.

One behavior worth knowing: the SDK validates a call's argument shape *before*
invoking the handler, so a tool with required arguments called with none is
rejected by the SDK and never reaches the hook. No handler runs and nothing is
exposed, but a denied caller sending malformed arguments sees a validation error
rather than the policy refusal.

`ToolEntry` gains `dataScope: 'none' | 'session'`. Only `describe_plan_schema` is
`'none'` — it is a pure function of the package's own static data. This is the
only data distinction this package can honestly own; it has no library, no GUI
and no user account, so richer classes belong to the host that has them.

### Security

**The HTTP gateway is fenced.** It is an unauthenticated loopback listener that
accepts a client-supplied `x-session-id` and speaks a bespoke `/tool` protocol —
a cost/ops research surface, never a supported transport. It previously read
`RETIREGOLDEN_HTTP_HOST` straight into `server.listen`, so an environment
variable could bind it to a non-loopback interface. Now:

- it binds a literal loopback address only (`127.0.0.1`, `::1`), enforced on the
  resolved host so neither the environment variable nor the `opts.host` argument
  can push it off — the argument was a second, equally open channel. `localhost`
  is rejected too: it resolves through the hosts file and DNS, so it cannot
  guarantee what it names;
- it does not start at all unless `RETIREGOLDEN_HTTP_GATEWAY=1` is set, which
  also covers the `retiregolden-mcp http` / `azure` CLI subcommand; and
- `src/index.ts` records that omitting `startHttpGateway` from the public exports
  is deliberate, since it previously read as an oversight.

`PORT` / `FUNCTIONS_CUSTOMHANDLER_PORT` no longer select a default port implicitly,
and `docs/hosted-transport.md` no longer tells container users to bind `0.0.0.0` —
instructions that this release makes non-functional.

## 0.5.1

**Re-pinned to `@retiregolden/engine` 0.1.5, so a plan copied out of the RetireGolden
web app imports without a spurious provenance warning.** The web app's new "Copy plan
for your AI" export stamps the engine that produced the document; 0.5.0 pinned engine
0.1.4, so every such paste raised the `engineVersion` skew caveat — *defaults and
modeling semantics can differ between versions; re-run the projection here* — on a
document that was in fact current. The warning was truthful about the version numbers
and misleading about the risk: engine 0.1.5 adds only the `ENGINE_VERSION` constant the
export needs and moves no modeling whatsoever.

A caveat that fires on the ordinary path is worse than no caveat, because it trains the
reader to ignore the one that matters.

**No numbers change.** Engine 0.1.5 is additive over 0.1.4; the full suite (540 tests,
including the 0.5.0 browser-parity fixtures) passes unchanged.

### Changed

- `@retiregolden/engine` pinned `0.1.4 → 0.1.5`. The pin stays exact — provenance
  reporting is only meaningful if the version this package reports is the version it
  actually runs. The cost is this release: an engine bump a consumer depends on needs a
  matching MCP release to clear the caveat, and that lag is the intended, visible one.

## 0.5.0

**Projections now include state income tax, and therefore match the RetireGolden
web app.** Through 0.4.2 every simulating tool ran a **federal-only** tax stack, so
for a resident of any state that taxes income the MCP quietly answered a different
question than the app the plan came from. On the RetireGolden example couple — a
Kentucky household, start year 2026 — ending net worth came back **3,616,404**
where the app shows **3,202,991**: the MCP overstated it by **~13%**.

Minor rather than patch, because **the numbers move for almost everyone.** Nine
states levy no income tax (AK, FL, NH, NV, SD, TN, TX, WA, WY); in the other 42
jurisdictions every projection, Monte Carlo, batch objective, optimizer schedule
and spending solve changes. Nothing about a stored plan document changes — no
schema bump, no engine bump. Re-run anything you are still relying on.

### Fixed

- **`taxCalc()` now returns the app's combined stack** — `combineTaxCalculators(
  createFederalTaxCalculator(), createStateTaxCalculator({ overridePct, localPct }))`,
  configured from the plan's own assumptions, a literal match for the browser
  planner's `taxCalculatorFor`. It fed **six** call sites, all now corrected:
  `run_projection`, `run_monte_carlo`, `batch_evaluate`, `compare_plans`, the
  optimizer and the spending solver. A fix reaching only the projection would have
  left the rest answering the old question.
- **`compare_plans` prices each document with its own state.** `taxCalc` takes a
  plan rather than reading session state, so comparing a KY plan against an FL one
  no longer taxes both at whichever state came first — previously invisible,
  because neither side was being taxed by a state at all.

### Changed — a knob that never meant what it said

`stateEffectiveTaxPct` is an **override**, and the engine applies it only when it is
**above 0**. At 0 — the parsed-plan default — the engine uses the **modeled pack for
`household.state`**, and a pack ships for all 51 US jurisdictions. So the field never
switched state tax *on*; naming the state does that. The MCP's docs said the
opposite ("state income tax is modeled at 0% until you set `stateEffectiveTaxPct`"),
which was an accurate description of the federal-only bug and a false description of
the engine. Every statement of it is corrected: the `build_plan` caveat, the
`household.state` / `assumptions.state` / `stateEffectiveTaxPct` field descriptions,
the `assumptions` block description, `docs/clients.md`, `SKILL.md` and
`references/examples.md`.

Two consequences worth stating plainly:

- **There is no longer any way to model a taxing state with zero state tax.**
  `stateEffectiveTaxPct: 0` does not do it — that is the "use the modeled pack"
  signal. To model a household with no state income tax, name a state that levies
  none. `build_plan` and `update_plan` now emit a caveat whenever a caller pins 0
  in a taxing state, because the pre-0.5.0 docs actively taught that spelling.
- **The RetireBench replication recipe no longer reproduces its historical
  numbers.** Its conventions include `state: "KY"` with `stateEffectiveTaxPct: 0`,
  which was only ever growth-neutral because the state calculator was not being
  consulted. The bench harness pins the package version, so those numbers stay
  reproducible on the version that produced them.

### Added

- **Imported plan documents get the state-tax caveat too**, not just typed builds.
  A document is where `stateEffectiveTaxPct: 0` is most likely to sit — it is the
  app's own serialization, and it is what an LLM authoring a plan from the old docs
  would write — so the document path is the one that most needs the warning. It
  reports which state's rules are in force, but never the accusatory "you pinned 0"
  wording: `parsePlan` defaults the field to 0, so a stored 0 cannot be told apart
  from an omitted one.
- **`stateEffectiveTaxPct` and `localIncomeTaxPct` reject negative values.** The
  engine clamps a negative to 0, which then means "use the modeled pack" — so a
  deliberate-looking input would quietly model something else. Neither arm of the
  rule gives a negative any meaning, so it is refused at the boundary.
- **`explain_modeled_result` reports `taxStack`.** It described assumptions and
  caveats but never named the tax stack, so nothing in its output revealed that the
  numbers were federal-only. It now states the stack and the app-parity claim, and
  `limitations` gains the above-0 override rule.
- **`run_projection`'s description states the app-parity claim**, so an assistant
  handed a plan copied out of the app knows the numbers are comparable (given the
  exported `startYear`).
- **`tests/browserParity.test.ts`** — the test whose absence let this ship. Every
  existing test compared the MCP against its own past output, which a wrong-but-
  stable stack passes forever. This one reconstructs the app's calculator from the
  engine and asserts the adapter agrees with **it**, across the whole summary and
  the full per-year ledger, for a household in a modeled state — plus a direction
  check that the result is strictly more taxed than a federal-only run, so it
  cannot pass by transcription drift.

### Goldens

`tests/goldens.test.ts` is regenerated — the first refresh that was not an engine
bump. Both fixtures live in KY, so both sets moved, including the legacy
bench-convention set. The header explains why that is not the blocking regression
it would normally signal.

## 0.4.2

**An exported plan document now says which build wrote it, and a re-import warns
on version skew.** Delivers the `schemaVersion` stamp named in step 1 of
`enhancements/plan-ingestion-and-round-trip.md`. Additive — no engine bump, no
change to any calculation. All goldens hold **byte-identically**.

On that plan's open decision 3 (skew policy), this release implements **warn,
never refuse for everything the MCP controls**, and makes the one case it does
not control explicit rather than silent — see *Skew policy, precisely* below. The
decision is **not** fully closed: accepting a document written against a *newer*
plan schema needs engine-side work, so that half stays with the owner.

### Added

- **`export_plan` stamps the emitting build's identity.** Alongside the existing
  `plan` / `startYear` / `conventions` / `caveats`, the response now carries
  `schemaVersion` (the engine's `PLAN_SCHEMA_VERSION`, the same source
  `describe_plan_schema` reports — not a duplicated literal), plus `engineVersion`
  and `mcpVersion` from the shared `getVersions()` helper with the same
  best-effort semantics as `get_session` (either degrades to `null` rather than
  throwing). Every previously returned field is unchanged, and the clone-on-export
  contract now covers the **whole** response: `conventions` and `caveats` were
  returned by reference, so a programmatic consumer (Pro's `save_library_plan`
  calls this helper directly) could mutate live session state through the exported
  object. Both are now cloned.
- **`build_plan` accepts the provenance siblings `schemaVersion`,
  `engineVersion` and `mcpVersion`.** Pass an `export_plan` response's siblings
  straight back. Both version checks **warn and import anyway**; neither ever
  refuses:
  - `engineVersion` differing from the running engine adds a caveat. This is the
    skew that can genuinely occur between two shipped builds that can exchange
    documents at all — same plan schema, moved defaults and semantics (the
    0.1.3 → 0.1.4 adoption in 0.4.1 is exactly such a step).
  - `schemaVersion` differing from the installed `PLAN_SCHEMA_VERSION` adds a
    caveat attributed to the **caller**, because a document that reaches the
    accept path has already validated at the installed version — the label, not
    the document, is what disagreed.
  - `mcpVersion` is accepted and recorded but never warned on: for a full plan
    document, the document is the model.
  - `engineVersion` and `mcpVersion` accept **`null`** — the value `export_plan`
    itself emits when a package version cannot be resolved — so a whole export
    response spreads back in verbatim. A null is treated as "unknown" and warns on
    nothing.
  - Omitting all three — every document written before this release — imports
    exactly as it did, with no new caveat and no error.
  - Caveat wording tracks what actually happened to the document: when the caller
    also passed `conventions` (which rewrite IRMAA lookback MAGIs or withdrawal
    ordering before the caveat is emitted), the message says the document was
    accepted *with those conventions applied on top* rather than claiming it was
    imported unchanged.
- **A cross-plan-schema document is now explained instead of leaking a zod
  issue.** A document written by a build on a different plan schema declares that
  version *inside itself*, and the engine's `parsePlan` pins that field to
  `z.literal(PLAN_SCHEMA_VERSION)`. Previously such an import failed with a bare
  `schemaVersion: Invalid input: expected 1`. It now leads with a message naming
  both versions, the direction of the skew and the remedy, with the engine's own
  issues kept underneath. For a document written by a *newer* build the remedy
  named is to upgrade (or to supply an export produced under this build's schema) —
  not to re-export at the older version, which the newer build may have no way to
  do. Older-schema documents are first offered to the engine's
  `migratePlanToCurrent` (its documented pre-`parsePlan` step) and are imported
  with a migration caveat when it can upgrade them; the caller's `schemaVersion`
  sibling is still checked independently in that case, against the version the
  document itself declared, so a migration cannot mask a mismatched label.

### Notes

- **Skew policy, precisely.** Three distinct situations, deliberately handled
  differently:
  1. *Provenance label disagrees with an otherwise-valid document* (`schemaVersion`
     sibling) → **caveat, imported**.
  2. *Different engine build, same plan schema* (`engineVersion` sibling) →
     **caveat, imported**. This is the reachable, real-world case.
  3. *Document written against a different plan schema* → **refused by the
     engine's validator**, with an explanatory message. This is not a policy
     refusal the MCP could waive: the installed engine has no definition for
     another schema's shape, and accepting it would mean guessing at fields. For
     an older schema the engine's migration registry is consulted first; it is
     empty at plan-schema v1, so today only "newer than this build" reaches the
     refusal. Removing that limit is engine work (a v1→v2 migration step), which
     is why decision 3 is recorded above as partially open.
- Provenance siblings are honored only on the full-plan-JSON branch; the typed
  `household`/`policy` path builds a document from scratch at the current version
  and ignores them.
- `getVersions()` moved from `src/adapter.ts` into `src/versions.ts` so
  `buildPlan.ts` can compare engine versions without an import cycle.
  `adapter.getVersions` re-exports it — the import path every consumer
  (`get_session`, `export_plan`, `explain_modeled_result`, Pro) uses is unchanged.
- Tool-surface names and arm groupings are unchanged, so `schemas/tools.v1.json`
  needs no edit and the registry-parity / gateway-parity tests stay green.
- **Follow-up owed in RetireGolden-Docs (not this repo):**
  `enhancements/plan-ingestion-and-round-trip.md` still lists decision 3 as open
  with a "likely:" hedge and does not record the step-1 stamp shipping. Update it
  to say the warn-never-refuse half is resolved and shipped in
  `@retiregolden/mcp` 0.4.2, and that the newer-schema half remains open pending
  an engine migration path. Do this before tagging the release.

### Docs

- `docs/clients.md` skill-folder trees now list `references/plan-ingestion.md`
  (shipped in 0.4.0) alongside `examples.md` and `plan-json.md`, so a reader
  copying the folder knows to expect all three.
- `docs/hosted-transport.md` said the HTTP stub exposes "5 of the 11" tools; the
  stdio surface has been 14 since 0.4.0. Corrected to 5 of 14, with the 9
  unreachable tools named (`describe_plan_schema` and `update_plan` were missing
  from the list), and pointed at `schemas/tools.v1.json` as the count of record.
  `docs/` ships in the npm tarball, so this text reached readers.

## 0.4.1

### Engine

- **Bumped `@retiregolden/engine` 0.1.3 → 0.1.4** (exact pin retained). The
  engine Plan schema now accepts year-keyed historical MAGI values so IRMAA
  lookbacks can preserve distinct pre-horizon tax years. The existing scalar
  historical-MAGI input remains a backward-compatible fallback. The typed
  `pre_horizon_magi` pair and `irmaaLookbackMagis` convention now populate those
  exact years instead of collapsing them to one scalar, and `update_plan` can set
  the year-keyed history directly.

## 0.4.0

**Plan ingestion — an AI can now learn the plan format and build a plan up from
the user's real documents.** Adds the schema-discovery and incremental-mutation
half of the plan round-trip (`export_plan` shipped in 0.2.0). Governed by
`enhancements/plan-ingestion-and-round-trip.md` (steps 3–5). Additive — no change
to any existing tool's behavior or numeric output.

### Engine

- **Bumped `@retiregolden/engine` 0.1.2 → 0.1.3** (exact pin retained). Additive:
  0.1.3 adds the `@retiregolden/engine/schema` export (a zod-free versioned Plan
  JSON Schema + `PLAN_SCHEMA_VERSION`) and changes no calculation. All goldens
  hold **byte-identically**.

### Added

- **`describe_plan_schema`** — returns the engine's versioned Plan JSON Schema
  (the source of truth for authoring a full plan document) plus its
  `schemaVersion`. Optional `path` arg (dotted, e.g. `properties.accounts.items`,
  or JSON pointer, e.g. `/properties/accounts/items`) fetches a subtree to keep
  token cost down. Read-only meta tool. The same schema is **also served as an MCP
  resource** (`plan-schema`).
- **`update_plan`** — incremental merge-semantics mutation of the session plan via
  named domain operations (`add_account` / `replace_account` / `remove_account` by
  id, `add_income` / `replace_income` / `remove_income` by id, `set_assumption`,
  `set_expense`). The mutated plan is validated through the engine **before
  commit**: on failure the session plan is left **unchanged** (never
  half-applied), and `issues` are returned. Requires a seeded plan (`build_plan`
  first; `NO_PLAN` otherwise). Enables multi-document ingestion without rebuilding
  each turn.

### Docs

- New `skills/retiregolden/references/plan-ingestion.md` walking the ingestion
  loop (`describe_plan_schema` → extract → `update_plan` → `validate_plan` →
  repeat) with a worked brokerage-statement-to-account example and guidance on
  asking the user for missing required fields. Pointer added from `SKILL.md`.

### Notes

- Both new tools are stdio-only (`httpExposed: false`), matching the existing
  read-only/authoring tools (`validate_plan`, `export_plan`); the five-tool HTTP
  gateway surface is unchanged. `schemas/tools.v1.json` is updated so the
  three-surface registry-parity test stays green.

## 0.3.0

**The typed `build_plan` path now defaults to real-world, end-user modeling
instead of RetireBench conventions.** The MCP is marketed as a general-purpose
retirement calculator; through 0.2.x the documented easy path silently applied
bench conventions (0% inflation, Kentucky residency, retired-household) to real
users. This release flips those defaults. See the governing plan,
`enhancements/mcp-end-user-realignment.md` WS1.3.

### Breaking

- **Typed-path defaults flipped to the engine's own defaults.** A typed
  `build_plan` with no `assumptions` block no longer forces the growth-neutral
  zeros. The engine's `createEmptyPlan` defaults now flow through:
  **inflation 2.5%/yr** (was 0%), **SS COLA `matchInflation`** i.e. tracking
  inflation (was fixed 0%), **healthcare extra inflation +3%/yr** (was 0%),
  **fallback return 5.5%** for accounts without an explicit rate (was 0%). State
  and local income tax stay at the engine default **0%** (unchanged — set
  `stateEffectiveTaxPct` / `localIncomeTaxPct` to model them). Existing numeric
  results from a bare typed build **will change** (real inflation, non-zero COLA).
- **`household.state` is now REQUIRED.** The old hardcoded `KY` default is gone;
  the engine requires a residence state, so the typed household must supply a
  2-letter `state` code. A typed build that omits it is rejected with
  `household.state is required: provide a 2-letter state-of-residence code …`.
  `assumptions.state` remains an override of the value used, but the household
  must still declare one.
- **A non-zero `wage` is now a hard error.** Previously a person's `wage` was
  silently unmapped with a caveat; the typed path is a retired-household contract,
  so a non-zero wage now fails the build with
  `person <i>: wages are not modeled; remove wage or use full plan JSON`. Model
  pre-retirement earnings via the full plan JSON path.

### Changed

- **`household.growth.*` is documented as NOMINAL, not real.** These fractions have
  always been written straight into the engine's nominal `annualReturnPct`; the prior
  "real annual return rates" wording was identity-safe only while inflation was forced
  to 0. With the new ~2.5% default inflation the distinction matters, so the schema,
  `SKILL.md`, `docs/clients.md`, and `examples.md` now say nominal (real ≈ growth −
  inflation). This is a documentation/label fix — no numeric behavior changed, and the
  new-default goldens already reflect nominal returns.
- The state-income-tax footgun caveat now fires on the primary typed path too (whenever
  `stateEffectiveTaxPct` is left unset, not only when `assumptions.state` is used), so a
  plain `household.state: "CA"` build is still warned that state tax is modeled at 0%.
- `dobMonthDay` (default `06-15`), `sex` (default `average`), and `qualifiedRatio`
  (default `0.85`) are unchanged as neutral, overridable defaults — their tool/schema
  descriptions now state they are defaults, not bench artifacts.
- Every tool description, `SKILL.md`, `skills/retiregolden/references/`, and
  `docs/clients.md` updated to document the new defaults, the required `state`
  field, and the wage hard error, and to explain when to still pass `assumptions`.

### Compatibility

- **RetireBench is unaffected.** It pins `@retiregolden/mcp` at `0.2.x` and, as of
  its WS1.2 change, passes every convention explicitly through the `assumptions`
  block (plus `state: 'KY'`), so its scored numbers do not move with this flip.
- **RetireGolden-Pro is not updated here.** Pro pins `^0.1.1`/`0.2.x` and needs a
  deliberate bump to consume 0.3.0 (plan WS5.11) — intentionally out of scope.
- The golden-number suite proves both directions: the legacy bench literals still
  reproduce exactly when the conventions are passed explicitly (legacy override
  path preserved), and a second golden set pins the new engine-default outputs.

### Dependencies

- Adopts **`@retiregolden/engine` 0.1.2** (tax withdrawal fixed-point convergence
  fix plus graceful handling of tax-solver discontinuities). The engine is now
  **exact-pinned** (`0.1.2`, no caret). Projection, tax, conversion, and batch
  golden/expected numbers have been refreshed to reflect 0.1.2 output; Monte Carlo
  success rates (pathCount 300 / seed 7) are unchanged.

## 0.2.1

No functional changes. This release validates the switch to npm Trusted
Publishing (OIDC): the publish workflow now authenticates via GitHub OIDC
instead of a long-lived `NPM_TOKEN`, and OIDC auth can only be exercised by a
real publish (a dry-run never authenticates). The `package-lock.json` version
fields, left at 0.1.1 through the 0.2.0 release, are also realigned to match.

## 0.2.0

### Breaking

- **`run_projection` default response shape changed.** It now defaults to
  `detail: 'summary'`, returning `startYear` / `endYear` / `summary` / `caveats`
  only and **omitting the per-year `years[]` array** that 0.1.x always returned.
  Pass `detail: 'years'` to get the full per-year ledger (taxes, penalties, MAGI,
  Medicare premiums, IRMAA tier, Roth conversions, withdrawals, shortfall).
  Callers that read `years[]` must now request `detail: 'years'` explicitly.
- **`run_projection` no longer accepts a `startYear` override.** A projection
  always runs from the session plan's `startYear`; rebuild via `build_plan`
  (`startYear` there) to change it. This keeps the projection window consistent
  with the plan the session was built from.

### Added

- **`assumptions` block on `build_plan`.** Optional overrides for the typed-path
  modeling defaults: `inflationPct`, `healthcareExtraInflationPct`,
  `defaultReturnPct`, `ssColaPct`, `state`, `stateEffectiveTaxPct`,
  `localIncomeTaxPct`, `qualifiedRatio`, `dobMonthDay`, `sex`. Omitted fields keep
  the bench defaults (0% inflation, 0% SS COLA, state KY with 0% state tax,
  June-15 DOBs, sex `average`, qualifiedRatio 0.85). `*Pct` fields are percents
  (2.5 = 2.5%); `household`/`policy` rates remain fractions (0.05 = 5%).
  `dobMonthDay` is calendar-validated (month 01-12, day within that month, 02-29
  allowed). Setting `state` alone does not switch on state income tax — a caveat
  reminds you to also set `stateEffectiveTaxPct`; a single `sex`/`dobMonthDay`
  applies to every person in a multi-person household (also caveated).
- **Monte Carlo percentiles.** `run_monte_carlo` now surfaces the ending
  investable-balance distribution as `percentiles` (`p10`/`p25`/`p50`/`p75`/`p90`)
  alongside `successRate` and `requiredFloorSuccessRate`.
- **`export_plan` tool.** Exports the session plan as full engine plan JSON plus
  the session `startYear` and `conventions`, round-trippable via
  `build_plan({ plan, startYear, conventions })`. Returns a clone, so mutating the
  exported document does not affect the live session. Pass the exported `startYear`
  back on re-import or a non-2026 session's projection will diverge.
- **Provenance fields.** `get_session` and `explain_modeled_result` report the
  running `mcpVersion` and `engineVersion` (best-effort; each degrades to `null`
  if it cannot be resolved).
- **Declarative tool table.** A single tool registry (`src/toolTable.ts`) is now
  the one source of truth for the tool surface; both the stdio registration and
  the HTTP gateway drive off it, and `schemas/tools.v1.json` is kept honest
  against it by a parity test.

### Notes

- When full plan JSON is supplied to `build_plan`, it takes precedence and any
  typed `household`/`policy`/`conversion`/`assumptions` supplied alongside it are
  ignored — a caveat now lists exactly which fields were ignored.
