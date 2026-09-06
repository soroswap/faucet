# Faucet App Module

> **Living document.** Read this before modifying the module. Update it in the same change whenever the module's behavior, endpoints, files, or dependencies change.

**Source:** `src/` (`App.tsx`, `main.tsx`, `App.css`, `index.css`) · **Last verified:** 2026-09-06

## Purpose

The entire user-facing surface of the faucet. It renders a wallet-address field plus a grid of token cards, and fires one POST per mint at the Soroswap faucet API. It owns no minting logic of its own: the API does the funding, this module is a thin client. If the API contract changes, this is the only place to fix.

## Structure

| File | Purpose |
|---|---|
| `src/main.tsx` | React 19 root mount into `#root`, wrapped in `StrictMode` (`src/main.tsx:6`). |
| `src/App.tsx` | The whole app: `mintToken` API client plus the `App` component and all its state. |
| `src/App.css` | Layout and token-card styles. |
| `src/index.css` | Global resets and base typography. |

## Public surface

This module exports only the app itself. The single outbound call is:

| Method | URL | Caller | Notes |
|---|---|---|---|
| POST | `https://api.soroswap.finance/api/faucet?address={walletAddress}&contract={contract}` | `mintToken` (`src/App.tsx:8`) | `Content-Type: application/json`, no body, no auth header (`src/App.tsx:9-14`). Also documented in `README.md:83`. |

The URL is a hardcoded literal. There is no env var, no `.env` file, and no `import.meta.env` read anywhere in `src/`.

## Key methods

- **`mintToken(walletAddress, contract)`** (`src/App.tsx:7`) - builds the faucet URL, POSTs it, and throws `Failed to mint token: {statusText}` on a non-2xx response (`src/App.tsx:16-18`). Declared `Promise<void>` but actually returns `response.json()` (`src/App.tsx:20`); the parsed body is discarded by the caller, so the API response shape is currently unused.
- **`handleMint(token)`** (`src/App.tsx:42`) - guards on a non-empty trimmed address (`src/App.tsx:43-46`), then sets `mintingToken` to the token's contract so only that one card shows "Minting..." and is disabled (`src/App.tsx:128-131`). Success and failure both land in the single `message` banner (`src/App.tsx:53-56`).
- **`handleCopyAddress(contract)`** (`src/App.tsx:62`) - `navigator.clipboard.writeText`, with a 2000 ms reset of the "Copied!" state (`src/App.tsx:66`). Clipboard access needs a secure context, so it fails on plain HTTP origins other than localhost.
- **`truncateAddress(address)`** (`src/App.tsx:73`) - display only, `6...6` characters (`src/App.tsx:75`). The full contract is kept in the button `title` (`src/App.tsx:120`, `src/App.tsx:156`).
- **Token load effect** (`src/App.tsx:31-40`) - picks the `testnet` entry out of `tokensJson` (`src/App.tsx:32`) and filters out the XLM contract (`src/App.tsx:34-36`). Runs once, synchronously; `loading` is only ever true for the first render.

## Dependencies

- `src/assets/tokens.ts` and `src/assets/nativeTokens.ts` for the catalog, `src/types.ts` for `Token` / `NetworkTokens` (`src/App.tsx:3-5`). See [token-catalog.md](token-catalog.md).
- Runtime deps are only `react` and `react-dom` (`package.json:12-15`). No wallet SDK, no Stellar SDK, no HTTP client library.
- External service: the Soroswap faucet API (see Public surface). Token icons are hotlinked from third-party CDNs listed in the catalog.

## Gotchas & invariants

- **The loose address validation is load-bearing, not sloppiness.** The only check is a non-empty trim (`src/App.tsx:43`); there is no format validation anywhere in `src/`. The newest commit, `b83cd50` — *"added XLM faucet for wallets and smart wallets"* — added `nativeTokens.ts`, the `src/types.ts` split and the Native Token section, and **no address handling at all**. So the only thing that lets a Stellar smart-wallet contract address (`C...`) reach the API is the *absence* of a `G...` check. Tightening this into a `G...`-only validator is the obvious-looking fix and it would break the case that commit exists for. The placeholder still reads `G...` (`src/App.tsx:92`), which under-describes what is accepted.
  _Not verifiable from this repo: whether the faucet API actually funds a `C...` address. The evidence here is the commit intent plus the absence of a check._
- A malformed string is therefore sent to the API as-is, and the only feedback is the failure banner.
- **XLM is rendered twice by design, once by accident.** The effect strips the XLM contract from the testnet list (`src/App.tsx:34-36`) precisely because `nativeTokens` already renders it in the "Native Token" section (`src/App.tsx:108`). If you change `XLM_CONTRACT_TESTNET` in one place and not the other, XLM shows up twice.
- **Native XLM goes to the same faucet endpoint** as every other token (`src/App.tsx:127` reuses `handleMint`). Whether the API actually funds the native asset is not determined by this repo.
- **Only one message banner exists.** Concurrent mints overwrite each other's result text (`src/App.tsx:28`, `src/App.tsx:53-55`), and nothing clears it on a timer.
- **The two token grids are duplicated markup** (`src/App.tsx:108-134` and `src/App.tsx:144-170`), not a shared component. Any card change has to be made twice.
- Only the `testnet` network is ever read. `mainnet` and `standalone` entries in the catalog are dead as far as this module is concerned.

## Testing

No tests exist. `package.json:6-11` defines only `dev`, `build`, `lint`, `preview`, with no test runner in `devDependencies` (`package.json:16-29`). The only automated checks are `npm run lint` (`package.json:9`) and the `tsc -b` step inside `npm run build` (`package.json:8`).
