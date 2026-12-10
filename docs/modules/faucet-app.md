# Faucet App

**Source:** `src/` (`App.tsx`, `main.tsx`, styles)

## Purpose

The whole user-facing faucet: a wallet-address field, the token cards, and one POST per mint to the Soroswap faucet API. It holds no minting logic; the API does the funding, so an API contract change is fixed here and nowhere else.

## Gotchas & invariants

- **The loose address check is deliberate.** `handleMint` only rejects an empty trimmed string; there is no format validation anywhere in `src/`. That is what lets a smart-wallet contract address (`C...`) through alongside classic `G...` accounts. Do not tighten it into a `G...` validator. The input placeholder still reads `G...`, which under-describes what is accepted.
- The address is forwarded as typed: the trim is only used for the empty check, and `mintToken` interpolates the raw value into the query string without URL-encoding. A malformed address surfaces only as the generic failure banner.
- **XLM must not appear in both sections.** The load effect drops the entry whose contract equals `XLM_CONTRACT_TESTNET` from the testnet grid, because `nativeTokens` already renders XLM in the "Native Token" section. See [token-catalog.md](token-catalog.md) for the duplicated constant.
- Native XLM goes through the same `handleMint` and the same faucet endpoint as every other token; there is no separate native-asset path.
- Only the `testnet` catalog entry is read (hardcoded in the load effect).
- The faucet URL is a hardcoded literal in `mintToken`. There is no env var or `import.meta.env` read, so pointing at another environment means editing source.
- `mintToken` is typed `Promise<void>` but returns `response.json()`; the caller discards it, so no part of the API response body is relied on. A non-2xx response throws with `statusText` only.
- **One shared status banner.** Concurrent mints on different cards overwrite each other's message, and nothing clears it on a timer.
- **The two token grids are duplicated markup**, not a shared component. A card change has to be made in both the native and the testnet grid.
- Copying a contract uses `navigator.clipboard`, which needs a secure context: it fails on plain-HTTP origins other than localhost and shows the error banner.

## Contracts with other modules

- Reads `tokensJson`, `nativeTokens` and `XLM_CONTRACT_TESTNET` from the token catalog ([token-catalog.md](token-catalog.md)).
- Depends on the Soroswap faucet API (`POST /api/faucet?address=&contract=`, no body, no auth). If that endpoint moves or changes its query parameters, the app breaks.
- Runtime dependencies are only `react` and `react-dom`: no wallet or Stellar SDK.

## Testing

No tests and no test runner. The only automated checks are `npm run lint` and the `tsc -b` step in `npm run build`.
