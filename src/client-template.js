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
    const CSS = __AIR_GLASS_CSS__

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
