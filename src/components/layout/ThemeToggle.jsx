import { motion } from 'framer-motion'
import { Moon, Sun } from 'lucide-react'
import { selectTheme, useThemeStore } from '../../store/useThemeStore'

export default function ThemeToggle() {
  const theme = useThemeStore(selectTheme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const isDarkTheme = theme === 'dark'

  return (
    <motion.button
      whileTap={{ scale: 0.94 }}
      onClick={toggleTheme}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white/70 text-zinc-700 transition-colors duration-300 hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-100 dark:hover:border-zinc-400 dark:hover:text-white"
      aria-label={`Switch to ${isDarkTheme ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDarkTheme ? 'light' : 'dark'} mode`}
    >
      <motion.span
        key={theme}
        initial={{ opacity: 0, rotate: -25, scale: 0.7 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        transition={{ duration: 0.25 }}
      >
        {isDarkTheme ? <Sun size={18} /> : <Moon size={18} />}
      </motion.span>
    </motion.button>
  )
}
