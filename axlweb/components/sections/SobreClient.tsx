'use client'
// src/components/sections/SobreClient.tsx
// Responsável pelo scroll reveal na página /sobre.
// É um client component mínimo — sem estado, só efeitos de animação.
import { useEffect } from 'react'

export default function SobreClient() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      '.sobre-reveal'
    )

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('visible'), i * 70)
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.08 }
    )

    targets.forEach((el) => {
      el.classList.add('reveal')
      obs.observe(el)
    })

    return () => obs.disconnect()
  }, [])

  return null
}
