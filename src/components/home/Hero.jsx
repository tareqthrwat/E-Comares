import { ArrowRight, BadgeCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import Container from '../ui/Container'
import Button from '../ui/Button'

const slides = [
  {
    eyebrow: 'Spring / Summer 2026',
    title: 'Quiet luxury, tailored for the everyday.',
    description:
      'Refined silhouettes, premium textures, and elegant spacing inspired by modern brand storefronts.',
    image:
      'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    eyebrow: 'New arrivals',
    title: 'A premium edit with movement and softness.',
    description:
      'Discover elevated essentials presented with clean composition, subtle motion, and mobile-first responsiveness.',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    eyebrow: 'Signature collection',
    title: 'Designed to feel premium at every step.',
    description:
      'From hero sliders to product cards, each interaction is crafted to feel calm, polished, and intentional.',
    image:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80',
  },
]

export default function Hero() {
  return (
    <section>
      <Container>
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4200, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="overflow-hidden rounded-[2.25rem]"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.title}>
              <div className="relative min-h-[34rem] overflow-hidden rounded-[2.25rem]">
                <img src={slide.image} alt={slide.title} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(17,18,21,0.82),rgba(17,18,21,0.28),rgba(17,18,21,0.08))]" />

                <div className="relative z-10 flex min-h-[34rem] items-end px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
                  <div className="max-w-2xl">
                    <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/80 backdrop-blur-sm">
                      <Sparkles size={14} />
                      {slide.eyebrow}
                    </p>
                    <h1 className="max-w-xl font-serif text-5xl font-semibold leading-none text-white sm:text-6xl lg:text-7xl">
                      {slide.title}
                    </h1>
                    <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                      {slide.description}
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <Link to="/shop">
                        <Button className="bg-white text-zinc-950 hover:bg-zinc-100">
                          Explore Collection
                          <ArrowRight size={16} />
                        </Button>
                      </Link>
                      <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-3 text-sm text-white/85 backdrop-blur-sm">
                        <BadgeCheck size={16} />
                        Free shipping on orders over $120
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  )
}
