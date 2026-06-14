# Verify Stage — Consolidated Review: Entra RBAC (feature/entra-rbac)

**Date:** 2026-06-01
**Reviewers:** security-reviewer (opus), code-reviewer (opus), verifier
**Scope:** `git diff feature/plugin-and-mcp..feature/entra-rbac -- deploy/` (6 commits, ~17 src/test files)
**Consolidated verdict:** **FIX-REQUIRED** (team-fix loop iteration 1). 0 Critical. 2 HIGH (consensus) + 1 HIGH live-only + several MEDIUM.

## What both reviewers confirmed CORRECT (no change needed)
- **AC-11 JWT validation is real & well-tested** — `entra.ts:74-84` jose.jwtVerify pinned to RS256 (blocks alg:none / HS-RS confusion), pinned issuer + audience + exp; JWKS host tenant-derived (no SSRF). Forged/tampered/expired/wrong-aud/wrong-iss all rejected with coverage.
- **R4/AC-5 forbidden-resource double-enforcement** — `register.ts:36-100`: forbidden resources both unregistered AND re-checked in the read closure before any R2 read; returns DENIED_TEXT, never a body.
- **R5 per-request filtering** — `server.ts:28-33` reads `this.props.roles` per session; no cached filtered catalog.
- **Role map matches plan §3.4 exactly**, prefix-collision-free (`devsecops-`≠`dev-`, `sa-`≠`qa-`).
- **AC-12 secret hygiene clean** — `.dev.vars*`/`.env` gitignored; only placeholders in examples; no secrets in diff.
- **tokenExchangeCallback** correctly used only to preserve props on refresh.
- No `any` leaks; no mocks-to-pass in src; `isolatedStorage:false` justified.

## FIX-REQUIRED (this loop — all within the no-live-deploy boundary)

### F1 — HIGH (consensus: sec#1 + code M2/M3): Upstream Entra OAuth `state` is unsigned/forgeable; no CSRF binding, no PKCE
`router.ts:47-53,106-152`, `guide.ts:19`. `encodeState`/`decodeState` are plain `btoa(JSON.stringify())` — no signature, no server-side nonce, no PKCE. Login-CSRF on `/guide`; forged `oauthReq` flows into `completeAuthorization` on the MCP leg. The `@cloudflare/workers-oauth-provider` only protects the downstream (worker↔Claude Code) leg — this hand-rolled upstream (worker↔Entra) leg is unprotected.
**Fix:** HMAC-sign `state` (reuse `session.ts` helpers) + bind to an HttpOnly/Secure/SameSite=Lax nonce cookie set on `/authorize`, verify both constant-time in the callback before `exchangeCode`/`completeAuthorization`; add PKCE (S256 `code_challenge`/`code_verifier`). Tests: tampered state rejected, missing/mismatched nonce rejected, PKCE round-trip.

### F2 — HIGH live-only (sec#2): Token requests only Graph scopes → wrong `aud` + empty `roles` against real Entra
`entra.ts:88,146` request `scope="openid profile email"`; runbook never does "Expose an API". Live consequence: device-flow token used by `/install.sh`+`/download` gets `aud`=Microsoft Graph → `validateEntraJWT` rejects 401 (AC-6/7/9 fail live); App Roles miss the validated token → `rolesFromClaims`→`[]` → users silently downgraded to shared-only (AC-3 weakened). Mocked tests pass because aud/roles are injected.
**Fix (code now):** request the app's own API scope (`api://<client-id>/.default` or `access_as_user`) in both flows; set/validate `audience = api://<client-id>` (drive via existing `ENTRA_AUDIENCE`). **Fix (runbook):** add the "Expose an API" / App ID URI step. Unit-test the requested scope + validated audience. Full confirmation = staging AC matrix item #1.

### F3 — HIGH (code H1 + sec#6): Device-token proxy unthrottled + no observability
`router.ts:74-79,156-190`. `POST /auth/device/token` proxies any device_code with no server-side poll-interval enforcement, no per-IP cap, no logging → tenant-wide Entra throttling / race risk. Plan §8 deny-counter + auth-outcome logging is unimplemented.
**Fix:** enforce poll interval server-side (429 on too-fast), best-effort per-IP rate limit (KV/in-memory; document limits), and structured allow/deny logging across the gates (NO token contents). Test: poll-too-fast → 429.

### F4 — MEDIUM (sec#3): Fail-open empty-secret fallbacks
`entra.ts:31-33,76`, `router.ts:59,135`, `guard.ts:77`. `str()` coerces missing vars to `""`; unset `SESSION_SECRET` HMACs with empty key → forgeable cookies; audience silently falls back.
**Fix:** fail closed — throw on empty `SESSION_SECRET` / `ENTRA_*` / audience. Test: empty SESSION_SECRET → throws (not forgeable).

### F5 — HIGH (code H2): OAuthProvider boundary casts unverified
`index.delivery.ts:17-37` uses `as unknown as` erasing handler typing — where green CI can hide a runtime 500 on `/mcp`.
**Fix:** narrow the cast to the one diverging member (`getSetCookie`); confirm `npm run type-check` clean. Live `claude mcp add` (AC-2) deferred to staging.

## SHOULD (include if low-cost; not blocking)
- **M1** `router.ts:130-132` — `str()`-guard `email`/`preferred_username`.
- **M5** add an end-to-end `SELF.fetch` test driving `DeliveryMCP` with injected `this.props.roles` → filtered `resources/list` (strengthens AC-3/4/5 beyond unit stubs; props-injection wiring at `server.ts:28-33` currently untested outside staging).
- `session.ts:44-49` — prefer `crypto.subtle.verify("HMAC",…)` (byte-constant-time) over string `timingSafeEqual`.
- **L1** move device handlers to `routes/device.ts` (router.ts ~191 lines).
- Run `npm audit --omit=dev` → confirm 0 critical/high (security-scan gate).

## DEFER to human staging gate (live-only — do NOT block this loop)
- AC-2 Claude Code DCR end-to-end through real Entra (+ confirm exact redirect-URI matching for DCR clients — sec#5).
- Real device login + real JWKS.
- The Entra "Expose an API" portal config itself (human does it per runbook; F2 makes the code request the right scope).

## Evidence gap to close (lead runs)
- Both reviewers + verifier were sandbox-blocked from `npm install`/test. **AC-13 + the 51-test claim need a fresh run** — lead is running `npm install --ignore-scripts && npm test && npm run type-check && npm run lint:fix` (Node 22) to confirm baseline before/after fixes.
- Verifier static count was 46 `it(` vs 51 claimed — resolve via real run (likely `it.each`/parameterized).

---

## Fix loop 1 — outcome (2026-06-01)

worker-code addressed F1–F6 + the SHOULD items (M1, M5, crypto.subtle.verify, L1). New modules: `auth/oauth-state.ts`, `auth/throttle.ts`, `auth/observability.ts`, `routes/device.ts`; new tests `oauth-state.test.ts`, `entra-scope.test.ts`, `throttle.test.ts`, `mcp/real-server.test.ts`.

**Lead-run gate (Node 22, independent):** `npm test` → **83/83 pass (11 files)** · `tsc --noEmit` exit 0 · `oxlint` 0/0 · `npm audit --omit=dev` → **0 vulnerabilities**.

**Security re-review verdict: SHIP.** F1 RESOLVED (HMAC-signed state + HttpOnly nonce cookie + PKCE S256, verified before exchange; replay bounded + cross-user-safe). F2 RESOLVED (app API scope `api://<client-id>/.default` in both flows; audience validated, no bypass path). F3 RESOLVED (429 throttle + per-IP cap + logAuth with no token contents). F4 RESOLVED (requireEnv/hmacKey fail closed). F5 RESOLVED (FetchHandler-typed bridge; missing `.fetch` now fails type-check). F6 confirmed (0 high in prod deps). **Zero open Critical/High.**

**Non-blocking LOW/INFO follow-ups (optional polish):**
1. `device.ts:48`/`throttle.ts:50` — when `cf-connecting-ip` is null the per-IP layer is skipped (always present at CF edge; harden as a single shared bucket for defense-in-depth).
2. `router.ts:165` — two `set-cookie` via comma-join works (Max-Age, no comma) but prefer `headers.append("set-cookie", …)` twice for robustness.
3. `device.ts:30` — `detail: String(e)` echoes upstream Entra error text; consider a generic message.
4. Follow-up: a Durable Object for a hard device-poll rate limit (KV is eventually-consistent — documented in `throttle.ts`).

**Live-only items still deferred to the human staging gate:** AC-2 (Claude Code DCR end-to-end through real Entra), real device login + real JWKS, and the Entra portal "Expose an API" config (now documented in `entra-setup.md` Step 5b; F2 makes the code request the right scope).
