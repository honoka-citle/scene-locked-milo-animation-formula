# Scene-Locked: The Milo Animation Formula

[![Contest](https://img.shields.io/badge/make.fun-contest-blue)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![Entry](https://img.shields.io/badge/entry-program%2Fv1-green)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Entry for the make.fun bounty "Scene-Locked: The Milo Animation Formula" — a small TypeScript program that writes the scene-locked animation formula to `entry.txt`.

Contest page: https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`MAKEFUN_OUTPUT_DIR` selects where `entry.txt` is written; it defaults to `/output` when unset. The output is deterministic — the same bytes on every run.
