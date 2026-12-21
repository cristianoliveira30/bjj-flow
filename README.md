# BJJ Flow

Brazilian Jiu-Jitsu as a state machine: positions are states, techniques are transitions.
Content lives in `src/content/` (YAML, data in Portuguese, texts in `{ pt, en }`) and is validated at build time.

```sh
pnpm install
pnpm dev     # local server
pnpm build   # static site in dist/ (fails on invalid content)
```
