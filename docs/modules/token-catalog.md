# Token Catalog Module

> **Living document.** Read this before modifying the module. Update it in the same change whenever the module's behavior, endpoints, files, or dependencies change.

**Source:** `src/assets/`, `src/types.ts` · **Last verified:** 2026-09-06

## Purpose

The static list of tokens the faucet offers, vendored into the repo as TypeScript literals. It is the single source of truth for which contract addresses the UI can mint. Adding or rotating a testnet token is a code change here, not a config change.

## Structure

| File | Purpose |
|---|---|
| `src/assets/tokens.ts` | `tokensJson`, an array of network entries: `mainnet`, `testnet`, `standalone` (`src/assets/tokens.ts:3`, `:7`, `:107`). |
| `src/assets/nativeTokens.ts` | `XLM_CONTRACT_TESTNET` and the one-element `nativeTokens` array. |
| `src/types.ts` | `Token` and `NetworkTokens` interfaces. |
| `src/assets/react.svg` | Unused template asset from the Vite scaffold. |

## Public surface

- **`tokensJson`** (`src/assets/tokens.ts:1`) - untyped array literal, cast to `NetworkTokens[]` at the consumer (`src/App.tsx:32`).
- **`nativeTokens: Token[]`** (`src/assets/nativeTokens.ts:5`) - contains XLM only.
- **`XLM_CONTRACT_TESTNET`** (`src/assets/nativeTokens.ts:3`) - `CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC`.
- **`Token`** (`src/types.ts:1-8`) - `name`, `contract`, `code`, `icon`, `decimals`, optional `issuer`.
- **`NetworkTokens`** (`src/types.ts:10-13`) - `network: string`, `assets: Token[]`.

## What is actually in the catalog

| Network | Entry | Assets | Codes |
|---|---|---|---|
| `mainnet` | `src/assets/tokens.ts:3-5` | 0, empty array | none |
| `testnet` | `src/assets/tokens.ts:7` | 13 | XLM, XTAR, USDC, XRP, ARST, AQUA, EURC, BTC, BRL, UXIV, CYON, JAMN, VEOF |
| `standalone` | `src/assets/tokens.ts:107` | 13 | XLM, XTAR, USDC, XRP, ARST, AQUA, EURC, BTC, BRL, WUNO, RUDT, RUDJ, BAXO |

Every asset in the file declares `decimals: 7`. Eight of them carry an `issuer` field; the rest omit it.

## Dependencies

- `src/assets/nativeTokens.ts:1` imports the `Token` type from `src/types.ts`. Nothing else in the module has imports.
- Consumed only by `src/App.tsx:3-4`. See [faucet-app.md](faucet-app.md).
- `icon` URLs point at external hosts (coingecko, ultrastellar, dogstarcoin, trustwallet raw GitHub). Several entries have `icon: ""`, and the UI skips the `<img>` when the string is empty (`src/App.tsx:111`, `src/App.tsx:147`).

## Gotchas & invariants

- **The XLM contract is duplicated** between `src/assets/tokens.ts:11` and `src/assets/nativeTokens.ts:3`. The app's dedupe filter compares against the `nativeTokens.ts` constant (`src/App.tsx:35`), so if the two ever diverge XLM renders twice in the UI.
- **`mainnet` is deliberately empty.** This is a testnet faucet; do not populate it without understanding that the UI would then be able to point at mainnet contracts.
- **`standalone` is dead code today.** Nothing reads it (`src/App.tsx:32` hardcodes `'testnet'`). It exists for local Stellar quickstart networks whose contract IDs differ per deployment, so its addresses go stale silently.
- **`tokensJson` is not type-annotated** at its declaration (`src/assets/tokens.ts:1`). The cast happens at the call site, so a malformed entry compiles fine and fails only at runtime.
- These contract addresses must match whatever the Soroswap faucet API is willing to mint. A token added here that the API does not know will surface only as a failed mint banner.

## Testing

No tests. There is no schema validation or fixture check over the catalog, so a typo in a contract address is caught only by a failing mint at runtime.
