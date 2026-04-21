import Container from '../ui/Container'
import SectionTitle from '../ui/SectionTitle'
import ProductGrid from '../product/ProductGrid'
import ProductSkeletonGrid from '../shop/ProductSkeletonGrid'

export default function FeaturedProducts({ products, loading }) {
  return (
    <section className="mt-20">
      <Container>
        <SectionTitle
          eyebrow="Featured products"
          title="Premium staples with a clean merchandising rhythm."
          description="Balanced sizing, polished typography, and clear product hierarchy built for scale."
          align="center"
        />
        <div className="mt-10">
          {loading ? <ProductSkeletonGrid count={8} columns="xl:grid-cols-4" /> : <ProductGrid products={products} />}
        </div>
      </Container>
    </section>
  )
}
