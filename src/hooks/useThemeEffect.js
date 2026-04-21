import { useEffect } from 'react'
import { selectTheme, useThemeStore } from '../store/useThemeStore'

export default function useThemeEffect() {
  const theme = useThemeStore(selectTheme)
  const initializeTheme = useThemeStore((state) => state.initializeTheme)

  useEffect(() => {
    initializeTheme()
  }, [initializeTheme])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.body.classList.toggle('dark', theme === 'dark')
  }, [theme])
}
