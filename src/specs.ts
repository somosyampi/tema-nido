export type Specs = { rows: [string, string][]; notes: string[] }

const PAIR = /^(\p{L}[^:]{0,39}?)\s*:\s*(?!\/\/)(.+)$/u
const TABLE = /<table\b[\s\S]*?<\/table>/gi

// `plain` vem de fora porque o Node não roda, no teste, o TypeScript do store-components em node_modules.
export function specs(html: string | null, plain: (html: string) => string): Specs | null {
  if (!html) return null
  const cells = [...html.matchAll(TABLE)].flatMap(([table]) =>
    [...table.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map(([, row]) => [...row.matchAll(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/gi)].map(([, cell]) => plain(cell)).filter(Boolean)),
  )
  const rows = cells.flatMap((row) => (row.length === 2 ? [row as [string, string]] : []))
  const loose = cells.flatMap((row) => (row.length === 2 || !row.length ? [] : [row.join(' ')]))
  const parts = html
    .replace(TABLE, '\n')
    .split(/<br\s*\/?>|<\/(?:p|li|div|h[1-6]|dd)>|\n/i)
    .map(plain)
    .filter(Boolean)
  const pairs = parts.flatMap((part) => {
    const match = part.match(PAIR)
    return match ? [[match[1], match[2]] as [string, string]] : []
  })
  if (rows.length + pairs.length < 2) return null
  return { rows: [...rows, ...pairs], notes: [...loose, ...parts.filter((part) => !PAIR.test(part))] }
}
