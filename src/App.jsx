import useThemeEffect from './hooks/useThemeEffect'
import AppRouter from './routes/AppRouter'

export default function App() {
  useThemeEffect()

  return <AppRouter />
}
