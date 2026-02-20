# TODO — Conclavis

## Rebrand

| Status | Task | Assignee | Claimed |
|--------|------|----------|---------|
| [x] | Rename all `fluxer_*` directories to `conclavis_*` | @claude | 2026-02-20 |
| [x] | Update all `@fluxer/*` package names and imports to `@conclavis/*` | @claude | 2026-02-20 |
| [x] | Rename Erlang modules (`fluxer_gateway_*` → `conclavis_gateway_*`) | @claude | 2026-02-20 |
| [x] | Rename Rust/WASM crate (`libfluxcore` → `libconclavis`) | @claude | 2026-02-20 |
| [x] | Update token prefix (`flx_` → `ccl_`) | @claude | 2026-02-20 |
| [x] | Update all copyright headers, configs, env vars, locale files | @claude | 2026-02-20 |

## Wallet Authentication (SIWE / EIP-4361)

| Status | Task | Assignee | Claimed |
|--------|------|----------|---------|
| [x] | Add `WalletCredentialRow` type and table definitions | @claude | 2026-02-20 |
| [x] | Add wallet error codes and error classes | @claude | 2026-02-20 |
| [x] | Add Zod schemas for wallet endpoints | @claude | 2026-02-20 |
| [x] | Create `WalletRepository` (CRUD for wallet credentials) | @claude | 2026-02-20 |
| [x] | Create `AuthWalletService` (SIWE challenge-response, verify, link/unlink) | @claude | 2026-02-20 |
| [x] | Add wallet routes to `AuthController` (challenge, authenticate, register) | @claude | 2026-02-20 |
| [x] | Add wallet rate limit configs | @claude | 2026-02-20 |
| [x] | Wire `AuthWalletService` into `ServiceMiddleware` and `HonoEnv` | @claude | 2026-02-20 |
| [x] | Add `registerWalletUser` to `AuthRequestService` | @claude | 2026-02-20 |
| [ ] | Frontend: `WalletConnectButton` component (wagmi + web3modal) | - | - |
| [ ] | Frontend: `WalletSignaturePrompt` component | - | - |
| [ ] | Frontend: `WalletRegistrationForm` component | - | - |
| [ ] | Frontend: Wallet linking section in user settings | - | - |
| [ ] | Add wallet linking routes to user auth controller | - | - |

## Per-Channel E2E Encryption

| Status | Task | Assignee | Claimed |
|--------|------|----------|---------|
| [ ] | Add device key types and tables (`user_device_keys`) | - | - |
| [ ] | Add encryption epoch types and tables (`channel_encryption_epochs`) | - | - |
| [ ] | Add `encrypted`, `encryption_epoch_id`, `encryption_algorithm` to channel schema | - | - |
| [ ] | Add `encrypted`, `encryption_epoch_id`, `encryption_iv` to message schema | - | - |
| [ ] | Create encryption epoch API endpoints (create, rotate, distribute keys) | - | - |
| [ ] | Skip search indexing and embed generation for encrypted channels | - | - |
| [ ] | Client: `ChannelKeyStore` (IndexedDB-backed epoch key cache) | - | - |
| [ ] | Client: Extend `E2EEncryption.tsx` with symmetric key encrypt/decrypt | - | - |
| [ ] | Client: Encrypt-before-send in `MessageQueue` for encrypted channels | - | - |
| [ ] | Client: Decrypt-on-receive for encrypted messages | - | - |
| [ ] | Rust/WASM: AES-256-GCM + X25519 crypto module for batch operations | - | - |
| [ ] | UI: Encryption indicators (lock icon, channel header badge) | - | - |
| [ ] | UI: Encryption toggle in channel settings | - | - |
| [ ] | UI: Decryption failure placeholder | - | - |
| [ ] | Multi-device key sync via `DEVICE_KEY_REQUEST` gateway event | - | - |
| [ ] | Optional: Password-derived encrypted key backup | - | - |

## Infrastructure

| Status | Task | Assignee | Claimed |
|--------|------|----------|---------|
| [x] | Set up coding standards (`CLAUDE.md`, `TODO.md`) | @claude | 2026-02-20 |
| [ ] | Set up proper branching (`main` / `dev` / `claude/dev`) | - | - |
| [ ] | Update `CONTRIBUTING.md` branching references (`canary` → `dev`) | - | - |

---

## Summary

| Category | Total | Done | In Progress | Unclaimed |
|----------|-------|------|-------------|-----------|
| Rebrand | 6 | 6 | 0 | 0 |
| Wallet Authentication | 14 | 9 | 0 | 5 |
| Per-Channel E2E Encryption | 16 | 0 | 0 | 16 |
| Infrastructure | 3 | 1 | 0 | 2 |
| **Total** | **39** | **16** | **0** | **23** |
