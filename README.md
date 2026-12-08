# One Sentence That Fixes Coding Agents

[![competition](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/jehan771/one-sentence-fixes-coding-agents/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/jehan771/one-sentence-fixes-coding-agents/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

A tiny program that writes one system-prompt line (131 characters) for AI
coding agents, targeting the hallucinated-API failure mode — and closing the
verification loop in the same breath:

> Grep the installed library for every symbol you call, then run the test that exercises it and quote the output before you say done.

Paste it into a system prompt or `CLAUDE.md` unchanged. It names two
checkable actions (grep the installed library; run the exercising test and
quote its output), gives a hard stop before "done", and fits in one line an
agent reads once and acts on the next turn.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## About

- Website: https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b
- Topics: makefun
