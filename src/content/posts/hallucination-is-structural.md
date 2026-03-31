---
title: "Hallucination is structural"
date: "2026-03-30"
description: "A 2024 proof shows LLM hallucination is mathematically inevitable — and why external verification is the only real answer."
tags: ["ai", "verification", "llms"]
published: false
---

There's a paper from 2024 — "Hallucination is Inevitable" by Xu, Jain, and Kankanhalli — that formally proves LLM hallucination cannot be eliminated. Not "is hard to eliminate." Cannot be. It's a mathematical result, not an opinion.

The proof uses a diagonalization argument. You enumerate all possible LLM programs and their trained states, construct a ground truth function that differs from each model on at least one input, and show that every model in the enumeration must get infinitely many questions wrong. The ground truth function is computable — nothing exotic about it. It's just built to be different from any given learner.

This should change how we build things.

If hallucination is provably inevitable, then every tool that promises "better prompting" as the fix is selling you a mirage. Every elaborate CLAUDE.md file, every carefully structured spec document, every multi-role agent framework — these are all attempts to make the input so good that the output becomes reliable. But the paper says the output *cannot* become reliable through input alone. The constraint is structural, not a matter of effort.

The way out is external to the model. Not RAG and guardrails — those are the generic answers everyone gives, and they help at the margins. The real answer is verification systems that can check whether the output satisfies properties that matter, independent of how the output was generated. Formal verification. Property checking. Proof-carrying code.

Stop designing systems that assume hallucination will go to zero. Design systems that assume it won't.
