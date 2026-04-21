import { Menu, ShoppingBag, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { selectCartItemCount, useCartStore } from '../../store/useCartStore'
import Container from '../ui/Container'
import MobileMenu from './MobileMenu'
import ThemeToggle from './ThemeToggle'

const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
]

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const itemCount = useCartStore(selectCartItemCount)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <Container className="pt-4">
        <div className="glass-panel px-4 py-3 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <Link
              to="/"
              className="font-serif text-2xl font-semibold tracking-[0.18em] text-zinc-950 dark:text-white"
            >
              PRAND
            </Link>

            <nav className="hidden items-center gap-8 md:flex">
              {navigationLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm font-medium ${
                      isActive
                        ? 'text-zinc-950 dark:text-white'
                        : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <ThemeToggle />

              <Link
                to="/cart"
                className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white/70 text-zinc-700 transition-colors duration-300 hover:border-zinc-950 hover:text-zinc-950 dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-100 dark:hover:border-zinc-400 dark:hover:text-white"
              >
                <ShoppingBag size={18} />
                <span className="absolute -right-1 -top-1 inline-flex min-h-5 min-w-5 items-center justify-center rounded-full bg-zinc-950 px-1.5 text-[10px] font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950">
                  {itemCount}
                </span>
              </Link>

              <button
                onClick={() => setIsMobileMenuOpen((currentValue) => !currentValue)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white/70 text-zinc-700 md:hidden dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-100"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          <MobileMenu
            open={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          />
        </div>
      </Container>
    </header>
  )
}
