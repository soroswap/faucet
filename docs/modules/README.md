# Module Documentation Index

Living docs, one per module. **Read the relevant doc before modifying a module; update it in the same change.** See "Module Documentation Convention" in `../../CLAUDE.md` for the workflow.

| Doc | Module | One-liner |
|---|---|---|
| [faucet-app.md](faucet-app.md) | `src/` (`App.tsx`, `main.tsx`, styles) | React SPA: wallet input, token grid, and the POST call to the Soroswap faucet API. |
| [token-catalog.md](token-catalog.md) | `src/assets/`, `src/types.ts` | Hardcoded token catalog (testnet + standalone) and the `Token` / `NetworkTokens` types. |

Together these two docs cover all of `src/`. Everything outside it — `index.html`, `vite.config.ts`, `eslint.config.js`, `tsconfig*.json`, `public/` — has no module doc on purpose: it is unmodified Vite scaffolding. Build, tooling and run facts live in the **Stack** and **How to run** sections of `../../CLAUDE.md`.
