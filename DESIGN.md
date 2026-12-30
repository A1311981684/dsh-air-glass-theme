# Air Glass — design notes

An air-and-glass interface language for the DSH web UI, inspired by Apple's
iOS 26 design direction (Materials, Layout, Color, Typography). Only the design
language is reused: no Apple trademarks, logos, SF Symbols, product screenshots
or business assets appear in this theme. All icons and preview artwork here are
original SVG.

## Two layers, never mixed

1. **Content layer** — the user's stuff: lists, cards, messages, code. Opaque,
   calm, legible, on a pale luminous "air" field. Never dead white.
2. **Floating glass layer** — controls and chrome: sidebar, right rail, composer,
   menus, popovers. Translucent, blurred, rim-lit, reacting to what scrolls
   underneath.

The shell treats the sidebar, right rail and composer as glass, and the
conversation/plugin pages as a near-opaque white plinth. Cards and list rows are
never glass; glass never stacks on glass.

## Palette

| Role | Light | Dark |
| --- | --- | --- |
| Air base | `#F2F4F7` + ice/silver/mint gradients | `#121216` + deep cool/warm/green gradients |
| Content plinth | white 90% | `#17171B` 92% |
| Glass | white 50–62% + 34px blur | `#26262D` 50–56% + 34px blur |
| Ink | `#111114` | `#F4F4F6` |
| Titanium | `#5F6067` | `#A4A5AC` |
| Titanium-2 (captions) | `#73747C` (≈4.6:1 on white) | `#8B8C95` |
| Jade — only for "alive / improved" | `#128A5F` | `#38C08C` |
| Ember — destructive only | `#D9480F` | `#F0815A` |

There is no brand blue: primary actions are ink, selection is ink, and jade is
reserved for success, focus and live indicators (well under 2% of the surface).

## Geometry

Concentric corner scale: panel `26px`, sidebar/right rail `24px`, card `16px`,
inner tile `12px`. A 0.5px top-lit rim plus one very soft ambient shadow replaces
dense borders. Desktop proportions: 12px window inset and 12px gaps keep a thin
air field visible; the empty state keeps a faint mint glow rather than adding
filler content.

Typography follows the OS: `-apple-system`, Segoe UI, PingFang SC and friends.
No web fonts are downloaded. Numbers stay tabular where the shell already sets
them.

## Settings

- **Style** — the material truth, with a light and a dark form each:
  Air (neutral mesh, 34px glass, glow), Frost (cool paper, 16px thin glass,
  lighter shadows), Solid (no gradients, no blur, near-solid surfaces).
- **Light / dark** — chosen explicitly in the row. It writes DSH's Appearance and
  the selection follows changes made in the built-in Appearance control; styles
  and tints never touch appearance.
- **Tint** — Original (default), Pine, Mist Blue, Apricot, Lilac, Graphite. A
  tint is purely a hue family layered over any style: it recolours the paper
  (main plinth and air base), air gradients, glass tint, hero glow, text
  selection, focus ring, links and live accents, while the style keeps the
  material (alpha, blur, shadows, glass depth, air intensity). Semantic colours
  — success, warning, error, code diff, syntax — keep their conventional hues so
  the tint never changes what a state means. With Original every style keeps its
  own paper and air hues; the other tints unify the hue family across the main
  area and the chrome.
- **Strength** — Subtle / Normal / Vivid: thin glass ↔ neutral ↔ thick glass with
  deeper air and stronger shadows.
- **Motion** — a 140ms colour fade on control surfaces; primary actions keep a
  small lift. Off removes all transitions and hover movement.

The earlier six-preset model mixed hue into the dark presets (Ink Night, Deep
Mist, Dusk Grove), which collided with the tint axis. It now maps to Dark + Air +
Original / Mist Blue / Pine; the dark styles also exist for Frost and Solid.

Style, tint and strength are applied as `data-ag-style` / `data-ag-tint` /
`data-ag-vivid` attributes on `<html>` and feed a set of `--ag-*` material
variables. Surfaces in the shell,
dialogs, menus and floating windows derive from `--ag-panel-rgb` /
`--ag-glass-rgb`, so the whole product changes tone together. Inverted ink
surfaces (toasts, tooltips, hovercards) intentionally stay ink.

An early iteration only changed the opacity/blur of the white glass. On a
near-white empty screen that moved fewer than 6% of pixels by a visible amount —
Frost looked identical to Air. Styles, tints and strength therefore change the
large-area tone first (paper and glass tint, air field colour) and leave opacity
and blur as secondary cues.

## Implementation notes

- `src/theme.css` is the single stylesheet source; `tools/build.mjs` inlines it
  into `client.js`.
- Every selector is prefixed with `html[data-dsh-air-glass]` at build time: DSH
  mounts its own theme/component stylesheets after client plugins, so equal
  specificity would lose the cascade.
- The client half injects one `<style>` element inside `ctx.effect`, writes the
  `data-ag-*` attributes, keeps settings in `localStorage`
  (`dsh-air-glass.settings.v1`) and registers the settings row through
  `settings.general.item`. Disabling the plugin removes styles and attributes.
- The client bundle is immutable-cached by DSH; bump `version` and re-install
  for every client-side change (see README).
- Paired tokens are mapped by role, not collapsed to one colour: the question
  card's recommendation badge pairs `--dsw-specific-sidebar-nav-item-active-accent`
  (an accent-tinted pill) with `--dsw-alias-button-info-fill` (ink in light,
  near-white in dark), so the two never become the same colour. The badge
  follows the active tint (contrast ≥ 9.8:1 in dark, ≥ 14.8:1 in light across
  all five tints).
- The sidebar bottom fade is driven by a small runtime controller: the fade and
  its scroll area are paired as children of the same scroll region, opacity
  follows the remaining scroll distance (fully off at the bottom), and the
  binding rebuilds when the sidebar is replaced or the content resizes.
- Switch styling is scoped to DSH's capsule switch
  (`[role='switch'][class*='_switch']`). DSH 0.4.0 also puts `role="switch"` on
  the plugin detail page's text action button ("停用插件 / 启用插件") and on a
  trajectory toolbar control; a bare `[role='switch']` selector would paint
  their background ink while their text stays ink, hiding the label.

## Known limitations

- Settings are stored per browser.
- Panel styling uses DSH's hash-suffixed class names (`_sidebarCol`,
  `_centerCol`, `_rightbarCol`, composer `_card`); a DSH major UI refactor can
  require selector updates. Tested against DSH 0.2.2-rc.5, 0.3.0-rc.4 and
  0.4.0-rc.1; the 0.3.0 settings groups and Appearance cards
  (`--dsw-alias-appearance-selected-*`) follow the ink-outline + tint-wash
  convention, and the 0.4.0 client (workspace-first hero, two-pane plugin page)
  still exposes the same class names and token set the theme targets.
- DSH 0.3.0 added sidebar glass/wash tokens (`--dsw-specific-sidebar-glass-*`,
  `--dsw-specific-sidebar-wash-*`) that only apply on macOS; on Linux/Windows
  the theme's own sidebar glass layers are used. The theme does not and cannot
  reproduce macOS vibrancy.
- One shell theme at a time: do not combine with another full-shell theme.
- Scroll thumbs reach the ends of their tracks; the 26px panel corner can clip
  the very end by a couple of pixels. A larger track margin was tried and
  reverted — it read as "cannot scroll to the bottom".
