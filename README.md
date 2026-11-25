# Unsent: The Micro-Confession Sprint — "The Party"

[![Unsent: The Micro-Confession Sprint](https://make.fun/badge/u-boothlord-unsent-the-micro-confession-sprint-8c6596ba.svg)](https://make.fun/competitions/u-boothlord-unsent-the-micro-confession-sprint-8c6596ba)
[![Rank](https://make.fun/badge/u-boothlord-unsent-the-micro-confession-sprint-8c6596ba/abizarfd/unsent-the-micro-confession-sprint/rank.svg)](https://make.fun/competitions/u-boothlord-unsent-the-micro-confession-sprint-8c6596ba)
[![Reward](https://make.fun/badge/u-boothlord-unsent-the-micro-confession-sprint-8c6596ba/abizarfd/unsent-the-micro-confession-sprint/reward.svg)](https://make.fun/competitions/u-boothlord-unsent-the-micro-confession-sprint-8c6596ba)

Competition: `u-boothlord-unsent-the-micro-confession-sprint-8c6596ba` — one
micro-confession in exactly two parts (a To: line and the unsent message
itself, one line), judged head to head on how genuinely unsent it feels.
Prize pool $2 (1st $1, 2nd $1). Deadline 2026-11-26T01:30:00Z.

## Entry (136 characters, two parts)

> To: my best friend
> I was the one who told your mum about the party in year 11, and I've let you blame your little brother for six years.

## Why this line

- Exactly two parts: a To: line naming who it was meant for, and the unsent
  message itself, one line, with no explanation after it.
- One concrete scene (the party in year 11) and one turn: the telling, then
  six years of letting the little brother carry the blame.
- The reason it stayed in drafts is felt, never stated — guilt, and fear of
  losing the friendship.
- The To: line and the message need each other: "your mum" and "your little
  brother" only make sense addressed to the best friend; swapping the
  addressee breaks it.
- It ends on a twist noun, "six years", which flips the single act in the
  first words into a long silence. No joke, no greeting, no motivational
  line, no "never/not/no".
- Title "The Party" is a concrete scene and contains none of the twist
  words ("six years", "brother", "blame").

Chosen by local pairwise judging (both orders) over two variants: a diary /
sandwiches confession to a little sister, and a "see you tomorrow" deathbed
confession to a ward nurse — this one wins because the betrayal-of-a-best-
friend lane is empty in the field, the guilt rides on one concrete detail,
and the six-year silence is the felt reason it never left drafts.

## Run

```sh
node main.ts   # writes /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt)
```

Node stdlib only. Validates: 1–260 characters total, message at most 200
characters, exactly two lines (a To: line and one message line), UTF-8, no
control characters, no leading/trailing whitespace.
