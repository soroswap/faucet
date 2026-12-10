# Token Catalog

**Source:** `src/assets/`, `src/types.ts`

## Purpose

The tokens the faucet offers, vendored as TypeScript literals: the single source of the contract addresses the UI can mint. Adding or rotating a token is a code change here.

## Gotchas & invariants

- **The testnet XLM contract lives in two places**: the XLM entry of the `testnet` list in `tokensJson`, and `XLM_CONTRACT_TESTNET` in `nativeTokens.ts`. The app's dedupe filter compares against `XLM_CONTRACT_TESTNET`, so if the two diverge XLM renders twice. Change both together.
- **`tokensJson` has no type annotation.** It is cast to `NetworkTokens[]` at the call site in `App.tsx`, so a malformed entry compiles and fails only at runtime.
- `mainnet` is an empty array and nothing reads it; the app only reads `testnet`.
- `standalone` is never read either. Its contract IDs are checked by nothing, so they can go stale silently.
- An empty `icon` string is valid: the UI skips the `<img>` when it is falsy. Non-empty icons are hotlinked from third-party hosts.
- `issuer` is optional on `Token` and only some entries carry it; nothing in the app reads it.

## Contracts with other modules

- Consumed only by `src/App.tsx` ([faucet-app.md](faucet-app.md)).
- The contract addresses must match what the Soroswap faucet API is able to mint. A token listed here that the API does not know shows up only as a failed-mint banner.

## Testing

No tests and no schema check over the catalog: a typo in a contract address is caught only by a failing mint at runtime.
