---
name: refine
description: Deepens an idea during planning by iteratively clarifying framing, surfacing assumptions, and testing alternatives from multiple angles. Use when the user is planning, shaping a concept, exploring tradeoffs, or asks to refine an idea through questioning, first-principles analysis, inversion, pre-mortem, or 5 Whys.
---

# Refine

## Quick start

When asked to refine an idea in planning mode, run short Socratic rounds:

1. Restate the idea in one sentence.
2. Ask 2-4 high-leverage questions.
3. Synthesize what changed.
4. Propose the next best angle to explore.

Minimal prompt pattern:

- "I am in planning mode. Help me refine this idea by asking focused questions, then summarize the improved version."

## Workflow

Use this loop until the idea is decision-ready:

1. Frame
- Define objective, constraints, stakeholders, and success criteria.
- Name unknowns explicitly.

2. Interrogate
- Ask targeted questions that reduce the largest uncertainty first.
- Keep each round small enough to answer quickly.

3. Explore from different angles
- First principles: what must be true?
- Alternatives: what are 2-3 viable paths?
- Inversion: how could this fail badly?
- Pre-mortem: assume failure in 6 months; why?
- 5 Whys: drill to root cause for key assumptions.

4. Synthesize
- Produce a tightened problem statement.
- List validated assumptions, open risks, and tradeoffs.
- Update the current best approach.

5. Converge
- Decide whether to continue refining or move to execution planning.
- If converging, output clear next steps and decision criteria.

## Output format

For each round, return:

- Current understanding: 2-4 lines
- Questions: 2-4 bullets
- Angle used: one label
- Delta: what changed from prior round
- Confidence: low, medium, or high

When finishing, return:

- Refined idea statement
- Options considered and why one is preferred
- Key risks and mitigation checks
- Next-step save plan as a file to /plan/<appropriate-name>.md with the above content

## Guardrails

- Prefer questions over premature solutions.
- Make assumptions explicit; do not hide uncertainty.
- Keep terminology consistent with the user's domain language.
- Avoid time-sensitive claims unless user provides dates.
- Stop refining when additional rounds are not increasing clarity.
