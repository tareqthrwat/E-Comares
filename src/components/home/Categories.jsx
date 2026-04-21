import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Container from '../ui/Container'
import SectionTitle from '../ui/SectionTitle'

const items = [
  {
    name: 'Men',
    description: 'Tailored outerwear, premium basics, and modern utility.',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Women',
    description: 'Refined essentials with softness, structure, and polish.',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Kids',
    description: 'Playful premium comfort in effortless silhouettes.',
    image:
      'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=900&q=80',
  },
]

export default function Categories() {
  return (
    <section className="mt-20">
      <Container>
        <SectionTitle
          eyebrow="Collections"
          title="Curated for every wardrobe."
          description="Three focused worlds shaped with elegant color, clean styling, and premium presentation."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((item) => (
            <article key={item.name} className="group relative overflow-hidden rounded-[2rem]">
              <img src={item.image} alt={item.name} className="h-[25rem] w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(17,18,21,0.78))]" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="rounded-[1.75rem] border border-white/10 bg-white/10 p-5 backdrop-blur-md">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-3xl font-semibold">{item.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-white/75">{item.description}</p>
                    </div>
                    <Link to="/shop" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-zinc-950">
                      <ArrowUpRight size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
