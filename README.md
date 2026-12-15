# Air Glass · 空气玻璃

[![npm](https://img.shields.io/npm/v/dsh-air-glass-theme)](https://www.npmjs.com/package/dsh-air-glass-theme)

An Apple-inspired air-and-glass theme for the **DeepSeek Harness (DSH) web UI**.
It skins the shell — pale air field, frosted glass chrome, near-opaque white
content plinths, ink primary actions and one jade accent — without touching
sessions, settings or agent behaviour.

Not affiliated with Apple. Only the design language is borrowed; all artwork in
this repository is original.

![Air Glass on the DSH home screen: air preset on the left, frost preset on the right](docs/preview.png)

Screenshots are real UI captures from an isolated demo instance (no user sessions or workspaces).

---

## Install

Requires DSH `>=0.2.2-rc.5 <0.3.0`.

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
| Light presets | Air / Frost / Plain | The three bright sets. Picking one switches DSH to the light appearance |
| Dark presets | Ink Night / Deep Mist / Dusk Grove | The three dark sets: neutral obsidian, cool blue-grey, green-black. Picking one switches DSH to the dark appearance |
| Tint | Jade / Mist Blue / Apricot / Lilac / Graphite | Hue family layered over any preset: recolours the paper (main plinth + air base), air gradients, glass, glow, selection, links and live accents; semantic success/error/diff colours stay conventional |
| Strength | Subtle / Normal / Vivid | Material temperature and thickness: silver thin glass ↔ neutral ↔ icy thick glass, stronger shadows |
| Motion | On / Off | Off removes transitions, hover lifts and animations; layout unchanged |

Tint is independent of the light/dark preset: pick 墨夜 (or any preset) with 雾蓝, 暖杏 or 藕紫 and the whole atmosphere follows — in light mode the main plinth turns cool / warm / lilac instead of staying pure white. The default Jade keeps each preset's own paper and air hues.

The sidebar's bottom fade is scroll-aware: it stays while more content is below,
weakens over the last ~96px, and disappears at the bottom (or when the list does
not overflow).

Presets and strength also reach dialogs, menus, confirmations and floating
windows. Picking a preset switches DSH's **Appearance** to that set's light or
dark; changing Appearance elsewhere re-selects the last preset you used in that
set, so the two sides never disagree. Material choices are saved in this
browser.

Do not run this alongside another full-shell theme.

## How it is built

- `src/theme.css` — the only stylesheet source: design tokens (light/dark),
  shell layout, glass materials, presets, motion.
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
