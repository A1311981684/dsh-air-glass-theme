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
    const PRESETS = ['air', 'frost', 'plain']
    const VIVIDNESS = ['subtle', 'normal', 'vivid']
    const DEFAULT_SETTINGS = Object.freeze({ enabled: true, preset: 'air', vividness: 'normal', motion: true })
    const CSS = __AIR_GLASS_CSS__

    const ZH = {
      title: '空气玻璃',
      description: '半透明玻璃面板、空气底色与墨色主操作。主题分明亮、暗黑两套，在这里直接选；预设和浓度只改材质与色调。关闭后恢复 DSH 原样。',
      enabled: '主题总开关',
      mode: '主题明暗',
      'mode.light': '明亮',
      'mode.dark': '暗黑',
      preset: '预设',
      vividness: '浓度',
      motion: '动效',
      on: '开',
      off: '关',
      'preset.air': '空气',
      'preset.frost': '霜白',
      'preset.plain': '素白',
      'vividness.subtle': '淡',
      'vividness.normal': '中',
      'vividness.vivid': '浓',
      'status.local': '明暗会同步到上方「外观」设置；其余选项保存在本机浏览器',
    }

    const EN = {
      title: 'Air Glass',
      description: 'Translucent glass panels, a pale air backdrop and ink primary actions. The theme comes in two sets — Light and Dark — chosen here; presets and strength only change material and tone. Turning it off restores DSH.',
      enabled: 'Theme switch',
      mode: 'Light / dark',
      'mode.light': 'Light',
      'mode.dark': 'Dark',
      preset: 'Preset',
      vividness: 'Strength',
      motion: 'Motion',
      on: 'On',
      off: 'Off',
      'preset.air': 'Air',
      'preset.frost': 'Frost',
      'preset.plain': 'Plain',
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
      if (PRESETS.includes(input.preset)) next.preset = input.preset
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

    const ATTRIBUTES = ['data-dsh-air-glass', 'data-ag-preset', 'data-ag-vivid', 'data-ag-motion']

    function applyAttributes(settings) {
      const root = document.documentElement
      if (!settings.enabled) {
        for (const name of ATTRIBUTES) root.removeAttribute(name)
        return
      }
      root.setAttribute('data-dsh-air-glass', '')
      root.setAttribute('data-ag-preset', settings.preset)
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
          h('span', { style: S.label }, t('mode')),
          h('div', { style: S.options }, ['light', 'dark'].map(mode =>
            h('button', {
              key: mode,
              type: 'button',
              'aria-pressed': (mode === 'dark') === darkAppearance,
              onClick: () => { if (typeof props.setAppearance === 'function') props.setAppearance(mode) },
              style: pillStyle((mode === 'dark') === darkAppearance),
            }, t(`mode.${mode}`)))),
        ),
        h('div', { style: S.row },
          h('span', { style: S.label }, t('preset')),
          h('div', { style: S.options }, PRESETS.map(id =>
            h('button', {
              key: id,
              type: 'button',
              'aria-pressed': settings.preset === id,
              onClick: () => { props.setPreset(id) },
              style: pillStyle(settings.preset === id),
            }, t(`preset.${id}`)))),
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
        setPreset: value => { update({ preset: value }) },
        setVividness: value => { update({ vividness: value }) },
        setMotion: value => { update({ motion: Boolean(value) }) },
      }
    }

    function buildFace(runtime, setAppearance) {
      return {
        getSnapshot: runtime.getSnapshot,
        subscribe: runtime.subscribe,
        setEnabled: runtime.setEnabled,
        setPreset: runtime.setPreset,
        setVividness: runtime.setVividness,
        setMotion: runtime.setMotion,
        setAppearance,
      }
    }

    function apply(ctx) {
      const runtime = createStore()
      // The row owns the Light/Dark choice and writes it through DSH's own
      // Appearance service, so the two theme sets stay in sync with the rest of
      // the app instead of duplicating an appearance flag.
      const setAppearance = (mode) => {
        try {
          if (mode === 'light' || mode === 'dark') ctx.theme?.setTheme?.(mode)
        } catch {
          // keep the material change even if the appearance service is absent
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
