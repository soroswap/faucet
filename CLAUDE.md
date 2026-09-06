# soroswap/faucet

## Entry summary

Single-page React + Vite web app that lets a developer mint Stellar **testnet** tokens into a wallet address.
It exposes no API of its own. It is a thin client over one call: `POST https://api.soroswap.finance/api/faucet?address=&contract=` (`src/App.tsx:8`).
Networks: only the `testnet` entry of the catalog is read (`src/App.tsx:32`); `mainnet` is empty and `standalone` is unused (`src/assets/tokens.ts:3`, `:107`).
Assets funded: 13, in two separate sections. The "Testnet Tokens" grid renders the 12 non-XLM entries of `src/assets/tokens.ts:7` (XTAR, USDC, XRP, ARST, AQUA, EURC, BTC, BRL, UXIV, CYON, JAMN, VEOF); XLM is filtered out of that grid and rendered on its own from `src/assets/nativeTokens.ts:5`.
It consumes the Soroswap faucet API and its own vendored token list. No wallet SDK, no Stellar SDK, no backend, no env vars.

## Stack

React 19 + TypeScript 5.9 + Vite 7, ESLint 9 flat config (`package.json:12-29`, `eslint.config.js:8`). pnpm lockfile is committed. Runtime deps are `react` and `react-dom` only (`package.json:12-15`).

## Layout

| Path | What it is |
|---|---|
| `src/App.tsx` | The whole app: `mintToken` client plus the `App` component. |
| `src/main.tsx` | React root mount (`src/main.tsx:6`). |
| `src/assets/tokens.ts` | Vendored token catalog per network. |
| `src/assets/nativeTokens.ts` | XLM entry and `XLM_CONTRACT_TESTNET` (`src/assets/nativeTokens.ts:3`). |
| `src/types.ts` | `Token`, `NetworkTokens`. |
| `docs/modules/` | Living module docs, see the convention below. |

## How to run

From `package.json:6-11` (and `README.md:48-63`, `:88-91`):

```bash
npm install     # README.md:43
npm run dev     # vite, serves http://localhost:5173 (README.md:53)
npm run build   # tsc -b && vite build
npm run preview # serve the production build
npm run lint    # eslint .
```

No test script and no test runner exist.

## Gotchas

- Wallet address is validated only by a trim/non-empty check (`src/App.tsx:43`); anything else is forwarded to the API. **This looseness is load-bearing** — it is the only reason a smart-wallet `C...` address reaches the faucet. Do not tighten it into a `G...` validator. See [faucet-app.md](docs/modules/faucet-app.md).
- XLM is filtered out of the testnet grid (`src/App.tsx:34-36`) because `nativeTokens` renders it separately. Change the contract in one file only and it shows twice.
- The API URL is hardcoded (`src/App.tsx:8`). Pointing the app at another environment means editing source.
- `mintToken` is typed `Promise<void>` but returns `response.json()` (`src/App.tsx:7`, `:20`). The response body is never used.
- One shared status banner, so concurrent mints overwrite each other's message (`src/App.tsx:28`, `:53-55`).

## Cross-repo dependencies

- **Soroswap faucet API** (`api.soroswap.finance`), the service that actually funds accounts. Sole external dependency: `src/App.tsx:8`, documented at `README.md:81-84`. This repo breaks entirely if that endpoint moves.
- **Soroswap token contracts on testnet/standalone**: contract IDs are copied into `src/assets/tokens.ts` and `src/assets/nativeTokens.ts:3`. They must stay in sync with whatever the faucet API can mint. There is no import of a shared token-list package; `package.json:12-15` lists only React.
- **Consumers**: nothing in this repo references a downstream PaltaLabs/Soroswap repo, and no consumer could be verified from inside this repository. Whether the Soroswap frontend links to this faucet is _TBD, unverified_.

## Module Documentation Convention (MANDATORY)

Every module has a living doc at `docs/modules/<module>.md` (flat file, one per module). `docs/modules/README.md` is the index that routes a module's source path to its doc.

**Progressive disclosure: do NOT load all docs at once.** Before touching a module, open `docs/modules/README.md`, find the ONE doc matching the code you are changing, and read only that.

**The workflow rule:**
1. Before modifying a module, read its `docs/modules/<module>.md` first.
2. After modifying a module, update its doc in the same change. New behavior, new gotchas, dependency changes, all go in before the work is done. Bump "Last verified".
3. Doc claims must be verified against source and cite `file:line`. Never document something you have not confirmed exists.
4. Adding a new module? Create its `docs/modules/<module>.md` and add a row to `docs/modules/README.md` in the same change.

Docs follow a shared template: Purpose, Structure, Endpoints/Public surface, Key methods (`file:line`), Dependencies, Gotchas & invariants, Testing.
