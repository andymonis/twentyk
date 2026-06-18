---
name: codify
description: Implements a frozen spec from /specs by generating complete working code following the project stack. Use when you have a locked spec (in /specs) and want to build one spec/component at a time into runnable code. Accepts spec ID (e.g. '02' for 02-requirements.md) or feature name and generates full JavaScript, HTML, CSS without frameworks.
---

# Codify

## Quick start

Ask codify to implement a spec by its ID or name:

- "Codify spec 02" (implements 02-requirements.md)
- "Codify the persistence adapter" (searches /specs for component)
- "Codify problem-and-goals" (implements 01-problem-and-goals.md)

Codify will:
1. Read the spec file from /specs.
2. Generate complete working code in plain JavaScript/HTML/CSS.
3. Place output at a path you specify (default: src/apps/<spec-name>/).
4. Report what was generated and the integration surface.

## Workflows

### Implement a requirements spec

1. Name the spec: e.g., "Codify spec 02" (requirements).
2. Codify reads 02-requirements.md and any related specs.
3. Codify generates functional, size-budgeted code.
4. Code is placed in src/apps/<app-name>/ with index.html, main.js, style.css.
5. Review: check that code adheres to acceptance criteria.
6. Build: run `npm run check` to validate size and functionality.

### Implement a design/architecture spec

1. Name the spec: e.g., "Codify the formula parser" (references 03-design-and-architecture.md).
2. Codify identifies the component in the spec.
3. Codify generates the component as a standalone module with clear interfaces.
4. Code is placed in src/shared/ or in the app directory as appropriate.
5. Integration: codify reports the import path and expected API.

### Implement a delivery plan

1. Name the spec: e.g., "Codify milestone M1" (references 04-delivery-plan.md).
2. Codify identifies the milestone exit criteria.
3. Codify generates code to satisfy M1 acceptance criteria only.
4. Codify reports which subsequent milestones remain.

## Advanced features

- Codify respects the 20 KB per-app size budget and will refactor or exclude optional features to fit.
- Codify uses the project's shared utilities (src/shared/) where applicable.
- Codify generates zero-dependency, offline-first code aligned with the project's non-negotiable guardrails.
- For large specs, codify may split output into multiple files with clear import boundaries.
- Codify reports assumptions and decisions made during code generation.

## Integration notes

- All generated code must pass `npm run check` before being considered complete.
- Generated code references specs using comments like `// Implements FR-2: Cell input types`.
- To generate follow-on components, supply the prior component path so codify can import correctly.
