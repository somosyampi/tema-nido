const circle = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`

export const ROOM_ICONS: Record<string, string[]> = {
  sofa: ['M5 10V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5V10', 'M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v3.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5Z', 'M5.5 18v1.5M18.5 18v1.5'],
  bed: ['M3 6v13', 'M3 16h18v3', 'M3 12h4a1.5 1.5 0 0 0 0-3H3', 'M10 16v-4h8a3 3 0 0 1 3 3v1'],
  kitchen: ['M5 10h14v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z', 'M3 10h2M19 10h2', 'M10 7c0-1.2 1-1.3 1-2.5M13.5 7c0-1.2 1-1.3 1-2.5'],
  bath: ['M3 12h18v1.5a5.5 5.5 0 0 1-5.5 5.5h-7A5.5 5.5 0 0 1 3 13.5Z', 'M6 12V6.5a2.5 2.5 0 0 1 4.9-.7', 'M6.5 19 5.5 21M17.5 19l1 2'],
  dining: ['M3 10h12', 'M5 10v10M13 10v10', 'M18 4v16', 'M18 13h3v7', 'M7 10V7h4v3'],
  office: ['M3 11h18', 'M5 11v9M19 11v9', 'M13 11v5h6', 'M15.5 13.5h1', 'M7 11V5h6v6'],
  garden: ['M12 21v-8', 'M12 13c0-4 3-7 7-7 0 4-3 7-7 7Z', 'M12 15.5C12 12.5 9.5 10 6 10c0 3.5 2.5 5.5 6 5.5Z', 'M8 21h8'],
  decor: ['M8 3h8l3 7H5Z', 'M12 10v9', 'M8 21h8', 'M12 13.5h3'],
  home: ['M4 10.5 12 4l8 6.5', 'M6 9v11h12V9', 'M10 20v-5h4v5'],
}

export const PERK_ICONS: Record<string, string[]> = {
  calendar: ['M4 6.5h16V20H4Z', 'M4 10.5h16', 'M8 4v4M16 4v4', 'M8 14h2M14 14h2M8 17h2'],
  tools: ['M15 4.5a4 4 0 0 0-4.8 5.3l-5.7 5.7a2.1 2.1 0 0 0 3 3l5.7-5.7A4 4 0 0 0 18.5 8L16 10.5l-2.5-.5-.5-2.5Z'],
  truck: ['M3 5.5h11v10H3Z', 'M14 8.5h3.6L21 12v3.5h-7', circle(7, 17.5, 1.5), circle(17, 17.5, 1.5)],
  ruler: ['M4 15 15 4l5 5L9 20Z', 'M7.5 11.5 9 13M10.5 8.5 12 10M13.5 5.5 15 7'],
  refresh: ['M20 11a8 8 0 0 0-14.5-4.5L4 8', 'M4 4v4h4', 'M4 13a8 8 0 0 0 14.5 4.5L20 16', 'M20 20v-4h-4'],
  card: ['M3 6h18v12H3Z', 'M3 10h18', 'M7 15h4'],
  pix: ['M12 3 21 12l-9 9-9-9Z', 'M8 8l4 4 4-4M8 16l4-4 4 4'],
  shield: ['M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6Z', 'M9 12l2 2 4-4'],
  leaf: ['M5 19c0-8 5-13 14-14 0 9-5 14-13 14Z', 'M5 19l7-7'],
  box: ['M12 3l8 4.5v9L12 21l-8-4.5v-9Z', 'M4 7.5l8 4.5 8-4.5', 'M12 12v9'],
  chat: ['M5 5h14v10H9l-4 4Z', 'M9 9.5h6M9 12h4'],
  star: ['M12 4l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8Z'],
  gift: ['M4 10h16v10H4Z', 'M3 7h18v3H3Z', 'M12 7v13', 'M12 7c-1.5-3-5-3-5-1s3 1 5 1ZM12 7c1.5-3 5-3 5-1s-3 1-5 1Z'],
}

const ICONS: Record<string, string[]> = { ...ROOM_ICONS, ...PERK_ICONS, arrow: ['M5 12h14', 'M13 6l6 6-6 6'], plus: ['M12 5v14M5 12h14'], lock: ['M6 11h12v9H6Z', 'M9 11V8a3 3 0 0 1 6 0v3'], check: ['M5 12.5l4.5 4.5L19 7.5'] }

export function Icon({ name, className = 'icon' }: { name: string; className?: string }) {
  const paths = ICONS[name]
  if (!paths) return null

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
