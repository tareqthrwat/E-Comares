import { Autoplay, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import Container from '../ui/Container'
import SectionTitle from '../ui/SectionTitle'

const testimonials = [
  {
    quote:
      'The product presentation feels incredibly polished and the cart flow is wonderfully smooth on mobile.',
    name: 'Lena Ross',
    role: 'Creative Director',
  },
  {
    quote:
      'Every section has breathing room and clarity. It feels much closer to a premium brand site than a generic storefront.',
    name: 'Marc Ellis',
    role: 'Stylist',
  },
  {
    quote:
      'The architecture is clean, the product pages are reusable, and the overall experience feels intentional.',
    name: 'Nadia Cole',
    role: 'Retail Consultant',
  },
]

export default function Testimonials() {
 
  return (
    <section className="mt-20">
      <Container>
        <SectionTitle
          eyebrow="Testimonials"
          title="A storefront experience people actually enjoy using."
          description="Balanced motion, premium spacing, and a faster path from browsing to cart."
          align="center"
        />
        <div className="mt-10">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            spaceBetween={24}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 3 },
            }}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.name}>
                <article className="glass-panel h-full min-h-72 p-8">
                  <p className="font-serif text-3xl leading-tight text-zinc-950">
                    “{testimonial.quote}”
                  </p>
                  <div className="mt-8">
                    <p className="text-sm font-semibold text-zinc-950">{testimonial.name}</p>
                    <p className="text-sm text-zinc-500">{testimonial.role}</p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </section>
  )
}
