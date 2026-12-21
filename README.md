# Air Glass · 空气玻璃

[![npm](https://img.shields.io/npm/v/dsh-air-glass-theme)](https://www.npmjs.com/package/dsh-air-glass-theme)

An Apple-inspired air-and-glass theme for the **DeepSeek Harness (DSH) web UI**.
It skins the shell — pale air field, frosted glass chrome, near-opaque white
content plinths, ink primary actions and one jade accent — without touching
sessions, settings or agent behaviour.

Not affiliated with Apple. Only the design language is borrowed; all artwork in
this repository is original.

![Air Glass on the DSH home screen: light + apricot on the left, dark + mist blue on the right](docs/preview.png)

Screenshots are real UI captures from an isolated demo instance (no user sessions or workspaces).

---

## Install

Requires DSH `>=0.2.2-rc.5 <0.4.0`. Tested on DSH 0.2.2-rc.5 and 0.3.0-rc.4.

1. **Local / linked bundle**

   ```
   Plugins → 添加插件 / Add plugin → local directory → this repository
   ```

   (The repository root is itself the DSH bundle: `dsh.bundle.patch` points at
   `./cordis.patch.yml`, and `client.js` is the browser module.)

2. **From npm**

   ```
   dsh-air-glass-theme@0.1.5
   ```

   Use it as the install target of a format-1 plugin index entry, or paste it in
   the plugin manager's install field when that accepts npm specs.

3. **Through a plugin index (git source)**

   Add this repository to a format-1 plugin index, or install the bundle with a
   git spec pinned to a commit:

   ```
   git+https://github.com/A1311981684/dsh-air-glass-theme.git#<commit>
   ```

After installing, refresh the DSH page once.

## Settings

`Settings → General → Air Glass`:

| Option | Values | What it does |
| --- | --- | --- |
| Theme switch | On / Off | Off restores stock DSH; the stylesheet stays loaded but matches nothing |
| Style | Air / Frost / Solid | Material: Air = gradient air field + 34px glass + glow; Frost = 16px thin glass, cool paper, lighter shadows; Solid = no gradient, no blur, near-solid surfaces. Each style has a light and a dark form |
| Light / dark | Light / Dark | Explicit choice; writes DSH's Appearance, and follows changes made there |
| Tint | Original / Pine / Mist Blue / Apricot / Lilac / Graphite | Hue family layered on any style. Original keeps each style's own paper and air hues; the others recolour paper (main plinth + air base), air gradients, glass, glow, selection, links and live accents. Semantic success/error/diff colours stay conventional |
| Strength | Subtle / Normal / Vivid | Material thickness: thin glass ↔ neutral ↔ thick glass with stronger shadows |
| Motion | On / Off | Off removes transitions, hover lifts and animations; layout unchanged |

Style, light/dark, tint and strength are independent: `Dark + Frost + Mist Blue`,
`Light + Solid + Pine` and so on all work. Tints also recolour the main plinth in
light mode, so the big paper area turns cool / warm / lilac instead of staying
pure white.

The old preset model maps onto this as: `空气 / 霜白 / 素白` → `Air / Frost / Solid`
with Original; `墨夜` → `Dark + Air + Original`; `深雾` → `Dark + Air + Mist Blue`;
`暮林` → `Dark + Air + Pine`. Stored settings migrate automatically: a tint you
picked explicitly is kept, and a dark preset left on the default tint becomes
its own hue (mist → Mist Blue, grove → Pine).

The sidebar's bottom fade is scroll-aware: it stays while more content is below,
weakens over the last ~96px, and disappears at the bottom (or when the list does
not overflow).

Styles, tints and strength also reach dialogs, menus, confirmations and floating
windows. The light/dark choice is saved in DSH's Appearance setting; style, tint,
strength and motion are saved in this browser.

Do not run this alongside another full-shell theme.

## How it is built

- `src/theme.css` — the only stylesheet source: design tokens (light/dark),
  shell layout, glass materials, styles, tints, motion. DSH 0.3.0's new
  Appearance-card tokens (selected outline/wash) and settings grouping are
  covered alongside the 0.2.x tokens.
- `tools/build.mjs` — inlines the stylesheet into `client.js` and raises every
  selector one specificity step with an `html[data-dsh-air-glass]` prefix (DSH
  mounts its theme/component sheets after client plugins, so equal-specificity
  rules would otherwise lose).
- `client.js` — injects the stylesheet, keeps `data-ag-*` attributes on
  `<html>`, stores settings in `localStorage`, and registers the settings row.

Changing the theme:

```bash
node tools/build.mjs
node --check client.js
```

### Releasing (bundle cache)

DSH serves the merged client bundle with `cache-control: immutable`; the URL's
`rev` only changes when the plugin version changes or the bundle is
re-installed. Bump `version` in `package.json` and re-install the bundle for
every client-side change, otherwise browsers keep the old module after a
refresh. Development can use a hard reload (`Ctrl+Shift+R`).

See [DESIGN.md](DESIGN.md) for the design system, token table and coverage.

## License

MIT — see [LICENSE](LICENSE).
