# Air Glass · 空气玻璃

[![npm](https://img.shields.io/npm/v/dsh-air-glass-theme)](https://www.npmjs.com/package/dsh-air-glass-theme)

An Apple-inspired air-and-glass theme for the **DeepSeek Harness (DSH) web UI**.
It skins the shell — pale air field, frosted glass chrome, near-opaque white
content plinths, ink primary actions and one jade accent — without touching
sessions, settings or agent behaviour.

Not affiliated with Apple. Only the design language is borrowed; all artwork in
this repository is original.

![Air Glass on the DSH home screen: Frost · Light · Original on the left, Air · Dark · Mist Blue on the right](docs/preview.png)

Screenshots are real UI captures from an isolated demo instance (no user sessions or workspaces).

## Theme previews

All 36 combinations of **style × light/dark × tint**, captured on a clean demo
profile (DSH 0.3.0-rc.4, Air Glass 0.7.0, 1440×900). The first preview is
**霜白 · 明亮 · 原色 (Frost · Light · Original)**. Within each style the rows go
Original → Pine → Mist Blue → Apricot → Lilac → Graphite, light on the left and
dark on the right. Full-size files live in
[`docs/screens/previews/`](docs/screens/previews/).

### Frost · 霜白
*16px thin glass on cool paper. 冷白纸上的 16px 薄玻璃.*

| Light · 明亮 | Dark · 暗黑 |
| --- | --- |
| ![霜白 · 明亮 · 原色](docs/screens/previews/frost-light-original.png)<br>**霜白 · 明亮 · 原色** | ![霜白 · 暗黑 · 原色](docs/screens/previews/frost-dark-original.png)<br>**霜白 · 暗黑 · 原色** |
| ![霜白 · 明亮 · 松绿](docs/screens/previews/frost-light-pine.png)<br>**霜白 · 明亮 · 松绿** | ![霜白 · 暗黑 · 松绿](docs/screens/previews/frost-dark-pine.png)<br>**霜白 · 暗黑 · 松绿** |
| ![霜白 · 明亮 · 雾蓝](docs/screens/previews/frost-light-blue.png)<br>**霜白 · 明亮 · 雾蓝** | ![霜白 · 暗黑 · 雾蓝](docs/screens/previews/frost-dark-blue.png)<br>**霜白 · 暗黑 · 雾蓝** |
| ![霜白 · 明亮 · 暖杏](docs/screens/previews/frost-light-apricot.png)<br>**霜白 · 明亮 · 暖杏** | ![霜白 · 暗黑 · 暖杏](docs/screens/previews/frost-dark-apricot.png)<br>**霜白 · 暗黑 · 暖杏** |
| ![霜白 · 明亮 · 藕紫](docs/screens/previews/frost-light-lilac.png)<br>**霜白 · 明亮 · 藕紫** | ![霜白 · 暗黑 · 藕紫](docs/screens/previews/frost-dark-lilac.png)<br>**霜白 · 暗黑 · 藕紫** |
| ![霜白 · 明亮 · 石墨](docs/screens/previews/frost-light-graphite.png)<br>**霜白 · 明亮 · 石墨** | ![霜白 · 暗黑 · 石墨](docs/screens/previews/frost-dark-graphite.png)<br>**霜白 · 暗黑 · 石墨** |

### Air · 空气
*Gradient air field, 34px glass and a soft glow. 渐变空气场、34px 玻璃与柔和光晕.*

| Light · 明亮 | Dark · 暗黑 |
| --- | --- |
| ![空气 · 明亮 · 原色](docs/screens/previews/air-light-original.png)<br>**空气 · 明亮 · 原色** | ![空气 · 暗黑 · 原色](docs/screens/previews/air-dark-original.png)<br>**空气 · 暗黑 · 原色** |
| ![空气 · 明亮 · 松绿](docs/screens/previews/air-light-pine.png)<br>**空气 · 明亮 · 松绿** | ![空气 · 暗黑 · 松绿](docs/screens/previews/air-dark-pine.png)<br>**空气 · 暗黑 · 松绿** |
| ![空气 · 明亮 · 雾蓝](docs/screens/previews/air-light-blue.png)<br>**空气 · 明亮 · 雾蓝** | ![空气 · 暗黑 · 雾蓝](docs/screens/previews/air-dark-blue.png)<br>**空气 · 暗黑 · 雾蓝** |
| ![空气 · 明亮 · 暖杏](docs/screens/previews/air-light-apricot.png)<br>**空气 · 明亮 · 暖杏** | ![空气 · 暗黑 · 暖杏](docs/screens/previews/air-dark-apricot.png)<br>**空气 · 暗黑 · 暖杏** |
| ![空气 · 明亮 · 藕紫](docs/screens/previews/air-light-lilac.png)<br>**空气 · 明亮 · 藕紫** | ![空气 · 暗黑 · 藕紫](docs/screens/previews/air-dark-lilac.png)<br>**空气 · 暗黑 · 藕紫** |
| ![空气 · 明亮 · 石墨](docs/screens/previews/air-light-graphite.png)<br>**空气 · 明亮 · 石墨** | ![空气 · 暗黑 · 石墨](docs/screens/previews/air-dark-graphite.png)<br>**空气 · 暗黑 · 石墨** |

### Solid · 纯色
*No gradient, no blur — near-solid surfaces. 无渐变、无模糊的近实体表面.*

| Light · 明亮 | Dark · 暗黑 |
| --- | --- |
| ![纯色 · 明亮 · 原色](docs/screens/previews/solid-light-original.png)<br>**纯色 · 明亮 · 原色** | ![纯色 · 暗黑 · 原色](docs/screens/previews/solid-dark-original.png)<br>**纯色 · 暗黑 · 原色** |
| ![纯色 · 明亮 · 松绿](docs/screens/previews/solid-light-pine.png)<br>**纯色 · 明亮 · 松绿** | ![纯色 · 暗黑 · 松绿](docs/screens/previews/solid-dark-pine.png)<br>**纯色 · 暗黑 · 松绿** |
| ![纯色 · 明亮 · 雾蓝](docs/screens/previews/solid-light-blue.png)<br>**纯色 · 明亮 · 雾蓝** | ![纯色 · 暗黑 · 雾蓝](docs/screens/previews/solid-dark-blue.png)<br>**纯色 · 暗黑 · 雾蓝** |
| ![纯色 · 明亮 · 暖杏](docs/screens/previews/solid-light-apricot.png)<br>**纯色 · 明亮 · 暖杏** | ![纯色 · 暗黑 · 暖杏](docs/screens/previews/solid-dark-apricot.png)<br>**纯色 · 暗黑 · 暖杏** |
| ![纯色 · 明亮 · 藕紫](docs/screens/previews/solid-light-lilac.png)<br>**纯色 · 明亮 · 藕紫** | ![纯色 · 暗黑 · 藕紫](docs/screens/previews/solid-dark-lilac.png)<br>**纯色 · 暗黑 · 藕紫** |
| ![纯色 · 明亮 · 石墨](docs/screens/previews/solid-light-graphite.png)<br>**纯色 · 明亮 · 石墨** | ![纯色 · 暗黑 · 石墨](docs/screens/previews/solid-dark-graphite.png)<br>**纯色 · 暗黑 · 石墨** |

---

## Install

Requires DSH `>=0.2.2-rc.5 <0.5.0`. Tested on DSH 0.2.2-rc.5, 0.3.0-rc.4 and 0.4.0-rc.1.

1. **Local / linked bundle**

   ```
   Plugins → 添加插件 / Add plugin → local directory → this repository
   ```

   (The repository root is itself the DSH bundle: `dsh.bundle.patch` points at
   `./cordis.patch.yml`, and `client.js` is the browser module.)

2. **From npm**

   ```
   dsh plugin --profile web add dsh-air-glass-theme
   ```

   Pin a version with `dsh-air-glass-theme@0.7.1`. The package can also be used
   as the install target of a format-1 plugin index entry.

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
  covered alongside the 0.2.x tokens; the 0.4.0 client keeps the same class
  names and tokens the theme targets.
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
