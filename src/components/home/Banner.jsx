import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../ui/Container'
import Button from '../ui/Button'

export default function Banner() {
  return (
    <section className="mt-20">
      <Container>
        <div className="relative overflow-hidden rounded-[2.25rem] bg-zinc-950 px-6 py-10 text-white sm:px-10 lg:px-14 lg:py-14">
          <div className="absolute right-0 top-0 h-52 w-52 translate-x-1/4 -translate-y-1/4 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-52 w-52 -translate-x-1/4 translate-y-1/4 rounded-full bg-[#b88b4a]/30 blur-3xl" />
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/60">
                Private sale
              </p>
              <h2 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">
                Enjoy up to 30% off selected premium essentials this week.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
                A considered edit of standout pieces with fluid drape, crisp texture, and understated finishing details.
              </p>
            </div>
            <Link to="/shop">
              <Button className="bg-white text-white hover:bg-zinc-200">
                Shop the Sale
                <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
