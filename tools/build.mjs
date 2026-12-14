// Generate the installable client module from src/theme.css.
//
// The Web shell's token and component stylesheets are mounted by the client
// module loader *after* this plugin's own <style> element, so every selector is
// raised one specificity step with an `html[data-dsh-air-glass]` prefix. The
// client module sets that attribute on <html> while the theme is active.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const PREFIX = 'html[data-dsh-air-glass] '
const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '')

function raiseSelector(selector) {
  const s = selector.trim()
  if (!s) return s
  if (s.startsWith('html[data-dsh-air-glass]')) return s
  if (s.startsWith('html')) return s.replace(/^html/, 'html[data-dsh-air-glass]')
  return PREFIX + s
}

function raiseRuleList(css) {
  let i = 0
  const parts = []
  while (i < css.length) {
    const brace = css.indexOf('{', i)
    if (brace < 0) { parts.push(css.slice(i)); break }
    const prelude = css.slice(i, brace).trim()
    let depth = 0
    let j = brace
    for (; j < css.length; j++) {
      if (css[j] === '{') depth += 1
      else if (css[j] === '}') { depth -= 1; if (depth === 0) break }
    }
    const body = css.slice(brace + 1, j)
    if (prelude.startsWith('@')) {
      parts.push(`${prelude} {\n${raiseRuleList(body)}\n}`)
    } else {
      const raised = prelude.split(',').map(raiseSelector).join(',\n  ')
      parts.push(`${raised} {\n${body.trim()}\n}`)
    }
    i = j + 1
  }
  return parts.join('\n\n')
}

const css = readFileSync(join(root, 'src/theme.css'), 'utf8')
const template = readFileSync(join(root, 'src/client-template.js'), 'utf8')
const generated = raiseRuleList(stripComments(css)).trim() + '\n'
const output = template.replace('__AIR_GLASS_CSS__', JSON.stringify(generated))
writeFileSync(join(root, 'client.js'), output)
console.log(`client.js written (${output.length} bytes, ${generated.length} css bytes)`)
