import { Camera, Send, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../ui/Container'
import Input from '../ui/Input'
import Button from '../ui/Button'

export default function Footer() {
  return (
    <footer className="relative z-10 mt-20 pb-10 pt-16">
      <Container>
        <div className="glass-panel grid gap-10 px-6 py-10 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:px-10">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-zinc-500 dark:text-zinc-400">
              Prand Studio
            </p>
            <h2 className="font-serif text-3xl font-semibold text-zinc-950 dark:text-white">
              Modern commerce with elegant motion and polished product storytelling.
            </h2>
            <p className="max-w-xl text-sm leading-7 text-zinc-600 dark:text-zinc-300">
              This structure is designed for scale: reusable UI primitives, focused feature components, and clear data boundaries.
            </p>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-semibold text-zinc-950 dark:text-white">Explore</p>
            <div className="flex flex-col gap-3 text-sm text-zinc-600 dark:text-zinc-300">
              <Link to="/">Home</Link>
              <Link to="/shop">Shop</Link>
              <Link to="/cart">Cart</Link>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-semibold text-zinc-950 dark:text-white">Newsletter</p>
            <div className="flex gap-3">
              <Input placeholder="Your email" type="email" />
              <Button className="shrink-0">Join</Button>
            </div>
            <div className="flex gap-3 text-zinc-600 dark:text-zinc-300">
              {[Camera, Sparkles, Send].map((Icon, index) => (
                <span
                  key={index}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 bg-white/70 dark:border-zinc-700 dark:bg-zinc-900/75"
                >
                  <Icon size={18} />
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}
