'use client'

import { useEffect, useRef, useState } from 'react'

const arrow = (d: string) => (
  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

// ponytail: as setas não sabem se o carrossel chegou ao fim; para apagá-las nas pontas, ouça o scroll do trilho.
export function RailButtons() {
  const here = useRef<HTMLSpanElement>(null)
  const [ready, setReady] = useState(false)
  // Sem JavaScript, o trilho ainda rola com o dedo e o trackpad: as setas só aparecem quando funcionam.
  useEffect(() => setReady(true), [])

  const move = (direction: number) => {
    const rail = here.current?.closest('section')?.querySelector<HTMLElement>('.rail')
    rail?.scrollBy({ left: direction * rail.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <span ref={here} className="rail-buttons">
      {ready && (
        <>
          <button className="icon-button" aria-label="Anterior" onClick={() => move(-1)}>
            {arrow('M19 12H5M11 6l-6 6 6 6')}
          </button>
          <button className="icon-button" aria-label="Próximo" onClick={() => move(1)}>
            {arrow('M5 12h14M13 6l6 6-6 6')}
          </button>
        </>
      )}
    </span>
  )
}
