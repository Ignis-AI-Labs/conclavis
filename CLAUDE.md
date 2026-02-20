# Conclavis — Claude Code Standards

These standards govern all work in this repository. They are adapted from the Ignis AI Labs coding standards for Conclavis's TypeScript/Node.js/React/Erlang/Rust stack.

---

## Branch Strategy

| Branch | Purpose | Who merges into it |
|--------|---------|-------------------|
| `main` | Production. Always deployable. | Seniors and lead devs only. |
| `dev` | Integration. All active work converges here. | Seniors and lead devs only, via approved PRs. |
| `{name}/dev` | Personal working branch. One per developer or agent. | The branch owner. |

### Rules

1. **`main` is sacred.** Only seniors/leads merge into it, only from `dev`, only when `dev` is stable.
2. **`dev` is the shared workspace.** Only seniors/leads pull PRs into `dev`. No one pushes directly.
3. **Every contributor gets one branch: `{name}/dev`.** Examples: `eli/dev`, `claude/dev`.
4. **Branch from `dev`, PR back to `dev`.** No exceptions.
5. **Contributors do not merge their own PRs.** Open the PR; a senior/lead reviews and merges.
6. **No feature branches, no hotfix branches, no release branches.** All work happens in your personal branch.

### Flow

```
claude/dev ──→ PR ──→ dev ──→ (senior/lead merge) ──→ main
```

---

## Claim-Before-Work Protocol

Before starting any task, commit **and push** your claim to the `TODO.md` file. An unpushed claim is invisible — it doesn't exist.

**The rule: push the task-tracking update, then start coding. Never the other way around.**

### Claiming

```bash
git pull origin dev
# Edit TODO.md: [ ] → [~], add @name and date
git add TODO.md && git commit -m "claim: [task] - @claude" && git push origin claude/dev
# WAIT for push. Only then start coding.
```

### Completing

```bash
# Edit TODO.md: [~] → [x], update summary table
git add . && git commit -m "complete: [task] - description" && git push origin claude/dev
```

---

## TODO File Format

Task tracking lives in `TODO.md` at the repo root. For this project, domain-specific files may be used: `TODO-AUTH.md`, `TODO-E2E.md`, etc.

```markdown
| Status | Task | Assignee | Claimed |
|--------|------|----------|---------|
| [ ] | Unclaimed task | - | - |
| [~] | In-progress task | @claude | 2026-02-20 |
| [x] | Completed task | @claude | 2026-02-18 |
```

Rules:
- One task per row. Break large tasks into subtasks.
- Tasks are actionable — concrete work, not goals.
- Completed tasks stay in the file.
- Update the summary table whenever a task changes status.

---

## Functional Programming Principles

These apply to all TypeScript code in this project.

### Pure Functions First

Every function should be pure wherever possible: same input, same output, no side effects.

- Return value is fully determined by arguments
- No reading or writing external state (no globals, no DB calls, no filesystem access inside pure logic)
- Arguments are not mutated

### Immutability

Never mutate data. Always create new copies.

- Use spread operators, `map`, `filter`, `reduce` — never `push`, `splice`, or direct property mutation
- Use `readonly` and `as const` where appropriate
- If a value needs to change, produce a new value

### Composition Over Inheritance

Build complex behavior by composing small functions, not extending class hierarchies.

- Prefer higher-order functions
- Favor small, reusable building blocks over monolithic classes
- When polymorphism is needed, prefer interfaces and composition over class inheritance

**Exception:** This codebase uses DI-based class services (e.g., `AuthService`, `ChannelService`). Follow the existing class-based service pattern for consistency. Apply FP principles within methods.

### Declarative Over Imperative

Express **what** should happen, not **how**.

- Prefer `map`, `filter`, `reduce` over manual loops
- Prefer data-driven configuration over procedural setup

### Single Responsibility

Each function does one thing. Maximum 3 parameters — group related params into structured objects.

### Isolated Side Effects

Side effects (I/O, DB, network) are pushed to the boundaries.

- Core logic = pure functions transforming data
- Side effects happen at edges: controllers, middleware, repository methods
- Pattern: **gather inputs → pure transformation → emit outputs**

---

## Research and Planning Discipline

### Read Before Modifying

- Read the file and surrounding functions fully before editing
- Trace the call chain — know callers and callees
- Understand data flow: what comes in, what goes out

### Search for Existing Patterns

- Search the codebase before creating anything new
- Follow established patterns (see Project Conventions below)
- If something almost fits, extend it rather than duplicating

### Scope the Work

- List all files that will be affected before writing code
- Identify side effects: will this break callers, tests, downstream behavior?
- Check for related code that needs the same change

### Plan the Approach

- Choose the **smallest change** that achieves the goal
- Prefer targeted edits over rewrites
- Consider edge cases before implementing, not after

---

## Project Conventions

These are patterns specific to this codebase. Follow them for consistency.

### Package Structure

- Package scope: `@conclavis/*`
- All packages under `packages/`
- Service apps: `conclavis_server`, `conclavis_app`, `conclavis_gateway`, etc.
- TSConfig path alias: `@conclavis/*` → `packages/*/src/index.tsx`

### Auth Services

- DI pattern: `AuthService` delegates to sub-services (`AuthMfaService`, `AuthWalletService`, etc.)
- Challenge-response for key-based auth: nonces stored in KV cache with TTL, consumed on use
- Follow the `WebAuthn` pattern for new auth methods

### File Locations

| What | Where |
|------|-------|
| Database row types | `packages/api/src/database/types/` |
| Table definitions | `packages/api/src/Tables.tsx` |
| Error classes | `packages/errors/src/domains/` |
| Zod schemas | `packages/schema/src/domains/` |
| Rate limit configs | `packages/api/src/rate_limit_configs/` |
| Hono env types | `packages/api/src/types/HonoEnv.tsx` |
| Service wiring | `packages/api/src/middleware/ServiceMiddleware.tsx` |
| Controllers | `packages/api/src/*/` (e.g., `auth/AuthController.tsx`) |

### Token Prefix

`ccl_` for auth session tokens.

### Commit Style

Conventional Commits format:
```
type(scope): short description
```

Types: `feat`, `fix`, `docs`, `refactor`, `perf`, `test`, `chore`, `ci`, `build`, `revert`

### Tech Stack

- **Frontend**: React 19, Electron, Rust/WASM (`libconclavis`), Rspack, Tailwind CSS 4
- **Backend**: Node.js/TypeScript, Hono framework, Erlang/OTP (WebSocket gateway)
- **Database**: SQLite (default), Cassandra (distributed), Valkey (cache), Meilisearch (search)
- **Voice/Video**: LiveKit
- **Messaging**: NATS for inter-service communication
- **Package Manager**: pnpm (workspaces)
- **Build**: Turbo
- **Dev Environment**: devenv/Nix

---

## Anti-Patterns

Avoid these explicitly:

- **Mixing fetch and transform.** Separate data retrieval from transformation.
- **Mutable shared state.** Redesign the data flow if you need it.
- **God functions.** Functions longer than ~30 lines or touching multiple concerns are too big.
- **Duplicating existing logic.** Search the codebase first.
- **Changing code without reading it.** Read and understand context before editing.
- **Random iteration.** If a change didn't work, diagnose the failure before trying something else.
