import { useState, useEffect } from 'react'

export function useActiveSection(sectionIds) {
  const [active, setActive] = useState(sectionIds[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id
            setActive(id.charAt(0).toUpperCase() + id.slice(1))
          }
        })
      },
      { threshold: 0.4 }
    )

    sectionIds.forEach(id => {
      const el = document.getElementById(id.toLowerCase())
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return [active, setActive]
}
