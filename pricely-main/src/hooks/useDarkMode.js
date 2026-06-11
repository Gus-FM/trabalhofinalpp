import { useState, useEffect } from 'react'

export function useDarkMode() {
  const [dark, setDark] = useState(() => {
    if (typeof window === 'undefined') return false
    return localStorage.getItem('pricely-theme') === 'dark' ||
      (!localStorage.getItem('pricely-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
      localStorage.setItem('pricely-theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('pricely-theme', 'light')
    }
  }, [dark])

  return [dark, setDark]
}
