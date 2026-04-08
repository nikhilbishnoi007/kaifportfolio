import { useEffect, useMemo, useState } from 'react'

export function useActiveSection(sectionIds: string[]) {
  const defaultId = sectionIds[0] ?? ''
  const [activeId, setActiveId] = useState(defaultId)

  const idsKey = useMemo(() => sectionIds.join('|'), [sectionIds])

  useEffect(() => {
    const elements = sectionIds
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!elements.length) return

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting && e.target instanceof HTMLElement)
        if (!visible.length) return

        visible.sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))
        const top = visible[0].target as HTMLElement
        setActiveId(top.id)
      },
      {
        root: null,
        threshold: [0.1, 0.2, 0.35, 0.5, 0.65],
        rootMargin: '-15% 0px -70% 0px',
      },
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [idsKey, sectionIds])

  return activeId
}

