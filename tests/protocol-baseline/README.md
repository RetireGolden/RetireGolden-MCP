# Protocol baseline

This directory holds the pre-v2 public MCP protocol baseline for `@retiregolden/mcp`. It is deliberately a wire-level companion to `tests/goldens.test.ts`: goldens freeze the pinned engine's numeric behavior, while this file freezes what an MCP client observes from the v1 SDK. With the engine pin unchanged, a mismatch is an SDK/wire regression.

`baseline.json` is generated, reviewed, and committed deliberately. It contains:

- the negotiated stdio protocol version, sentineled `serverInfo`, the initialize `serverCapabilities` and `serverInstructions` returned by the client, and the complete raw initialize result captured at the transport (so fields the client getters cannot see, such as `_meta`, are fingerprinted too);
- the complete `tools/list` result and its digest;
- the complete `resources/list` and `resources/read` responses and their digests, plus the `plan-schema` resource identity, content URI (must match the advertised URI), and canonical schema digest;
- deterministic payload hashes and envelope fingerprints for one long-lived stdio session and the authorization-refusal in-memory lane.
- a `get_session_omitted_arguments` step that calls `get_session` with no `arguments` key, characterizing SDK-owned envelope behavior (v1 rejected omission; v2 treats it as `{}`).

The capture canonicalizes every value before it is stored or hashed:

- Object keys sort recursively; array order is preserved.
- Every property named `mcpVersion` is replaced with `"<mcp-version>"`, including in exports and re-import arguments. The initialize `serverInfo.version` and `meta.mcpPackage` use the same sentinel. The package's real version remains visible in git history and `CHANGELOG`.
- Every property named `solveMs` is replaced with `"<timing>"` (the optimizer's wall-clock solve time), and every property named `updatedAtIso` or `createdAtIso` with `"<timestamp>"` (engine-stamped wall-clock timestamps on plan documents). Diagnostic timing and timestamps are not part of the calculation contract.
- Every captured session reads "now" as one fixed instant (`BASELINE_NOW` in `scripts/capture-protocol-baseline.mjs`, mid-2026). A session's default start year follows the clock, and `get_session` reports it before any build, so an unpinned capture would drift every 1 January. The stdio child is started with `node --import scripts/baseline-clock.mjs`, which moves the child's `Date` to that instant (the package never loads that file); the in-memory lane injects the same instant as its session clock.
- Sentinels apply only when the value has the expected shape: `mcpVersion` must be a string (null stays null), `solveMs` must be finite, and ISO timestamp fields must match the ISO-8601 pattern. A volatile field that changes type is drift, not noise.
- Numbers use ordinary `JSON.stringify` serialization. Nothing is rounded; byte equality is the contract.
- Hashes are lowercase SHA-256 hex digests of the canonical `JSON.stringify` text.
- Each successful tool call stores both a `payloadHash` (first text block parsed as JSON) and an `envelopeHash` over the full `CallToolResult` shape: `isError`, every content block canonicalized in full (text blocks spread all fields except `text`, which becomes parsed canonical JSON or stripped plain text; non-text blocks are canonicalized whole), and optional `structuredContent` / `_meta` when present. Reordering, adding, or removing content blocks therefore fails the baseline even when the first text payload is unchanged.
- `resources/list` and `resources/read` each get a digest over the complete SDK response. Capture verifies that the read content item's `uri` equals the URI advertised in `resources/list`; the schema must be served under its advertised URI, not merely as the first content item.
- Capture refuses to run unless the resolved `@modelcontextprotocol/sdk` dev dependency is v1 (`1.*`). The baseline observer stays the frozen v1 client even after the server migrates to v2 packages under different names; do not observe the migration through the SDK generation being migrated to. The observer moves only by a deliberate, maintainer-approved re-pin that does three things: bumps the `@modelcontextprotocol/sdk` dev dependency; re-captures the baseline through the new observer and confirms that everything except `meta.sdkPackage` (and the machine's `meta.nodeMajor`) is byte-identical to the committed file; then commits only the `meta.sdkPackage` change, with a CHANGELOG entry. If anything else differs, the re-pin stops and the drift is investigated as an SDK/wire change. Observer history: 1.30.0 → 1.32.0 → 1.32.1 → 1.32.2 (see CHANGELOG, 0.13.1).
  Dependabot ignores `@modelcontextprotocol/sdk` in [`.github/dependabot.yml`](../../.github/dependabot.yml) because the observer is frozen at 1.32.2 and re-pins are deliberate; update this version when re-pinning.
- Machine-local paths are stripped before error messages and non-JSON text enter a fingerprint. Known checkout and home-directory roots (including paths with spaces) and the current username are replaced before generic path regexes run.
- A malformed tool call may be a JSON-RPC protocol error rather than a tool result. Its code and a digest of the message after machine-local paths are stripped are recorded, never a raw local path.

Regenerate with:

```bash
pnpm run baseline:capture
```

The command rebuilds `dist/` itself before capturing, so a stale build can never be frozen into a
regenerated baseline.

Regenerate only as a deliberate, reviewed consequence of an engine bump (with the `highs` solver pin that moves with it, see CONTRIBUTING.md) or an intentional public protocol-contract change. Never regenerate casually to turn a red baseline test green: if neither the engine pin nor the solver pin changed, investigate the SDK/wire change as a blocking regression. `meta.solverPackage` records the solver the baseline was captured with, because `run_optimizer`'s payload moves with it.
