import Banner from '../components/home/Banner'
import BestSellers from '../components/home/BestSellers'
import Categories from '../components/home/Categories'
import FeaturedProducts from '../components/home/FeaturedProducts'
import Hero from '../components/home/Hero'
import Testimonials from '../components/home/Testimonials'
import PageTransition from '../components/ui/PageTransition'
import SectionTitle from '../components/ui/SectionTitle'
import StatusMessage from '../components/ui/StatusMessage'
import useProductCatalog from '../hooks/useProductCatalog'

export default function Home() {
  const { products, loading, error } = useProductCatalog()

  const bestSellers = [...products]
    .sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0))
    .slice(0, 4)

  const featuredProducts = products.slice(0, 8)

  return (
    <PageTransition className="pb-8">
      <Hero />
      <Categories />
      {error ? (
        <StatusMessage containerClassName="mt-20">
          <SectionTitle
            eyebrow="Error"
            title="Products could not be loaded."
            description={error}
          />
        </StatusMessage>
      ) : null}
      <BestSellers products={bestSellers} loading={loading} />
      <FeaturedProducts products={featuredProducts} loading={loading} />
      <Banner />
      <Testimonials />
    </PageTransition>
  )
}
