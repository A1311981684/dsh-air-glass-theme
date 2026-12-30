/* Air Glass — client half.
 *
 * Injects the theme stylesheet as a plugin-owned <style> element, keeps the
 * material settings (preset / strength / motion) on <html>, and registers the
 * "Air Glass" row in Settings → General. Settings live in this browser's
 * localStorage so no Host route is required; disabling the plugin removes the
 * stylesheet and every attribute it wrote.
 *
 * The stylesheet is generated from src/theme.css by tools/build.mjs.
 */
window.__ModuleLoader__.load({
  id: 'dsh-air-glass-theme',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'settings.air-glass'
    const STORAGE_KEY = 'dsh-air-glass.settings.v1'
    const STYLES = ['air', 'frost', 'solid']
    const TINTS = ['original', 'pine', 'blue', 'apricot', 'lilac', 'graphite']
    const VIVIDNESS = ['subtle', 'normal', 'vivid']
    // The old model stored one of six presets: air/frost/plain were styles,
    // ink/mist/grove were hue-carrying dark presets. A dark preset maps onto
    // Air + a tint; a tint the user picked explicitly is kept over that default.
    const LEGACY_PRESET = {
      air: { style: 'air', tint: 'original' },
      frost: { style: 'frost', tint: 'original' },
      plain: { style: 'solid', tint: 'original' },
      ink: { style: 'air', tint: 'original' },
      mist: { style: 'air', tint: 'blue' },
      grove: { style: 'air', tint: 'pine' },
    }
    const DEFAULT_SETTINGS = Object.freeze({
      enabled: true,
      style: 'air',
      tint: 'original',
      vividness: 'normal',
      motion: true,
    })
    const CSS = "html[data-dsh-air-glass] body {\n--dsw-alias-bg-base: #f2f4f7;\n  --dsw-alias-bg-layer-1: rgb(var(--ag-panel-rgb));\n  --dsw-alias-bg-layer-2: rgb(var(--ag-panel-rgb));\n  --dsw-alias-bg-layer-3: rgb(var(--ag-panel-rgb));\n  --dsw-alias-bg-overlay: color-mix(in srgb, rgb(var(--ag-panel-rgb)) 94%, #c9ccd2);\n  --dsw-alias-bg-module-platform: #f2f4f7;\n  --dsw-alias-bg-multi-select: #eef1f4;\n  --dsw-alias-bg-skeleton: rgba(17, 17, 20, 0.05);\n  --dsw-alias-bg-document-preview: #f2f4f7;\n  --dsw-alias-label-document-preview: #63636a;\n  --dsw-alias-bg-document-selection: rgb(var(--ag-accent-rgb) / 0.2);\n\n  \n  --dsw-alias-label-primary: #111114;\n  --dsw-alias-label-secondary: #5f6067;\n  --dsw-alias-label-tertiary: #73747c;\n  --dsw-alias-label-caption: #73747c;\n  --dsw-alias-label-dimmed: #d5d7dc;\n  --dsw-alias-label-primary-dimmed: #111114;\n  --dsw-alias-label-primary-bluish: #111114;\n  --dsw-alias-label-primary-foreground: #ffffff;\n  --dsw-alias-label-primary-inverted: #ffffff;\n  --dsw-alias-label-on-color: #ffffff;\n  --dsw-alias-label-shimmer: rgba(17, 17, 20, 0.22);\n  --dsw-alias-label-deep-diving: rgb(var(--ag-accent-2-rgb));\n  --dsw-alias-label-deep-diving-shimmer: rgb(var(--ag-accent-rgb) / 0.35);\n\n  \n  --dsw-alias-border-l1: rgba(17, 17, 20, 0.05);\n  --dsw-alias-border-l2: rgba(17, 17, 20, 0.09);\n  --dsw-alias-border-l2-darkmode-thin: rgba(17, 17, 20, 0.07);\n  --dsw-alias-border-l3: rgba(17, 17, 20, 0.12);\n  --dsw-alias-border-l4: rgba(17, 17, 20, 0.16);\n  --dsw-alias-border-selected: #111114;\n  --dsw-alias-border-inverted: rgba(255, 255, 255, 0.08);\n  --dsw-alias-border-inverted2: rgba(255, 255, 255, 0.04);\n\n  \n  --dsw-alias-brand-primary: #111114;\n  --dsw-alias-brand-text: #111114;\n  --dsw-alias-brand-primary-invert: #ffffff;\n  --dsw-alias-brand-primary-new-colorprimary-new-color: #111114;\n  --dsw-alias-button-contrast-fill: #111114;\n  --dsw-alias-button-elevated-fill: #ffffff;\n  --dsw-alias-button-floating-fill: rgba(255, 255, 255, 0.86);\n  --dsw-alias-button-floating-hover: #ffffff;\n  --dsw-alias-button-ghost-active-fill: #eceef1;\n  --dsw-alias-button-ghost-active-hover: #e4e7eb;\n  --dsw-alias-button-ghost-active-border: rgba(17, 17, 20, 0.22);\n  \n  --dsw-alias-appearance-selected-fill: rgb(var(--ag-accent-rgb) / 0.1);\n  --dsw-alias-appearance-selected-border: var(--dsw-alias-label-primary);\n  --dsw-alias-button-info-fill: #111114;\n  --dsw-alias-button-info-hover: #2a2a30;\n  --dsw-alias-button-primary-fill: #111114;\n  --dsw-alias-button-primary-hover: #2a2a30;\n  --dsw-alias-button-primary-dimmed: #e9ebef;\n  --dsw-alias-button-tool-bar-fill: rgba(17, 17, 20, 0.44);\n  --dsw-alias-button-tool-bar-fill-invisible: rgba(17, 17, 20, 0.3);\n  --dsw-alias-button-tool-bar-hover: rgba(17, 17, 20, 0.58);\n\n  \n  --dsw-alias-state-business-primary: rgb(var(--ag-accent-rgb));\n  --dsw-alias-state-business-tertiary: #e7f4ee;\n  --dsw-alias-state-success-primary: #128a5f;\n  --dsw-alias-state-success-secondary: #34b585;\n  --dsw-alias-state-success-tertiary: #e7f4ee;\n  --dsw-alias-state-done-primary: #0f7a57;\n  --dsw-alias-trajectory-accent: rgb(var(--ag-accent-rgb));\n  --dsw-alias-link: rgb(var(--ag-accent-2-rgb));\n\n  \n  --dsw-alias-state-error-primary: #d9480f;\n  --dsw-alias-state-error-secondary: #e8703f;\n  --dsw-alias-state-idle-primary: #c9cbd1;\n\n  \n  --dsw-alias-state-warn-primary: #c27a12;\n  --dsw-alias-state-warn-secondary: #d9a03c;\n  --dsw-alias-state-warn-tertiary: #fbf2e2;\n  --dsw-alias-state-warn-label: #8a5a0b;\n\n  \n  --dsw-alias-interactive-bg-hover: rgba(17, 17, 20, 0.045);\n  --dsw-alias-interactive-bg-active: rgba(17, 17, 20, 0.07);\n  --dsw-alias-interactive-bg-hover-accent: rgb(var(--ag-accent-rgb) / 0.1);\n  --dsw-alias-interactive-bg-hover-danger: rgba(217, 72, 15, 0.06);\n  --dsw-alias-interactive-bg-hover-solid: #f0f2f5;\n\n  \n  --dsw-alias-card-fill: rgba(255, 255, 255, 0.88);\n  --dsw-alias-card-fill-hover: #ffffff;\n  --dsw-alias-card-tile-fill: #f4f5f7;\n  --dsw-alias-markdown-citation: #eff1f4;\n  --dsw-alias-markdown-code-block: #f4f6f8;\n  --dsw-alias-markdown-code-block-banner: #edf0f3;\n  --dsw-alias-markdown-code-segment-selected: #ffffff;\n  --dsw-alias-markdown-code-segment-unselected: #eaedf1;\n  --dsw-alias-markdown-inline-code: #f0f2f5;\n  --dsw-alias-markdown-placeholder: #a2a4ac;\n  --dsw-alias-markdown-tag: #edf0f4;\n  --dsw-alias-menu-icon: #3c3c43;\n\n  \n  --dsw-alias-chart-messages: #111114;\n  --dsw-alias-chart-system: #8e9098;\n  --dsw-alias-chart-tools: rgb(var(--ag-accent-rgb));\n\n  \n  --dsw-shadow-lv1: 0 1px 2px rgba(17, 17, 20, 0.04), 0 2px 8px rgba(17, 17, 20, 0.03);\n  --dsw-shadow-lv1-blur: 0 4px 16px rgba(17, 17, 20, 0.03);\n  --dsw-shadow-lv2: 0 2px 6px rgba(17, 17, 20, 0.04), 0 10px 24px -12px rgba(17, 17, 20, 0.1);\n  --dsw-shadow-lv3: 0 0 0 0.5px rgba(17, 17, 20, 0.06), 0 18px 48px -24px rgba(17, 17, 20, 0.26);\n  --dsw-elevation-stroke-color: rgba(17, 17, 20, 0.07);\n  --dsw-mask-blur: none;\n  --dsw-menu-backdrop-filter: blur(var(--ag-blur)) saturate(170%);\n\n  \n  --dsw-radius-xs: 6px;\n  --dsw-radius-sm: 10px;\n  --dsw-radius-md: 12px;\n  --dsw-radius-lg: 16px;\n  --dsw-radius-xl: 20px;\n  --dsw-radius-panel: 26px;\n\n  \n  --dsw-focus-ring-color: rgb(var(--ag-accent-rgb));\n  --dsw-focus-ring-width: 2px;\n\n  \n  --dsw-menu-surface-fill: rgb(var(--ag-glass-rgb) / 0.72);\n  --dsw-alias-menu-group-header-fill: rgb(var(--ag-glass-rgb) / 0.94);\n  --dsw-specific-menu: rgb(var(--ag-glass-rgb) / 0.78);\n  --dsw-alias-tooltip-bg: #1b1b20;\n  --dsw-alias-tooltip-label: #f6f6f8;\n  --dsw-alias-tooltip-key-bg: #34343b;\n  --dsw-alias-toast-bg: #1b1b20;\n  --dsw-alias-toast-label: #f6f6f8;\n  --dsw-alias-toast-action: #7fd8b8;\n  --dsw-alias-hovercard-bg: #1b1b20;\n  --dsw-alias-hovercard-label-primary: #f6f6f8;\n  --dsw-alias-hovercard-label-secondary: #c9cbd1;\n  --dsw-alias-hovercard-label-tertiary: #9c9ca3;\n  --dsw-alias-hovercard-state-done: #7fd8b8;\n  --dsw-alias-hovercard-state-error: #f08a5f;\n\n  \n  --dsw-alias-json-tree-hover: rgba(17, 17, 20, 0.04);\n  --dsw-alias-json-tree-icon: #5f6067;\n  --dsw-alias-json-tree-keyword: #5a3e9e;\n  --dsw-alias-json-tree-number: #8a4b00;\n  --dsw-alias-json-tree-property: #111114;\n  --dsw-alias-json-tree-punctuation: #63636a;\n  --dsw-alias-json-tree-string: #0f7a57;\n\n  \n  --dsw-alias-code-diff-added: rgba(18, 138, 95, 0.1);\n  --dsw-alias-code-diff-deleted: rgba(217, 72, 15, 0.08);\n  --dsw-alias-file-diff-added-bg: #eaf5ef;\n  --dsw-alias-file-diff-added-gutter: #e0f0e7;\n  --dsw-alias-file-diff-added-marker: #128a5f;\n  --dsw-alias-file-diff-deleted-bg: #fdefe9;\n  --dsw-alias-file-diff-deleted-gutter: #fbe7de;\n  --dsw-alias-file-diff-deleted-marker: #c4410e;\n\n  \n  --dsw-specific-sidebar-fill: #f6f7f9;\n  --dsw-specific-sidebar-nav-item-active: rgba(17, 17, 20, 0.055);\n  --dsw-specific-sidebar-nav-item-active-accent: rgb(var(--ag-accent-rgb) / 0.14);\n  --dsw-specific-sidebar-right-flash: #111114;\n  --dsw-specific-input-major: rgba(255, 255, 255, 0.72);\n  --dsw-specific-login-input: #f4f5f7;\n  --dsw-specific-bubble: #f0f2f5;\n  --dsw-specific-bubble-highlight: #e4e7eb;\n  --dsw-specific-selector: #f1f3f6;\n  --dsw-specific-tip: #f1f3f6;\n  --dsw-specific-guide-hero: #e6e9ee;\n  --dsw-specific-file-upload-track: rgba(17, 17, 20, 0.07);\n\n  \n  --dsw-alias-illustration-background: #eff1f4;\n  --dsw-alias-illustration-backing: #d9dce1;\n  --dsw-alias-illustration-detail: #d9dce1;\n  --dsw-alias-illustration-surface: #eceff3;\n  --dsw-alias-illustration-inset: #eceff3;\n  --dsw-alias-illustration-shadow: #eceff3;\n\n  \n  --dsw-alias-scrollbar-bg-l1: #cdd0d6;\n  --dsw-alias-scrollbar-bg-l2: #c3c7ce;\n  --dsw-alias-scrollbar-hover-l1: #b0b4bc;\n  --dsw-alias-scrollbar-hover-l2: #a6aab3;\n  --dsw-alias-switch-thumb: #ffffff;\n\n  \n  --dsw-font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI Variable Text',\n    'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans CJK SC', 'Microsoft YaHei',\n    'Helvetica Neue', Arial, sans-serif;\n\n  \n  --ag-accent-rgb: 18 138 95;\n  --ag-accent-2-rgb: 15 122 87;\n  --ag-glow-rgb: 227 240 234;\n  --ag-rim: inset 0 0.5px 0 rgba(255, 255, 255, 0.85), inset 0 0 0 0.5px rgba(255, 255, 255, 0.5);\n  --ag-rim-strong: inset 0 0.5px 0 rgba(255, 255, 255, 0.95), inset 0 0 0 0.5px rgba(255, 255, 255, 0.6);\n  --ag-hairline: 0 0 0 0.5px rgba(17, 17, 20, 0.06);\n  --ag-shadow-panel: 0 18px 44px -26px rgba(17, 17, 20, 0.24), 0 2px 10px -6px rgba(17, 17, 20, 0.08);\n  --ag-shadow-glass: 0 26px 60px -30px rgba(17, 17, 20, 0.34), 0 4px 16px -10px rgba(17, 17, 20, 0.12);\n  \n  --ag-glass-a1: 0.56;\n  --ag-glass-a2: 0.62;\n  --ag-glass-a3: 0.76;\n  --ag-panel-a: 0.9;\n  --ag-sheet-a: 0.965;\n  --ag-a-shift: 0;\n  --ag-blur-base: 34px;\n  --ag-blur-scale: 1;\n  --ag-blur: calc(var(--ag-blur-base) * var(--ag-blur-scale));\n  --ag-glass-rgb: 255 255 255;\n  --ag-air-base: #eff2f5;\n  --ag-air-rgb1: 206 224 241;\n  --ag-air-rgb2: 236 229 219;\n  --ag-air-rgb3: 205 228 216;\n  --ag-air-a1: 0.78;\n  --ag-air-a2: 0.62;\n  --ag-air-a3: 0.68;\n  --ag-air-scale: 1;\n  --ag-sidebar-fill: rgb(var(--ag-glass-rgb) / calc(var(--ag-glass-a1) + var(--ag-a-shift)));\n  --ag-sidebar-edge: rgba(255, 255, 255, 0.62);\n  --ag-panel-rgb: 255 255 255;\n  --ag-panel-fill: rgb(var(--ag-panel-rgb) / var(--ag-panel-a));\n  --ag-panel-inset: 26px;\n  --ag-glass-fill: rgb(var(--ag-glass-rgb) / calc(var(--ag-glass-a2) + var(--ag-a-shift)));\n  --ag-glass-fill-strong: rgb(var(--ag-glass-rgb) / var(--ag-glass-a3));\n  --ag-sheet-fill: rgb(var(--ag-panel-rgb) / var(--ag-sheet-a));\n  --ag-hover: rgba(17, 17, 20, 0.05);\n  --ag-ink: #111114;\n\n  background-color: var(--dsw-alias-bg-base);\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme] {\n--dsw-alias-bg-base: #121216;\n  --dsw-alias-bg-layer-1: rgb(var(--ag-panel-rgb));\n  --dsw-alias-bg-layer-2: color-mix(in srgb, rgb(var(--ag-panel-rgb)) 96%, #ffffff);\n  --dsw-alias-bg-layer-3: color-mix(in srgb, rgb(var(--ag-panel-rgb)) 95%, #ffffff);\n  --dsw-alias-bg-overlay: color-mix(in srgb, rgb(var(--ag-panel-rgb)) 96%, #ffffff);\n  --dsw-alias-bg-module-platform: #17171b;\n  --dsw-alias-bg-multi-select: #26262d;\n  --dsw-alias-bg-skeleton: rgba(255, 255, 255, 0.07);\n  --dsw-alias-bg-document-preview: #141418;\n  --dsw-alias-label-document-preview: #b9bbc2;\n  --dsw-alias-bg-document-selection: rgb(var(--ag-accent-rgb) / 0.24);\n\n  --dsw-alias-label-primary: #f4f4f6;\n  --dsw-alias-label-secondary: #a4a5ac;\n  --dsw-alias-label-tertiary: #8b8c95;\n  --dsw-alias-label-caption: #8b8c95;\n  --dsw-alias-label-dimmed: #3a3a41;\n  --dsw-alias-label-primary-dimmed: #f4f4f6;\n  --dsw-alias-label-primary-bluish: #f4f4f6;\n  --dsw-alias-label-primary-foreground: #121216;\n  --dsw-alias-label-primary-inverted: #121216;\n  --dsw-alias-label-on-color: #ffffff;\n  --dsw-alias-label-shimmer: rgba(255, 255, 255, 0.32);\n  --dsw-alias-label-deep-diving: rgb(var(--ag-accent-rgb));\n  --dsw-alias-label-deep-diving-shimmer: rgb(var(--ag-accent-rgb) / 0.35);\n\n  --dsw-alias-border-l1: rgba(255, 255, 255, 0.06);\n  --dsw-alias-border-l2: rgba(255, 255, 255, 0.1);\n  --dsw-alias-border-l2-darkmode-thin: rgba(255, 255, 255, 0.08);\n  --dsw-alias-border-l3: rgba(255, 255, 255, 0.14);\n  --dsw-alias-border-l4: rgba(255, 255, 255, 0.2);\n  --dsw-alias-border-selected: #f4f4f6;\n  --dsw-alias-border-inverted: rgba(0, 0, 0, 0.2);\n  --dsw-alias-border-inverted2: rgba(0, 0, 0, 0.12);\n\n  --dsw-alias-brand-primary: #f4f4f6;\n  --dsw-alias-brand-text: #f4f4f6;\n  --dsw-alias-brand-primary-invert: #121216;\n  --dsw-alias-brand-primary-new-colorprimary-new-color: #f4f4f6;\n  --dsw-alias-button-contrast-fill: #f4f4f6;\n  --dsw-alias-button-elevated-fill: #24242b;\n  --dsw-alias-button-floating-fill: rgba(38, 38, 45, 0.86);\n  --dsw-alias-button-floating-hover: #2c2c34;\n  --dsw-alias-button-ghost-active-fill: #2a2a31;\n  --dsw-alias-button-ghost-active-hover: #32323a;\n  --dsw-alias-button-ghost-active-border: rgba(255, 255, 255, 0.24);\n  \n  --dsw-alias-appearance-selected-fill: rgb(var(--ag-accent-rgb) / 0.16);\n  --dsw-alias-appearance-selected-border: var(--dsw-alias-label-primary);\n  --dsw-alias-button-info-fill: #f4f4f6;\n  --dsw-alias-button-info-hover: #d9d9df;\n  --dsw-alias-button-primary-fill: #f4f4f6;\n  --dsw-alias-button-primary-hover: #d9d9df;\n  --dsw-alias-button-primary-dimmed: #2a2a31;\n  --dsw-alias-button-tool-bar-fill: rgba(0, 0, 0, 0.42);\n  --dsw-alias-button-tool-bar-fill-invisible: rgba(0, 0, 0, 0.28);\n  --dsw-alias-button-tool-bar-hover: rgba(0, 0, 0, 0.56);\n\n  --dsw-alias-state-business-primary: rgb(var(--ag-accent-rgb));\n  --dsw-alias-state-business-tertiary: #12291f;\n  --dsw-alias-state-success-primary: #38c08c;\n  --dsw-alias-state-success-secondary: #52d3a2;\n  --dsw-alias-state-success-tertiary: #12291f;\n  --dsw-alias-state-done-primary: #4fd0a0;\n  --dsw-alias-trajectory-accent: rgb(var(--ag-accent-rgb));\n  --dsw-alias-link: rgb(var(--ag-accent-2-rgb));\n\n  --dsw-alias-state-error-primary: #f0815a;\n  --dsw-alias-state-error-secondary: #e8703f;\n  --dsw-alias-state-idle-primary: #4a4a52;\n\n  --dsw-alias-state-warn-primary: #e0a94a;\n  --dsw-alias-state-warn-secondary: #d9a03c;\n  --dsw-alias-state-warn-tertiary: #2b2313;\n  --dsw-alias-state-warn-label: #e0a94a;\n\n  --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.06);\n  --dsw-alias-interactive-bg-active: rgba(255, 255, 255, 0.09);\n  --dsw-alias-interactive-bg-hover-accent: rgb(var(--ag-accent-rgb) / 0.14);\n  --dsw-alias-interactive-bg-hover-danger: rgba(240, 129, 90, 0.12);\n  --dsw-alias-interactive-bg-hover-solid: #26262d;\n\n  --dsw-alias-card-fill: rgba(30, 30, 36, 0.9);\n  --dsw-alias-card-fill-hover: #26262d;\n  --dsw-alias-card-tile-fill: #24242b;\n  --dsw-alias-markdown-citation: #25252c;\n  --dsw-alias-markdown-code-block: #1e1e24;\n  --dsw-alias-markdown-code-block-banner: #25252c;\n  --dsw-alias-markdown-code-segment-selected: #30303a;\n  --dsw-alias-markdown-code-segment-unselected: #1e1e24;\n  --dsw-alias-markdown-inline-code: #26262d;\n  --dsw-alias-markdown-placeholder: #74757e;\n  --dsw-alias-markdown-tag: #25252c;\n  --dsw-alias-menu-icon: #d9d9df;\n\n  --dsw-alias-chart-messages: #f4f4f6;\n  --dsw-alias-chart-system: #7b7c84;\n  --dsw-alias-chart-tools: rgb(var(--ag-accent-rgb));\n\n  --dsw-shadow-lv1: 0 1px 2px rgba(0, 0, 0, 0.3), 0 2px 8px rgba(0, 0, 0, 0.2);\n  --dsw-shadow-lv1-blur: 0 4px 16px rgba(0, 0, 0, 0.24);\n  --dsw-shadow-lv2: 0 2px 6px rgba(0, 0, 0, 0.3), 0 10px 24px -12px rgba(0, 0, 0, 0.4);\n  --dsw-shadow-lv3: 0 0 0 0.5px rgba(255, 255, 255, 0.08), 0 18px 48px -20px rgba(0, 0, 0, 0.6);\n  --dsw-elevation-stroke-color: rgba(255, 255, 255, 0.1);\n  --dsw-menu-backdrop-filter: blur(var(--ag-blur)) saturate(150%);\n\n  --dsw-focus-ring-color: rgb(var(--ag-accent-rgb));\n\n  --dsw-menu-surface-fill: rgb(var(--ag-glass-rgb) / 0.66);\n  --dsw-alias-menu-group-header-fill: rgb(var(--ag-glass-rgb) / 0.94);\n  --dsw-specific-menu: rgb(var(--ag-glass-rgb) / 0.78);\n  --dsw-alias-tooltip-bg: #2c2c34;\n  --dsw-alias-tooltip-label: #f4f4f6;\n  --dsw-alias-tooltip-key-bg: #41414b;\n  --dsw-alias-toast-bg: #2c2c34;\n  --dsw-alias-toast-label: #f4f4f6;\n  --dsw-alias-toast-action: #7fd8b8;\n  --dsw-alias-hovercard-bg: #2c2c34;\n  --dsw-alias-hovercard-label-primary: #f4f4f6;\n  --dsw-alias-hovercard-label-secondary: #c9cbd1;\n  --dsw-alias-hovercard-label-tertiary: #9c9ca3;\n  --dsw-alias-hovercard-state-done: #7fd8b8;\n  --dsw-alias-hovercard-state-error: #f0815a;\n\n  --dsw-alias-json-tree-hover: rgba(255, 255, 255, 0.05);\n  --dsw-alias-json-tree-icon: #9c9ca3;\n  --dsw-alias-json-tree-keyword: #c7b3f5;\n  --dsw-alias-json-tree-number: #e8b87a;\n  --dsw-alias-json-tree-property: #f4f4f6;\n  --dsw-alias-json-tree-punctuation: #a4a5ac;\n  --dsw-alias-json-tree-string: #7fd8b8;\n\n  --dsw-alias-code-diff-added: rgba(56, 192, 140, 0.14);\n  --dsw-alias-code-diff-deleted: rgba(240, 129, 90, 0.12);\n  --dsw-alias-file-diff-added-bg: #16271f;\n  --dsw-alias-file-diff-added-gutter: #13221b;\n  --dsw-alias-file-diff-added-marker: #38c08c;\n  --dsw-alias-file-diff-deleted-bg: #2b1c16;\n  --dsw-alias-file-diff-deleted-gutter: #241712;\n  --dsw-alias-file-diff-deleted-marker: #f0815a;\n\n  --dsw-specific-sidebar-fill: color-mix(in srgb, rgb(var(--ag-glass-rgb)) 55%, var(--ag-air-base));\n  --dsw-specific-sidebar-nav-item-active: rgba(255, 255, 255, 0.07);\n  --dsw-specific-sidebar-nav-item-active-accent: rgb(var(--ag-accent-rgb) / 0.24);\n  --dsw-specific-sidebar-right-flash: #f4f4f6;\n  --dsw-specific-input-major: rgba(30, 30, 36, 0.72);\n  --dsw-specific-login-input: #202026;\n  --dsw-specific-bubble: #26262d;\n  --dsw-specific-bubble-highlight: #32323a;\n  --dsw-specific-selector: #202026;\n  --dsw-specific-tip: #202026;\n  --dsw-specific-guide-hero: #1e1e24;\n  --dsw-specific-file-upload-track: rgba(255, 255, 255, 0.1);\n\n  --dsw-alias-illustration-background: #1e1e24;\n  --dsw-alias-illustration-backing: #2c2c34;\n  --dsw-alias-illustration-detail: #3a3a43;\n  --dsw-alias-illustration-surface: #26262d;\n  --dsw-alias-illustration-inset: #26262d;\n  --dsw-alias-illustration-shadow: #26262d;\n\n  --dsw-alias-scrollbar-bg-l1: #3a3a43;\n  --dsw-alias-scrollbar-bg-l2: #43434d;\n  --dsw-alias-scrollbar-hover-l1: #4d4d58;\n  --dsw-alias-scrollbar-hover-l2: #585863;\n  --dsw-alias-switch-thumb: #6a6a76;\n\n  --ag-accent-rgb: 56 192 140;\n  --ag-accent-2-rgb: 79 208 160;\n  --ag-glow-rgb: 56 192 140;\n  --ag-rim: inset 0 0.5px 0 rgba(255, 255, 255, 0.12), inset 0 0 0 0.5px rgba(255, 255, 255, 0.06);\n  --ag-rim-strong: inset 0 0.5px 0 rgba(255, 255, 255, 0.2), inset 0 0 0 0.5px rgba(255, 255, 255, 0.08);\n  --ag-hairline: 0 0 0 0.5px rgba(255, 255, 255, 0.08);\n  --ag-shadow-panel: 0 22px 52px -26px rgba(0, 0, 0, 0.7), 0 2px 10px -6px rgba(0, 0, 0, 0.4);\n  --ag-shadow-glass: 0 30px 70px -32px rgba(0, 0, 0, 0.8), 0 4px 16px -10px rgba(0, 0, 0, 0.5);\n  --ag-glass-a1: 0.5;\n  --ag-glass-a2: 0.56;\n  --ag-glass-a3: 0.7;\n  --ag-panel-a: 0.92;\n  --ag-sheet-a: 0.965;\n  --ag-glass-rgb: 38 38 45;\n  --ag-air-base: #121216;\n  --ag-air-rgb1: 30 40 54;\n  --ag-air-rgb2: 42 34 26;\n  --ag-air-rgb3: 20 40 32;\n  --ag-air-a1: 0.78;\n  --ag-air-a2: 0.62;\n  --ag-air-a3: 0.68;\n  --ag-air-scale: 1;\n  --ag-sidebar-fill: rgb(var(--ag-glass-rgb) / calc(var(--ag-glass-a1) + var(--ag-a-shift)));\n  --ag-sidebar-edge: rgba(255, 255, 255, 0.1);\n  --ag-panel-rgb: 23 23 27;\n  --ag-panel-fill: rgb(var(--ag-panel-rgb) / var(--ag-panel-a));\n  --ag-glass-fill: rgb(var(--ag-glass-rgb) / calc(var(--ag-glass-a2) + var(--ag-a-shift)));\n  --ag-glass-fill-strong: rgb(var(--ag-glass-rgb) / var(--ag-glass-a3));\n  --ag-sheet-fill: rgb(var(--ag-panel-rgb) / var(--ag-sheet-a));\n  --ag-hover: rgba(255, 255, 255, 0.06);\n  --ag-ink: #f4f4f6;\n}\n\nhtml[data-dsh-air-glass] body,\n  html[data-dsh-air-glass] body[data-ds-dark-theme] {\nbackground-attachment: fixed !important;\n  background-repeat: no-repeat !important;\n  background-size: cover !important;\n  -webkit-font-smoothing: antialiased;\n  text-rendering: optimizeLegibility;\n}\n\nhtml[data-dsh-air-glass] body {\nbackground-color: var(--ag-air-base) !important;\n  background-image:\n    radial-gradient(1100px 720px at 8% -10%,\n      rgb(var(--ag-air-rgb1) / min(1, calc(var(--ag-air-a1) * var(--ag-air-scale)))) 0%,\n      rgb(var(--ag-air-rgb1) / 0) 62%),\n    radial-gradient(920px 640px at 102% 4%,\n      rgb(var(--ag-air-rgb2) / min(1, calc(var(--ag-air-a2) * var(--ag-air-scale)))) 0%,\n      rgb(var(--ag-air-rgb2) / 0) 58%),\n    radial-gradient(1000px 820px at 14% 110%,\n      rgb(var(--ag-air-rgb3) / min(1, calc(var(--ag-air-a3) * var(--ag-air-scale)))) 0%,\n      rgb(var(--ag-air-rgb3) / 0) 60%) !important;\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme] {\nbackground-color: var(--ag-air-base) !important;\n  background-image:\n    radial-gradient(1100px 720px at 8% -10%,\n      rgb(var(--ag-air-rgb1) / min(1, calc(var(--ag-air-a1) * var(--ag-air-scale)))) 0%,\n      rgb(var(--ag-air-rgb1) / 0) 62%),\n    radial-gradient(920px 640px at 102% 4%,\n      rgb(var(--ag-air-rgb2) / min(1, calc(var(--ag-air-a2) * var(--ag-air-scale)))) 0%,\n      rgb(var(--ag-air-rgb2) / 0) 58%),\n    radial-gradient(1000px 820px at 14% 110%,\n      rgb(var(--ag-air-rgb3) / min(1, calc(var(--ag-air-a3) * var(--ag-air-scale)))) 0%,\n      rgb(var(--ag-air-rgb3) / 0) 60%) !important;\n}\n\nhtml[data-dsh-air-glass] ::selection {\nbackground: rgb(var(--ag-accent-rgb) / 0.2);\n  color: inherit;\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme] ::selection {\nbackground: rgb(var(--ag-accent-rgb) / 0.26);\n}\n\nhtml[data-dsh-air-glass] [data-slot='root'] > div {\nbackground: transparent !important;\n  box-sizing: border-box !important;\n  gap: 12px !important;\n  padding: 12px !important;\n}\n\nhtml[data-dsh-air-glass] [class*='_sidebarCol'] {\nbackground: var(--ag-sidebar-fill) !important;\n  -webkit-backdrop-filter: blur(var(--ag-blur)) saturate(180%) !important;\n  backdrop-filter: blur(var(--ag-blur)) saturate(180%) !important;\n  border-radius: 24px !important;\n  box-shadow: var(--ag-hairline), var(--ag-shadow-panel), var(--ag-rim) !important;\n  overflow: hidden;\n}\n\nhtml[data-dsh-air-glass] [class*='_sidebarCol'] [class*='_root'] {\nbackground: transparent !important;\n}\n\nhtml[data-dsh-air-glass] [class*='_centerCol'] {\nborder-radius: 26px !important;\n  overflow: hidden;\n  box-shadow: var(--ag-hairline), var(--ag-shadow-panel), var(--ag-rim) !important;\n}\n\nhtml[data-dsh-air-glass] [class*='_mainPanel'] {\nbackground: var(--ag-panel-fill) !important;\n  border-radius: 26px !important;\n}\n\nhtml[data-dsh-air-glass] [data-slot='main.conversation'] > [class*='_root'] {\nbackground: transparent !important;\n}\n\nhtml[data-dsh-air-glass] [class*='_headerBlank'],\n  html[data-dsh-air-glass] [data-slot='conversation.header'] header {\nbackground: transparent !important;\n  border-bottom: 0 !important;\n}\n\nhtml[data-dsh-air-glass] [class*='_rightbarCol'] {\nbackground: var(--ag-sidebar-fill) !important;\n  -webkit-backdrop-filter: blur(var(--ag-blur)) saturate(180%) !important;\n  backdrop-filter: blur(var(--ag-blur)) saturate(180%) !important;\n  border-radius: 24px !important;\n  box-shadow: var(--ag-hairline), var(--ag-shadow-panel), var(--ag-rim) !important;\n  overflow: hidden;\n}\n\nhtml[data-dsh-air-glass] [class*='_rightbarCol'] [class*='_emptyTabHost'],\n  html[data-dsh-air-glass] [class*='_rightbarCol'] [class*='_paneBody'],\n  html[data-dsh-air-glass] [class*='_rightbarCol'] [class*='_tabStrip'],\n  html[data-dsh-air-glass] [class*='_rightbarCol'] [class*='_tabHost'],\n  html[data-dsh-air-glass] [class*='_rightbarCol'] [class*='_pane_'] {\nbackground: transparent !important;\n}\n\nhtml[data-dsh-air-glass] [class*='_bottomRow'] {\nbackground: transparent !important;\n}\n\nhtml[data-dsh-air-glass] [class*='_handle'] {\nbackground: transparent !important;\n}\n\nhtml[data-dsh-air-glass] [class*='_composerSeat'] {\nbackground: linear-gradient(180deg,\n    rgb(var(--ag-panel-rgb) / 0) 0px,\n    rgb(var(--ag-panel-rgb) / 0.96) 36px) !important;\n}\n\nhtml[data-dsh-air-glass] [class*='_pageBar'],\n  html[data-dsh-air-glass] [class*='_headerBar'],\n  html[data-dsh-air-glass] [class*='_tabStrip'] {\nbackground: transparent !important;\n}\n\nhtml[data-dsh-air-glass] [class*='_pageBar']::before,\n  html[data-dsh-air-glass] [class*='_pageBar']::after {\nbackground: transparent !important;\n  border-bottom-color: transparent !important;\n}\n\nhtml[data-dsh-air-glass] [class*='_tabActive'] {\ncolor: var(--ag-ink) !important;\n}\n\nhtml[data-dsh-air-glass] [class*='_tabActive']::after {\nbackground: var(--ag-ink) !important;\n}\n\nhtml[data-dsh-air-glass] [role='switch'][class*='_switch'] {\nbox-shadow: inset 0 0 0 1px rgba(17, 17, 20, 0.08) !important;\n  transition: background-color 0.16s ease !important;\n}\n\nhtml[data-dsh-air-glass] [role='switch'][class*='_switch'][aria-checked='false'] {\nbackground: rgba(17, 17, 20, 0.2) !important;\n}\n\nhtml[data-dsh-air-glass] [role='switch'][class*='_switch'][aria-checked='true'] {\nbackground: var(--ag-ink) !important;\n}\n\nhtml[data-dsh-air-glass] [role='switch'][class*='_switch']:disabled {\nopacity: 0.38 !important;\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme] [role='switch'][class*='_switch'] {\nbox-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12) !important;\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme] [role='switch'][class*='_switch'][aria-checked='false'] {\nbackground: rgba(255, 255, 255, 0.22) !important;\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme] [role='switch'][class*='_switch'][aria-checked='true'] {\nbackground: var(--ag-ink) !important;\n}\n\nhtml[data-dsh-air-glass] [data-content-phase='hero'] {\nbackground-image: radial-gradient(680px 420px at 50% 36%, rgb(var(--ag-glow-rgb) / 0.6) 0%, rgb(var(--ag-glow-rgb) / 0) 72%) !important;\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme] [data-content-phase='hero'] {\nbackground-image: radial-gradient(680px 420px at 50% 36%, rgb(var(--ag-glow-rgb) / 0.07) 0%, rgb(var(--ag-glow-rgb) / 0) 72%) !important;\n}\n\nhtml[data-dsh-air-glass] [data-home-whale] {\nopacity: 0.55;\n  filter: saturate(0);\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme] [data-home-whale] {\nopacity: 0.5;\n  filter: saturate(0) invert(1);\n}\n\nhtml[data-dsh-air-glass] [data-slot='conversation.composer.bar'] [class*='_card'] {\nbackground: var(--ag-glass-fill) !important;\n  -webkit-backdrop-filter: blur(calc(var(--ag-blur) * 0.82)) saturate(180%) !important;\n  backdrop-filter: blur(calc(var(--ag-blur) * 0.82)) saturate(180%) !important;\n  border-radius: 26px !important;\n  box-shadow: var(--ag-hairline), var(--ag-shadow-glass), var(--ag-rim-strong) !important;\n  border: 0 !important;\n}\n\nhtml[data-dsh-air-glass] [data-slot='conversation.composer.bar'] [class*='_card']:focus-within {\n--ag-glass-fill: var(--ag-glass-fill-strong);\n  box-shadow: var(--ag-hairline), var(--ag-shadow-glass), var(--ag-rim-strong),\n    0 0 0 3px rgb(var(--ag-accent-rgb) / 0.3) !important;\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme] [data-slot='conversation.composer.bar'] [class*='_card']:focus-within {\nbox-shadow: var(--ag-hairline), var(--ag-shadow-glass), var(--ag-rim-strong),\n    0 0 0 3px rgb(var(--ag-accent-rgb) / 0.34) !important;\n}\n\nhtml[data-dsh-air-glass] [data-slot='conversation.composer.bar'] [class*='_input'] {\nbackground: transparent !important;\n}\n\nhtml[data-dsh-air-glass] [data-slot='conversation.composer.bar'] [class*='_primary'] {\nbackground: #111114 !important;\n  color: #ffffff !important;\n  border-radius: 999px !important;\n  box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.18), 0 10px 22px -10px rgba(17, 17, 20, 0.55) !important;\n  transition: transform 0.16s ease, background-color 0.16s ease, box-shadow 0.16s ease !important;\n}\n\nhtml[data-dsh-air-glass] [data-slot='conversation.composer.bar'] [class*='_primary']:hover {\nbackground: #2a2a30 !important;\n  transform: translateY(-0.5px);\n  box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.22), 0 14px 28px -12px rgba(17, 17, 20, 0.6) !important;\n}\n\nhtml[data-dsh-air-glass] [data-slot='conversation.composer.bar'] [class*='_primary']:active {\ntransform: translateY(0) scale(0.98);\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme] [data-slot='conversation.composer.bar'] [class*='_primary'] {\nbackground: #f4f4f6 !important;\n  color: #111114 !important;\n  box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.5), 0 10px 24px -10px rgba(0, 0, 0, 0.7) !important;\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme] [data-slot='conversation.composer.bar'] [class*='_primary']:hover {\nbackground: #ffffff !important;\n}\n\nhtml[data-dsh-air-glass] [data-slot='conversation.composer.bar'] button[class*='_trigger'],\n  html[data-dsh-air-glass] [data-slot='conversation.composer.bar'] [class*='_add'] {\ntransition: background-color 0.15s ease, color 0.15s ease;\n}\n\nhtml[data-dsh-air-glass] [data-slot='conversation.composer.bar'] button[class*='_trigger']:hover {\nbackground: var(--ag-hover) !important;\n}\n\nhtml[data-dsh-air-glass] [data-slot='sidebar.session.action'] button {\nbackground: #111114 !important;\n  color: #ffffff !important;\n  border-radius: 999px !important;\n  box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.16), 0 12px 24px -14px rgba(17, 17, 20, 0.6) !important;\n  transition: transform 0.16s ease, background-color 0.16s ease !important;\n}\n\nhtml[data-dsh-air-glass] [data-slot='sidebar.session.action'] button:hover {\nbackground: #2a2a30 !important;\n  transform: translateY(-0.5px);\n}\n\nhtml[data-dsh-air-glass] [data-slot='sidebar.session.action'] button svg,\n  html[data-dsh-air-glass] [data-slot='sidebar.session.action'] button span {\ncolor: #ffffff !important;\n  fill: none;\n  stroke: currentColor;\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme] [data-slot='sidebar.session.action'] button {\nbackground: #f4f4f6 !important;\n  color: #111114 !important;\n  box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.6), 0 12px 24px -14px rgba(0, 0, 0, 0.8) !important;\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme] [data-slot='sidebar.session.action'] button:hover {\nbackground: #ffffff !important;\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme] [data-slot='sidebar.session.action'] button svg,\n  html[data-dsh-air-glass] body[data-ds-dark-theme] [data-slot='sidebar.session.action'] button span {\ncolor: #111114 !important;\n}\n\nhtml[data-dsh-air-glass] [class*='_sidebarCol'] [class*='_panelRow'],\n  html[data-dsh-air-glass] [class*='_sidebarCol'] [class*='_iconButton'],\n  html[data-dsh-air-glass] [class*='_sidebarCol'] button[class*='_trigger'] {\nborder-radius: 12px !important;\n}\n\nhtml[data-dsh-air-glass] [class*='_footArea'],\n  html[data-dsh-air-glass] [class*='_settingsArea'] {\nbackground: transparent !important;\n}\n\nhtml[data-dsh-air-glass] body {\nletter-spacing: 0;\n}\n\nhtml[data-dsh-air-glass] [data-conversation-content] a,\n  html[data-dsh-air-glass] [class*='markdown'] a {\ntext-decoration: underline;\n  text-decoration-thickness: 0.07em;\n  text-underline-offset: 0.2em;\n  text-decoration-color: currentColor;\n}\n\nhtml[data-dsh-air-glass] [class*='markdown'] h1,\n  html[data-dsh-air-glass] [class*='markdown'] h2,\n  html[data-dsh-air-glass] [class*='markdown'] h3 {\nletter-spacing: -0.012em;\n}\n\nhtml[data-dsh-air-glass] body pre,\n  html[data-dsh-air-glass] body code {\nfont-variant-ligatures: none;\n}\n\nhtml[data-dsh-air-glass] body hr {\nborder-color: var(--dsw-alias-border-l2) !important;\n}\n\nhtml[data-dsh-air-glass] body {\n--dsh-scrollbar-width: 6px;\n}\n\nhtml[data-dsh-air-glass] body [data-menu-material] {\nborder-radius: 16px !important;\n  box-shadow: var(--ag-hairline), var(--ag-shadow-glass), var(--ag-rim) !important;\n}\n\nhtml[data-dsh-air-glass] body [role='dialog'] {\nbackground: var(--ag-sheet-fill) !important;\n  -webkit-backdrop-filter: blur(40px) saturate(160%) !important;\n  backdrop-filter: blur(40px) saturate(160%) !important;\n  border-radius: 26px !important;\n  box-shadow: var(--ag-hairline), var(--ag-shadow-glass), var(--ag-rim) !important;\n}\n\nhtml[data-dsh-air-glass] body [role='dialog'] [class*='_pane'],\n  html[data-dsh-air-glass] body [role='dialog'] [class*='_panel'] {\nbackground: transparent !important;\n}\n\nhtml[data-dsh-air-glass] body,\n  html[data-dsh-air-glass] body * {\n--dsw-elevation-panel: 0 0 0 0.5px var(--dsw-elevation-stroke-color),\n    0 12px 32px -16px rgba(17, 17, 20, 0.18), 0 2px 8px -4px rgba(17, 17, 20, 0.06);\n  --dsw-elevation-prominent: 0 0 0 0.5px var(--dsw-elevation-stroke-color),\n    0 20px 48px -20px rgba(17, 17, 20, 0.26), 0 4px 12px -6px rgba(17, 17, 20, 0.08);\n  --dsw-elevation-soft: 0 0 0 0.5px var(--dsw-elevation-stroke-color),\n    0 8px 24px -12px rgba(17, 17, 20, 0.16);\n}\n\nhtml[data-dsh-air-glass] body[data-ds-dark-theme],\n  html[data-dsh-air-glass] body[data-ds-dark-theme] * {\n--dsw-elevation-panel: 0 0 0 0.5px var(--dsw-elevation-stroke-color),\n    0 12px 32px -14px rgba(0, 0, 0, 0.5), 0 2px 8px -4px rgba(0, 0, 0, 0.3);\n  --dsw-elevation-prominent: 0 0 0 0.5px var(--dsw-elevation-stroke-color),\n    0 22px 52px -20px rgba(0, 0, 0, 0.6), 0 4px 12px -6px rgba(0, 0, 0, 0.3);\n  --dsw-elevation-soft: 0 0 0 0.5px var(--dsw-elevation-stroke-color),\n    0 8px 24px -12px rgba(0, 0, 0, 0.4);\n}\n\nhtml[data-dsh-air-glass] body {\n--ds-ease-in-out: cubic-bezier(0.32, 0.72, 0, 1);\n  --ds-transition-duration: 0.22s;\n  --ds-transition-duration-fast: 0.12s;\n  --ds-transition-duration-slow: 0.32s;\n}\n\nhtml[data-dsh-air-glass] :is(\n  [class*='_sidebarCol'] button,\n  html[data-dsh-air-glass] [class*='_sidebarCol'] a,\n  html[data-dsh-air-glass] [class*='_sidebarCol'] [role='treeitem'],\n  html[data-dsh-air-glass] [class*='_rightbarCol'] button,\n  html[data-dsh-air-glass] [role='tab'],\n  html[data-dsh-air-glass] [role='menu'] [role='menuitem'],\n  html[data-dsh-air-glass] [role='menu'] [role='menuitemcheckbox'],\n  html[data-dsh-air-glass] [role='menu'] [role='menuitemradio'],\n  html[data-dsh-air-glass] [role='dialog'] button,\n  html[data-dsh-air-glass] [data-slot='main'] button,\n  html[data-dsh-air-glass] [data-slot='main'] a\n) {\ntransition-property: background-color, color, border-color, opacity;\n  transition-duration: 140ms;\n  transition-timing-function: ease-out;\n}\n\n@media (prefers-reduced-motion: reduce) {\nhtml[data-dsh-air-glass] :is(\n    [class*='_sidebarCol'] button,\n  html[data-dsh-air-glass] [class*='_sidebarCol'] a,\n  html[data-dsh-air-glass] [class*='_sidebarCol'] [role='treeitem'],\n  html[data-dsh-air-glass] [class*='_rightbarCol'] button,\n  html[data-dsh-air-glass] [role='tab'],\n  html[data-dsh-air-glass] [role='menu'] [role='menuitem'],\n  html[data-dsh-air-glass] [role='menu'] [role='menuitemcheckbox'],\n  html[data-dsh-air-glass] [role='menu'] [role='menuitemradio'],\n  html[data-dsh-air-glass] [role='dialog'] button,\n  html[data-dsh-air-glass] [data-slot='main'] button,\n  html[data-dsh-air-glass] [data-slot='main'] a\n  ) {\ntransition-duration: 0ms;\n}\n\n\n\n}\n\n@media (prefers-reduced-motion: reduce) {\nhtml[data-dsh-air-glass] [data-slot='conversation.composer.bar'] [class*='_primary'],\n  html[data-dsh-air-glass] [data-slot='sidebar.session.action'] button {\ntransition: none !important;\n}\n\n\n\n}\n\nhtml[data-dsh-air-glass][data-ag-style='frost'] body {\n--ag-glass-a1: 0.72;\n  --ag-glass-a2: 0.8;\n  --ag-glass-a3: 0.88;\n  --ag-panel-a: 0.96;\n  --ag-sheet-a: 0.985;\n  --ag-blur-base: 16px;\n  --ag-panel-rgb: 248 252 255;\n  --ag-glass-rgb: 240 248 255;\n  --ag-air-base: #e4ecf6;\n  --ag-air-rgb1: 186 214 240;\n  --ag-air-rgb2: 210 224 240;\n  --ag-air-rgb3: 190 224 224;\n  --ag-air-a1: 1;\n  --ag-air-a2: 0.9;\n  --ag-air-a3: 0.95;\n  --ag-hairline: 0 0 0 0.5px rgb(62 96 130 / 0.16);\n  --ag-shadow-panel: 0 14px 34px -26px rgba(17, 17, 20, 0.18), 0 2px 8px -6px rgba(17, 17, 20, 0.06);\n  --ag-shadow-glass: 0 18px 44px -30px rgba(17, 17, 20, 0.24), 0 3px 12px -8px rgba(17, 17, 20, 0.1);\n  --ag-rim: inset 0 0.5px 0 rgba(255, 255, 255, 0.95), inset 0 0 0 0.5px rgba(255, 255, 255, 0.6);\n}\n\nhtml[data-dsh-air-glass][data-ag-style='frost'] body[data-ds-dark-theme] {\n--ag-glass-a1: 0.62;\n  --ag-glass-a2: 0.7;\n  --ag-glass-a3: 0.8;\n  --ag-panel-a: 0.96;\n  --ag-sheet-a: 0.985;\n  --ag-blur-base: 16px;\n  --ag-panel-rgb: 26 30 38;\n  --ag-glass-rgb: 42 50 64;\n  --ag-air-base: #0b1017;\n  --ag-air-rgb1: 22 34 50;\n  --ag-air-rgb2: 30 30 30;\n  --ag-air-rgb3: 14 34 34;\n  --ag-air-a1: 0.95;\n  --ag-air-a2: 0.85;\n  --ag-air-a3: 0.9;\n  --ag-hairline: 0 0 0 0.5px rgba(160, 190, 220, 0.14);\n  --ag-shadow-panel: 0 18px 44px -26px rgba(0, 0, 0, 0.55), 0 2px 10px -6px rgba(0, 0, 0, 0.3);\n  --ag-shadow-glass: 0 22px 52px -30px rgba(0, 0, 0, 0.6), 0 4px 14px -10px rgba(0, 0, 0, 0.4);\n  --ag-rim: inset 0 0.5px 0 rgba(255, 255, 255, 0.16), inset 0 0 0 0.5px rgba(255, 255, 255, 0.08);\n}\n\nhtml[data-dsh-air-glass][data-ag-style='solid'] body {\n--ag-glass-a1: 0.94;\n  --ag-glass-a2: 0.96;\n  --ag-glass-a3: 0.98;\n  --ag-panel-a: 0.985;\n  --ag-sheet-a: 0.995;\n  --ag-blur-base: 0px;\n  --ag-glass-rgb: 255 255 255;\n  --ag-air-base: #f4f5f7;\n  --ag-air-a1: 0;\n  --ag-air-a2: 0;\n  --ag-air-a3: 0;\n  --ag-hairline: 0 0 0 0.5px rgba(17, 17, 20, 0.05);\n  --ag-shadow-panel: 0 0 0 0.5px rgba(17, 17, 20, 0.06);\n  --ag-shadow-glass: 0 0 0 0.5px rgba(17, 17, 20, 0.08);\n}\n\nhtml[data-dsh-air-glass][data-ag-style='solid'] body[data-ds-dark-theme] {\n--ag-glass-a1: 0.94;\n  --ag-glass-a2: 0.96;\n  --ag-glass-a3: 0.98;\n  --ag-panel-a: 0.985;\n  --ag-sheet-a: 0.995;\n  --ag-blur-base: 0px;\n  --ag-glass-rgb: 38 38 45;\n  --ag-air-base: #141418;\n  --ag-air-a1: 0;\n  --ag-air-a2: 0;\n  --ag-air-a3: 0;\n  --ag-hairline: 0 0 0 0.5px rgba(255, 255, 255, 0.08);\n  --ag-shadow-panel: 0 0 0 0.5px rgba(255, 255, 255, 0.08);\n  --ag-shadow-glass: 0 0 0 0.5px rgba(255, 255, 255, 0.1);\n}\n\nhtml[data-dsh-air-glass][data-ag-style='air'] body[data-ds-dark-theme] {\n--ag-panel-rgb: 20 20 24;\n  --ag-glass-rgb: 34 34 41;\n  --ag-air-base: #0d0d11;\n  --ag-air-rgb1: 26 36 50;\n  --ag-air-rgb2: 38 32 26;\n  --ag-air-rgb3: 18 36 30;\n  --ag-air-a1: 0.7;\n  --ag-air-a2: 0.55;\n  --ag-air-a3: 0.6;\n  --ag-hairline: 0 0 0 0.5px rgba(210, 214, 226, 0.07);\n  --ag-shadow-panel: 0 20px 48px -26px rgba(0, 0, 0, 0.72), 0 2px 8px -6px rgba(0, 0, 0, 0.4);\n  --ag-shadow-glass: 0 28px 64px -30px rgba(0, 0, 0, 0.82), 0 4px 14px -10px rgba(0, 0, 0, 0.5);\n  --ag-sidebar-edge: rgba(255, 255, 255, 0.08);\n}\n\nhtml[data-dsh-air-glass][data-ag-style='solid'] [data-content-phase='hero'] {\nbackground-image: none !important;\n}\n\nhtml[data-dsh-air-glass][data-ag-vivid='subtle'] body {\n--ag-a-shift: -0.1;\n  --ag-blur-scale: 0.7;\n  --ag-air-scale: 0.45;\n  --ag-glass-rgb: 255 249 238;\n  --ag-air-base: #f5f3ef;\n  --ag-shadow-panel: 0 10px 26px -24px rgba(17, 17, 20, 0.12), 0 1px 6px -5px rgba(17, 17, 20, 0.05);\n  --ag-shadow-glass: 0 14px 34px -26px rgba(17, 17, 20, 0.16), 0 2px 8px -8px rgba(17, 17, 20, 0.08);\n}\n\nhtml[data-dsh-air-glass][data-ag-vivid='vivid'] body {\n--ag-a-shift: 0.14;\n  --ag-blur-scale: 1.35;\n  --ag-air-scale: 1.6;\n  --ag-glass-rgb: 236 245 255;\n  --ag-air-base: #e8eff8;\n  --ag-shadow-panel: 0 24px 56px -26px rgba(17, 17, 20, 0.34), 0 3px 12px -6px rgba(17, 17, 20, 0.12);\n  --ag-shadow-glass: 0 32px 72px -30px rgba(17, 17, 20, 0.44), 0 5px 18px -10px rgba(17, 17, 20, 0.18);\n}\n\nhtml[data-dsh-air-glass][data-ag-vivid='subtle'] body[data-ds-dark-theme] {\n--ag-shadow-panel: 0 16px 40px -24px rgba(0, 0, 0, 0.45), 0 2px 8px -6px rgba(0, 0, 0, 0.25);\n  --ag-shadow-glass: 0 20px 48px -28px rgba(0, 0, 0, 0.5), 0 3px 12px -8px rgba(0, 0, 0, 0.3);\n}\n\nhtml[data-dsh-air-glass][data-ag-vivid='vivid'] body[data-ds-dark-theme] {\n--ag-shadow-panel: 0 28px 64px -26px rgba(0, 0, 0, 0.8), 0 4px 14px -6px rgba(0, 0, 0, 0.5);\n  --ag-shadow-glass: 0 36px 80px -30px rgba(0, 0, 0, 0.9), 0 6px 20px -10px rgba(0, 0, 0, 0.6);\n}\n\nhtml[data-dsh-air-glass][data-ag-tint='blue'] body {\n--ag-accent-rgb: 44 99 176;\n  --ag-accent-2-rgb: 34 82 150;\n  --ag-glow-rgb: 214 228 246;\n  --ag-air-base: #ecf1f8;\n  --ag-panel-rgb: 247 250 255;\n  --ag-air-rgb1: 198 216 240;\n  --ag-air-rgb2: 222 228 240;\n  --ag-air-rgb3: 190 216 238;\n  --ag-glass-rgb: 244 248 255;\n}\n\nhtml[data-dsh-air-glass][data-ag-tint='blue'] body[data-ds-dark-theme] {\n--ag-accent-rgb: 127 169 234;\n  --ag-accent-2-rgb: 155 193 245;\n  --ag-glow-rgb: 127 169 234;\n  \n  --ag-air-base: #0c1118;\n  --ag-panel-rgb: 28 33 41;\n  --ag-air-rgb1: 24 40 58;\n  --ag-air-rgb2: 32 38 48;\n  --ag-air-rgb3: 18 44 46;\n  --ag-glass-rgb: 46 55 68;\n}\n\nhtml[data-dsh-air-glass][data-ag-tint='pine'] body {\n--ag-accent-rgb: 46 122 72;\n  --ag-accent-2-rgb: 34 98 54;\n  --ag-glow-rgb: 228 240 230;\n  --ag-air-base: #eef4ef;\n  --ag-panel-rgb: 250 253 250;\n  --ag-air-rgb1: 200 224 206;\n  --ag-air-rgb2: 232 235 222;\n  --ag-air-rgb3: 196 226 206;\n  --ag-glass-rgb: 243 249 244;\n}\n\nhtml[data-dsh-air-glass][data-ag-tint='pine'] body[data-ds-dark-theme] {\n--ag-accent-rgb: 118 200 140;\n  --ag-accent-2-rgb: 150 220 168;\n  --ag-glow-rgb: 118 200 140;\n  --ag-air-base: #0b1210;\n  --ag-panel-rgb: 24 30 27;\n  --ag-air-rgb1: 16 38 30;\n  --ag-air-rgb2: 30 38 26;\n  --ag-air-rgb3: 20 44 34;\n  --ag-glass-rgb: 40 50 44;\n}\n\nhtml[data-dsh-air-glass][data-ag-tint='apricot'] body {\n--ag-accent-rgb: 178 96 40;\n  --ag-accent-2-rgb: 150 78 28;\n  --ag-glow-rgb: 247 232 218;\n  --ag-air-base: #f6f1ec;\n  --ag-panel-rgb: 255 250 243;\n  --ag-air-rgb1: 242 226 210;\n  --ag-air-rgb2: 246 228 210;\n  --ag-air-rgb3: 240 220 202;\n  --ag-glass-rgb: 255 248 240;\n}\n\nhtml[data-dsh-air-glass][data-ag-tint='apricot'] body[data-ds-dark-theme] {\n--ag-accent-rgb: 232 160 104;\n  --ag-accent-2-rgb: 244 186 138;\n  --ag-glow-rgb: 232 160 104;\n  --ag-air-base: #110e0c;\n  --ag-panel-rgb: 29 26 22;\n  --ag-air-rgb1: 44 34 26;\n  --ag-air-rgb2: 46 36 28;\n  --ag-air-rgb3: 42 32 24;\n  --ag-glass-rgb: 58 48 40;\n}\n\nhtml[data-dsh-air-glass][data-ag-tint='lilac'] body {\n--ag-accent-rgb: 106 78 168;\n  --ag-accent-2-rgb: 86 60 146;\n  --ag-glow-rgb: 236 228 246;\n  --ag-air-base: #f2eff8;\n  --ag-panel-rgb: 251 248 255;\n  --ag-air-rgb1: 226 216 244;\n  --ag-air-rgb2: 238 226 238;\n  --ag-air-rgb3: 228 212 242;\n  --ag-glass-rgb: 249 246 255;\n}\n\nhtml[data-dsh-air-glass][data-ag-tint='lilac'] body[data-ds-dark-theme] {\n--ag-accent-rgb: 183 156 236;\n  --ag-accent-2-rgb: 205 182 248;\n  --ag-glow-rgb: 183 156 236;\n  --ag-air-base: #100e16;\n  --ag-panel-rgb: 25 23 35;\n  --ag-air-rgb1: 34 28 52;\n  --ag-air-rgb2: 40 30 44;\n  --ag-air-rgb3: 34 28 50;\n  --ag-glass-rgb: 48 44 62;\n}\n\nhtml[data-dsh-air-glass][data-ag-tint='graphite'] body {\n--ag-accent-rgb: 78 84 94;\n  --ag-accent-2-rgb: 60 66 76;\n  --ag-glow-rgb: 232 234 238;\n  --ag-air-base: #f0f2f4;\n  --ag-panel-rgb: 248 249 251;\n  --ag-air-rgb1: 220 224 230;\n  --ag-air-rgb2: 234 232 228;\n  --ag-air-rgb3: 216 224 228;\n  --ag-glass-rgb: 250 251 252;\n}\n\nhtml[data-dsh-air-glass][data-ag-tint='graphite'] body[data-ds-dark-theme] {\n--ag-accent-rgb: 168 174 184;\n  --ag-accent-2-rgb: 196 202 212;\n  --ag-glow-rgb: 168 174 184;\n  --ag-air-base: #0f1011;\n  --ag-panel-rgb: 23 24 26;\n  --ag-air-rgb1: 32 36 42;\n  --ag-air-rgb2: 36 36 38;\n  --ag-air-rgb3: 28 36 38;\n  --ag-glass-rgb: 40 42 46;\n}\n\nhtml[data-dsh-air-glass][data-ag-motion='off'] *,\n  html[data-dsh-air-glass][data-ag-motion='off'] *::before,\n  html[data-dsh-air-glass][data-ag-motion='off'] *::after {\nanimation-duration: 0.01ms !important;\n  animation-iteration-count: 1 !important;\n  transition-duration: 0ms !important;\n  transition-delay: 0ms !important;\n}\n\nhtml[data-dsh-air-glass][data-ag-motion='off'] [data-slot='conversation.composer.bar'] [class*='_primary']:hover,\n  html[data-dsh-air-glass][data-ag-motion='off'] [data-slot='sidebar.session.action'] button:hover {\ntransform: none !important;\n}\n"

    const ZH = {
      title: '空气玻璃',
      description: '半透明玻璃与空气底色。风格：空气有渐变底和 34px 玻璃，霜白是 16px 薄玻璃与冷白纸，纯色无渐变、无模糊。明暗在这里直接选，会同步上方「外观」；色调叠加在风格上，原色保留风格自身配色，松绿、雾蓝、暖杏、藕紫、石墨统一纸面、空气和强调色。浓度只改材质厚薄。关闭后恢复 DSH 原样。',
      enabled: '主题总开关',
      style: '风格',
      'style.air': '空气',
      'style.frost': '霜白',
      'style.solid': '纯色',
      appearance: '明暗',
      'appearance.light': '明亮',
      'appearance.dark': '暗黑',
      tint: '色调',
      'tint.original': '原色',
      'tint.pine': '松绿',
      'tint.blue': '雾蓝',
      'tint.apricot': '暖杏',
      'tint.lilac': '藕紫',
      'tint.graphite': '石墨',
      vividness: '浓度',
      motion: '动效',
      on: '开',
      off: '关',
      'vividness.subtle': '淡',
      'vividness.normal': '中',
      'vividness.vivid': '浓',
      'status.local': '明暗会同步到上方「外观」设置；其余选项保存在本机浏览器',
    }

    const EN = {
      title: 'Air Glass',
      description: 'Translucent glass on an air backdrop. Styles: Air (gradient field + 34px glass), Frost (16px thin glass, cool paper), Solid (no gradient, no blur). Light or dark is chosen here and synced to Appearance above; tints layer on the style — Original keeps each style\'s own colours, while Pine, Mist Blue, Apricot, Lilac and Graphite unify the paper, air and accent hues. Strength changes material thickness only. Turning it off restores DSH.',
      enabled: 'Theme switch',
      style: 'Style',
      'style.air': 'Air',
      'style.frost': 'Frost',
      'style.solid': 'Solid',
      appearance: 'Light / dark',
      'appearance.light': 'Light',
      'appearance.dark': 'Dark',
      tint: 'Tint',
      'tint.original': 'Original',
      'tint.pine': 'Pine',
      'tint.blue': 'Mist Blue',
      'tint.apricot': 'Apricot',
      'tint.lilac': 'Lilac',
      'tint.graphite': 'Graphite',
      vividness: 'Strength',
      motion: 'Motion',
      on: 'On',
      off: 'Off',
      'vividness.subtle': 'Subtle',
      'vividness.normal': 'Normal',
      'vividness.vivid': 'Vivid',
      'status.local': 'Light / dark syncs to the Appearance setting above; the rest is saved in this browser',
    }

    const S = {
      root: {
        padding: '4px 0 18px',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        color: 'var(--dsw-alias-label-primary, #171717)',
      },
      head: { display: 'flex', flexDirection: 'column', gap: 2 },
      title: { margin: 0, fontSize: 12, fontWeight: 600, lineHeight: 1.5 },
      description: {
        margin: 0,
        fontSize: 11,
        lineHeight: 1.6,
        color: 'var(--dsw-alias-label-secondary, #666)',
      },
      row: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', minHeight: 24 },
      label: {
        flex: '0 0 auto',
        minWidth: 52,
        fontSize: 11,
        lineHeight: 1.6,
        color: 'var(--dsw-alias-label-secondary, #666)',
      },
      options: { display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
      status: {
        margin: 0,
        fontSize: 11,
        lineHeight: 1.6,
        color: 'var(--dsw-alias-label-tertiary, #888)',
      },
    }

    function pillStyle(selected) {
      // label-primary / layer-1 invert between light and dark, so selected pills
      // stay ink-on-white in light and white-on-ink in dark.
      const ink = 'var(--dsw-alias-label-primary, #111114)'
      const inkText = 'var(--dsw-alias-bg-layer-1, #ffffff)'
      return {
        appearance: 'none',
        border: selected
          ? `1px solid ${ink}`
          : '1px solid var(--dsw-alias-border-l2, rgba(127,127,127,.22))',
        background: selected ? ink : 'transparent',
        color: selected ? inkText : 'var(--dsw-alias-label-secondary, #666)',
        borderRadius: 999,
        padding: '2px 9px',
        font: 'inherit',
        fontSize: 11,
        lineHeight: 1.6,
        cursor: 'pointer',
      }
    }

    function switchStyle(checked) {
      const ink = 'var(--dsw-alias-label-primary, #111114)'
      const inkText = 'var(--dsw-alias-bg-layer-1, #ffffff)'
      return {
        appearance: 'none',
        border: checked
          ? `1px solid ${ink}`
          : '1px solid var(--dsw-alias-border-l3, rgba(127,127,127,.3))',
        background: checked ? ink : 'transparent',
        color: checked ? inkText : 'var(--dsw-alias-label-secondary, #666)',
        borderRadius: 999,
        padding: '2px 10px',
        font: 'inherit',
        fontSize: 11,
        lineHeight: 1.6,
        cursor: 'pointer',
      }
    }

    function normalize(input) {
      const next = { ...DEFAULT_SETTINGS }
      if (input === null || typeof input !== 'object') return Object.freeze(next)
      if (typeof input.enabled === 'boolean') next.enabled = input.enabled
      // New-model data always carries a style; once it does, legacy fields are
      // ignored so reloading never re-runs the old-preset mapping.
      const hasStyle = STYLES.includes(input.style)
      if (hasStyle) next.style = input.style
      let tint = null
      if (input.tint === 'jade') tint = 'original'
      else if (TINTS.includes(input.tint)) tint = input.tint
      if (hasStyle) {
        if (tint !== null) next.tint = tint
      } else {
        // Legacy model: one preset per mode, plus a tint layered on it.
        const mapped = LEGACY_PRESET[input.preset]
        if (mapped !== undefined) {
          next.style = mapped.style
          // An explicitly chosen legacy tint survives; the default jade (or a
          // missing tint) lets a dark preset bring its own hue: mist -> blue,
          // grove -> pine.
          next.tint = (tint !== null && tint !== 'original') ? tint : mapped.tint
        } else if (tint !== null) {
          next.tint = tint
        }
      }
      if (VIVIDNESS.includes(input.vividness)) next.vividness = input.vividness
      if (typeof input.motion === 'boolean') next.motion = input.motion
      return Object.freeze(next)
    }

    function readStored() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        return raw === null ? undefined : JSON.parse(raw)
      } catch {
        return undefined
      }
    }

    function writeStored(settings) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
        return true
      } catch {
        return false
      }
    }

    function readBoot() {
      const payload = globalThis.__DSH_AIR_GLASS__
      return payload !== null && typeof payload === 'object' ? payload.settings : undefined
    }

    const ATTRIBUTES = ['data-dsh-air-glass', 'data-ag-style', 'data-ag-tint', 'data-ag-vivid', 'data-ag-motion']

    function applyAttributes(settings) {
      const root = document.documentElement
      if (!settings.enabled) {
        for (const name of ATTRIBUTES) root.removeAttribute(name)
        return
      }
      root.setAttribute('data-dsh-air-glass', '')
      root.setAttribute('data-ag-style', settings.style)
      root.setAttribute('data-ag-tint', settings.tint)
      root.setAttribute('data-ag-vivid', settings.vividness)
      root.setAttribute('data-ag-motion', settings.motion ? 'on' : 'off')
    }

    function clearAttributes() {
      const root = document.documentElement
      for (const name of ATTRIBUTES) root.removeAttribute(name)
    }

    function useDarkAppearance() {
      const read = () => (document.body === null ? false : document.body.hasAttribute('data-ds-dark-theme'))
      const [dark, setDark] = React.useState(read)
      React.useEffect(() => {
        const body = document.body
        if (body === null) return undefined
        const observer = new MutationObserver(() => { setDark(read()) })
        observer.observe(body, { attributes: true, attributeFilter: ['data-ds-dark-theme'] })
        return () => { observer.disconnect() }
      }, [])
      return dark
    }

    function useSnapshot(subscribe, getSnapshot) {
      const [value, setValue] = React.useState(() => getSnapshot())
      React.useEffect(() => {
        let alive = true
        const update = () => {
          if (alive) setValue(getSnapshot())
        }
        update()
        const dispose = subscribe(update)
        return () => {
          alive = false
          if (typeof dispose === 'function') dispose()
        }
      }, [subscribe, getSnapshot])
      return value
    }

    function SettingsRow(props) {
      const snapshot = useSnapshot(props.subscribe, props.getSnapshot)
      const settings = snapshot.settings
      const darkAppearance = useDarkAppearance()
      const t = props.t
      return h('div', { style: S.root },
        h('div', { style: S.head },
          h('h3', { style: S.title }, t('title')),
          h('p', { style: S.description }, t('description')),
        ),
        h('div', { style: S.row },
          h('span', { style: S.label }, t('enabled')),
          h('button', {
            type: 'button',
            role: 'switch',
            'aria-checked': settings.enabled,
            'aria-label': t('enabled'),
            onClick: () => { props.setEnabled(!settings.enabled) },
            style: switchStyle(settings.enabled),
          }, settings.enabled ? t('on') : t('off')),
        ),
        h('div', { style: S.row },
          h('span', { style: S.label }, t('style')),
          h('div', { style: S.options }, STYLES.map(id =>
            h('button', {
              key: id,
              type: 'button',
              'aria-pressed': settings.style === id,
              onClick: () => { props.setStyle(id) },
              style: pillStyle(settings.style === id),
            }, t(`style.${id}`)))),
        ),
        h('div', { style: S.row },
          h('span', { style: S.label }, t('appearance')),
          h('div', { style: S.options }, ['light', 'dark'].map(mode =>
            h('button', {
              key: mode,
              type: 'button',
              'aria-pressed': (mode === 'dark') === darkAppearance,
              onClick: () => { if (typeof props.setAppearance === 'function') props.setAppearance(mode) },
              style: pillStyle((mode === 'dark') === darkAppearance),
            }, t(`appearance.${mode}`)))),
        ),
        h('div', { style: S.row },
          h('span', { style: S.label }, t('tint')),
          h('div', { style: S.options }, TINTS.map(id =>
            h('button', {
              key: id,
              type: 'button',
              'aria-pressed': settings.tint === id,
              onClick: () => { props.setTint(id) },
              style: pillStyle(settings.tint === id),
            }, t(`tint.${id}`)))),
        ),
        h('div', { style: S.row },
          h('span', { style: S.label }, t('vividness')),
          h('div', { style: S.options }, VIVIDNESS.map(id =>
            h('button', {
              key: id,
              type: 'button',
              'aria-pressed': settings.vividness === id,
              onClick: () => { props.setVividness(id) },
              style: pillStyle(settings.vividness === id),
            }, t(`vividness.${id}`)))),
        ),
        h('div', { style: S.row },
          h('span', { style: S.label }, t('motion')),
          h('button', {
            type: 'button',
            role: 'switch',
            'aria-checked': settings.motion,
            'aria-label': t('motion'),
            onClick: () => { props.setMotion(!settings.motion) },
            style: switchStyle(settings.motion),
          }, settings.motion ? t('on') : t('off')),
        ),
        h('p', { style: S.status, 'aria-live': 'polite' }, t('status.local')),
      )
    }

    function createStore() {
      let settings = normalize(readBoot() ?? readStored())
      let snapshot = Object.freeze({ settings })
      const listeners = new Set()
      const publish = () => {
        snapshot = Object.freeze({ settings })
        for (const listener of [...listeners]) {
          try {
            listener()
          } catch {
            // a broken row must not break the theme
          }
        }
      }
      const persist = () => {
        writeStored(settings)
      }
      const apply = () => {
        applyAttributes(settings)
      }
      const update = (patch) => {
        settings = normalize({ ...settings, ...patch })
        publish()
        apply()
        persist()
      }
      const adopt = (next) => {
        const normalized = normalize(next)
        if (JSON.stringify(normalized) === JSON.stringify(settings)) return
        settings = normalized
        publish()
        apply()
      }
      return {
        getSnapshot: () => snapshot,
        subscribe(listener) {
          listeners.add(listener)
          return () => { listeners.delete(listener) }
        },
        refresh: publish,
        adopt,
        start() {
          apply()
        },
        dispose() {
          listeners.clear()
          clearAttributes()
        },
        setEnabled: value => { update({ enabled: Boolean(value) }) },
        setStyle: value => { update({ style: value }) },
        setTint: value => { update({ tint: value }) },
        setVividness: value => { update({ vividness: value }) },
        setMotion: value => { update({ motion: Boolean(value) }) },
      }
    }

    function buildFace(runtime, setAppearance) {
      return {
        getSnapshot: runtime.getSnapshot,
        subscribe: runtime.subscribe,
        setEnabled: runtime.setEnabled,
        setStyle: runtime.setStyle,
        setTint: runtime.setTint,
        setVividness: runtime.setVividness,
        setMotion: runtime.setMotion,
        setAppearance,
      }
    }


    /* -----------------------------------------------------------------------
     * Sidebar bottom fade: DSH paints a static 24px gradient under the sidebar
     * list. Keep it as a hint only when there is more to scroll: full while the
     * list can scroll, weakening over the last 96px, gone at the very bottom
     * (and when there is nothing to scroll). The scroll area and fade are paired
     * as direct children of the same scroll region, and the binding is rebuilt if
     * the whole sidebar is replaced. Style writes touch only the fade's inline
     * opacity; the observers watch child lists, never attributes, so they cannot
     * loop on that write.
     * --------------------------------------------------------------------- */
    const FADE_RANGE = 96
    function wireSidebarFade() {
      const className = (el) => (typeof el.className === 'string' ? el.className : '')
      const hasClass = (el, name) => className(el).split(/\s+/).some((token) => token === name || token.endsWith('_' + name))
      const findPair = () => {
        const pairs = []
        for (const col of document.querySelectorAll('[class*="_sidebarCol"]')) {
          for (const region of col.querySelectorAll('[class*="_scrollRegion"]')) {
            const area = [...region.children].find((el) => hasClass(el, 'scrollArea'))
            const fade = [...region.children].find((el) => hasClass(el, 'scrollFade'))
            if (area && fade) pairs.push({ region, area, fade })
          }
        }
        return pairs.length === 1 ? pairs[0] : null
      }
      let bound = null
      const unbind = () => {
        if (bound === null) return
        const { area, fade, cleanups } = bound
        for (const cleanup of cleanups) {
          try { cleanup() } catch { /* keep cleaning up */ }
        }
        try { fade.style.opacity = '' } catch { /* ignore */ }
        bound = null
      }
      const bind = (pair) => {
        const { area, fade } = pair
        let lastOpacity = null
        let raf = 0
        const update = () => {
          raf = 0
          const remaining = Math.max(0, area.scrollHeight - area.scrollTop - area.clientHeight)
          const k = remaining <= 0 ? 0 : (remaining >= FADE_RANGE ? 1 : remaining / FADE_RANGE)
          const next = k === 0 ? '0' : (k >= 1 ? '' : String(Math.round(k * 100) / 100))
          if (next === lastOpacity) return
          lastOpacity = next
          fade.style.opacity = next
        }
        const schedule = () => { if (raf === 0) raf = requestAnimationFrame(update) }
        const cleanups = []
        area.addEventListener('scroll', schedule, { passive: true })
        cleanups.push(() => area.removeEventListener('scroll', schedule))
        window.addEventListener('resize', schedule)
        cleanups.push(() => window.removeEventListener('resize', schedule))
        const resizeObserver = typeof ResizeObserver === 'function'
          ? new ResizeObserver(schedule)
          : null
        const observed = new Set()
        const watchSizes = () => {
          if (resizeObserver === null) return
          resizeObserver.observe(area)
          for (const child of area.children) {
            if (observed.has(child)) continue
            observed.add(child)
            resizeObserver.observe(child)
          }
        }
        watchSizes()
        cleanups.push(() => resizeObserver?.disconnect())
        const mutationObserver = new MutationObserver(() => {
          watchSizes()
          schedule()
        })
        mutationObserver.observe(area, { childList: true, subtree: true })
        cleanups.push(() => mutationObserver.disconnect())
        cleanups.push(() => { if (raf !== 0) cancelAnimationFrame(raf) })
        update()
        bound = { ...pair, cleanups }
      }
      const ensure = () => {
        if (bound !== null && bound.area.isConnected && bound.fade.isConnected && bound.region.isConnected) return
        unbind()
        const pair = findPair()
        if (pair !== null) bind(pair)
      }
      let ensureRaf = 0
      const scheduleEnsure = () => {
        if (ensureRaf !== 0) return
        ensureRaf = requestAnimationFrame(() => { ensureRaf = 0; ensure() })
      }
      // The app shell lives under body; a whole-sidebar swap or a collapse/expand
      // replaces nodes that the bound observers can no longer see.
      const shellObserver = new MutationObserver(scheduleEnsure)
      shellObserver.observe(document.body, { childList: true, subtree: true })
      ensure()
      return () => {
        shellObserver.disconnect()
        if (ensureRaf !== 0) cancelAnimationFrame(ensureRaf)
        unbind()
      }
    }

    function apply(ctx) {
      const runtime = createStore()
      // Light / dark is chosen explicitly in the row and written through DSH's
      // own Appearance service, so the rest of the app follows; styles and tints
      // never touch appearance.
      const setAppearance = (mode) => {
        try {
          if (mode === 'light' || mode === 'dark') ctx.theme?.setTheme?.(mode)
        } catch {
          // keep the theme usable even if the appearance service is absent
        }
      }
      const t = ctx.locale.bind(NS)
      ctx.effect(() => {
        const style = document.createElement('style')
        style.dataset.dshAirGlass = ''
        style.textContent = CSS
        document.head.append(style)
        return () => { style.remove() }
      }, 'air-glass: theme stylesheet')
      ctx.effect(() => ctx.locale.register(NS, { zh: ZH, en: EN }), 'air-glass: settings copy')
      ctx.effect(() => {
        if (typeof ctx.locale.subscribe !== 'function') return () => {}
        return ctx.locale.subscribe(() => { runtime.refresh() })
      }, 'air-glass: locale changes')
      ctx.effect(() => {
        runtime.start()
        const onStorage = (event) => {
          if (event.key !== STORAGE_KEY) return
          // another tab changed the material: adopt it here too
          const stored = readStored()
          if (stored !== undefined) runtime.adopt(stored)
        }
        window.addEventListener('storage', onStorage)
        return () => {
          window.removeEventListener('storage', onStorage)
          runtime.dispose()
        }
      }, 'air-glass: material runtime')
      ctx.effect(() => wireSidebarFade(), 'air-glass: sidebar scroll fade')
      ctx.slots.inject('settings.general.item', () => ctx.slots.register({
        name: 'settings.general.item',
        id: 'air-glass',
        order: 11,
        locale: NS,
        inject: () => buildFace(runtime, setAppearance),
      }, SettingsRow))
    }

    return { inject: ['slots', 'locale', 'theme'], apply }
  },
})
