import { useEffect, useMemo, useState } from 'react'
import ProductGrid from '../components/product/ProductGrid'
import Filters from '../components/shop/Filters'
import Pagination from '../components/shop/Pagination'
import ProductSkeletonGrid from '../components/shop/ProductSkeletonGrid'
import SortBar from '../components/shop/SortBar'
import Container from '../components/ui/Container'
import PageTransition from '../components/ui/PageTransition'
import SectionTitle from '../components/ui/SectionTitle'
import useProductCatalog from '../hooks/useProductCatalog'

const PRODUCTS_PER_PAGE = 6

function matchesPriceFilter(product, priceFilter) {
  if (priceFilter === 'under-50') return product.price < 50
  if (priceFilter === '50-100') return product.price >= 50 && product.price <= 100
  if (priceFilter === '100-plus') return product.price > 100
  return true
}

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedPriceRange, setSelectedPriceRange] = useState('all')
  const [sortBy, setSortBy] = useState('popular')
  const [currentPage, setCurrentPage] = useState(1)
  const { products, categories, loading, error } = useProductCatalog()

  const filteredProducts = useMemo(() => {
    const filteredCatalog = products
      .filter((product) =>
        selectedCategory === 'all' ? true : product.category === selectedCategory,
      )
      .filter((product) => matchesPriceFilter(product, selectedPriceRange))

    if (sortBy === 'price-asc') {
      return [...filteredCatalog].sort((leftProduct, rightProduct) => leftProduct.price - rightProduct.price)
    }

    if (sortBy === 'price-desc') {
      return [...filteredCatalog].sort((leftProduct, rightProduct) => rightProduct.price - leftProduct.price)
    }

    return [...filteredCatalog].sort(
      (leftProduct, rightProduct) =>
        (rightProduct.rating?.count ?? 0) - (leftProduct.rating?.count ?? 0),
    )
  }, [products, selectedCategory, selectedPriceRange, sortBy])

  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory, selectedPriceRange, sortBy])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE))
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE,
  )

  return (
    <PageTransition>
      <Container>
        <SectionTitle
          eyebrow="Shop"
          title="A premium catalog with reusable filtering and product modules."
          description="Filters, sorting, pagination, and product presentation are intentionally separated to keep the architecture maintainable."
        />

        <div className="mt-10 grid gap-8 xl:grid-cols-[18rem_minmax(0,1fr)]">
          <Filters
            categories={categories}
            selectedCategory={selectedCategory}
            selectedPrice={selectedPriceRange}
            onCategoryChange={setSelectedCategory}
            onPriceChange={setSelectedPriceRange}
          />

          <div>
            <SortBar
              sortBy={sortBy}
              onSortChange={setSortBy}
              count={filteredProducts.length}
            />

            {error ? (
              <div className="mt-6 rounded-[2rem] border border-rose-200 bg-rose-50 px-6 py-5 text-sm text-rose-700">
                {error}
              </div>
            ) : null}

            <div className="mt-6">
              {loading ? (
                <ProductSkeletonGrid count={PRODUCTS_PER_PAGE} columns="2xl:grid-cols-3" />
              ) : paginatedProducts.length ? (
                <ProductGrid products={paginatedProducts} className="2xl:grid-cols-3" />
              ) : (
                <div className="rounded-[2rem] border border-dashed border-zinc-300 px-6 py-14 text-center text-sm text-zinc-500">
                  No products match this filter combination yet.
                </div>
              )}
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </Container>
    </PageTransition>
  )
}
