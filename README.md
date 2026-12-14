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
| Theme set | Light / Dark | The two designed sets. Choosing one writes through DSH's own Appearance setting, so the rest of the app follows |
| Preset | Air / Frost / Plain | Material only: neutral air, cool frost paper, or flat neutral — each has its own light and dark form |
| Strength | Subtle / Normal / Vivid | Material temperature and thickness: silver thin glass ↔ neutral ↔ icy thick glass, stronger shadows |
| Motion | On / Off | Off removes transitions, hover lifts and animations; layout unchanged |

Presets and strength also reach dialogs, menus, confirmations and floating
windows. Light and dark are the two designed sets, chosen inside this row; they
stay in sync with DSH's **Appearance** setting, so changing it anywhere updates
the theme too. Material choices are saved in this browser.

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
