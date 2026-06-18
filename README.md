# 20k HTML App Suite

Monorepo-style structure for building multiple tiny HTML apps that share source code and enforce a strict per-app output budget.

## Structure

```text
src/
  shared/       # shared JS modules across apps
  apps/
    hello/      # app 1
    timer/      # app 2
build/
  build.mjs     # bundles JS and inlines JS/CSS into each HTML app
  size-budget.mjs
dist/           # generated apps (ignored in git)
```

## Commands

```bash
npm install
npm run build
npm run size
npm run check
```

`npm run check` builds all apps and fails if any app raw size in `dist/` exceeds 20KB.

## Add a New App

1. Create `src/apps/<app-name>/index.html`, `main.js`, `style.css`.
2. Use these placeholders in HTML:

```html
<style><!--INLINE_CSS--></style>
<script type="module"><!--INLINE_JS--></script>
```

3. Run `npm run check`.

## Notes

- Shared code lives in `src/shared` and gets tree-shaken by esbuild.
- Size gate defaults to 20KB raw output per app. Override with `MAX_APP_BYTES`.
