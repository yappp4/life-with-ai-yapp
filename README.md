# Life With AI

[![make.fun bounty](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/yappp4/life-with-ai-yapp/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589/yappp4/life-with-ai-yapp/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-real-laughs-life-with-ai-248c5589)

A one-line entry for the make.fun bounty "One Line, Real Laughs: Life With AI Assistants". The program writes a single original funny line about daily life with AI assistants — the editing commands we repeat to a machine all day, set against the one grunt our family gets before coffee — to `entry.txt` in the output directory, inside the 140-character cap.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Node 22.18 or later runs `main.ts` as it is. The entrypoint resolves its own directory from `import.meta.url`, takes the output directory from `MAKEFUN_OUTPUT_DIR` (default `/output`), refuses a line outside 1–140 characters, and leaves `entry.txt` readable by every user.

## License

MIT — see `LICENSE`.
