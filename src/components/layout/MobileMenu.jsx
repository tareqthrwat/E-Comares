import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'

const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Cart', to: '/cart' },
]

export default function MobileMenu({ open, onClose }) {
  return (
    <motion.div
      initial={false}
      animate={{
        height: open ? 'auto' : 0,
        opacity: open ? 1 : 0,
        marginTop: open ? 12 : 0,
      }}
      className="overflow-hidden md:hidden"
    >
      <div className="glass-panel space-y-2 px-4 py-4">
        {navigationLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            onClick={onClose}
            className={({ isActive }) =>
              `block rounded-2xl px-4 py-3 text-sm font-medium ${
                isActive
                  ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-zinc-600 hover:bg-zinc-950 hover:text-white dark:text-zinc-300 dark:hover:bg-zinc-100 dark:hover:text-zinc-950'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </motion.div>
  )
}
