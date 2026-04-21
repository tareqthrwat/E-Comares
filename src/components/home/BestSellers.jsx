import Container from '../ui/Container'
import SectionTitle from '../ui/SectionTitle'
import ProductGrid from '../product/ProductGrid'
import ProductSkeletonGrid from '../shop/ProductSkeletonGrid'

export default function BestSellers({ products, loading }) {
  return (
    <section className="mt-20">
      <Container>
        <SectionTitle
          eyebrow="Best sellers"
          title="Most-loved pieces, elevated by motion."
          description="Animated product cards and thoughtful spacing help the catalog feel premium instead of crowded."
        />
        <div className="mt-10">
          {loading ? <ProductSkeletonGrid count={4} columns="xl:grid-cols-4" /> : <ProductGrid products={products} />}
        </div>
      </Container>
    </section>
  )
}
