# soroswap/faucet

One-page React app at faucet.soroswap.finance that mints Stellar testnet tokens. It only calls the
Soroswap API's `POST /api/faucet`, which does the minting; the URL is hardcoded in `src/App.tsx`.
Merging to `main` deploys it.

- Commands: `pnpm install`, `pnpm dev`, `pnpm lint`, `pnpm build` (also the typecheck). There are no tests.
  The README says npm, but the committed lockfile is pnpm's.
- Do not add a `G...` check to the wallet address. Accepting any non-empty string is deliberate: it is
  what lets smart wallets (`C...` addresses) use the faucet.
- `src/assets/tokens.ts` is a hand copy of `public/tokens.json` in `soroswap/core`. After a testnet
  redeploy there, copy it again or the faucet keeps offering stale tokens. The testnet XLM address is
  repeated in `src/assets/nativeTokens.ts`; change both together.

## Module docs

`docs/modules/README.md` routes each source path to one doc. Read only the doc of the module you change.
They hold what the code can't tell you: quirks, invariants, contracts with other modules. When your
change alters one of those, rewrite that line in the same change. No file maps, changelogs or dates,
150 lines max per doc, and never business or private information (partner terms, prices, people, deals).
