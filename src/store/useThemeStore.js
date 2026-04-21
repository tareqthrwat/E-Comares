import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

const THEME_STORAGE_KEY = 'prand-theme'

const getSystemTheme = () => {
  if (typeof window === 'undefined') {
    return 'light'
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

export const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'light',
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'dark' ? 'light' : 'dark',
        })),
      initializeTheme: () => {
        if (typeof window === 'undefined') {
          return
        }

        const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)

        if (!storedTheme) {
          set({ theme: getSystemTheme() })
        }
      },
    }),
    {
      name: THEME_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ theme: state.theme }),
    },
  ),
)

export const selectTheme = (state) => state.theme
