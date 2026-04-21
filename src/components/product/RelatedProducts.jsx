import Container from '../ui/Container'
import SectionTitle from '../ui/SectionTitle'
import ProductGrid from './ProductGrid'

export default function RelatedProducts({ products }) {
  if (!products.length) return null

  return (
    <section className="mt-20">
      <Container>
        <SectionTitle
          eyebrow="Related products"
          title="More pieces from the same mood."
          description="A focused product row keeps discovery clean and visually calm."
        />
        <div className="mt-10">
          <ProductGrid products={products} />
        </div>
      </Container>
    </section>
  )
}
