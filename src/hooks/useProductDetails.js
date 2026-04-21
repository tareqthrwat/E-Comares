import { useCallback, useMemo } from 'react'
import useFetch from './useFetch'
import { productApi } from '../services/api'

export default function useProductDetails(productId) {
  const fetchProductData = useCallback(
    () => Promise.all([productApi.getProductById(productId), productApi.getProducts()]),
    [productId],
  )

  const { data, loading, error } = useFetch(fetchProductData, [fetchProductData])

  return useMemo(() => {
    const product = data?.[0] ?? null
    const allProducts = data?.[1] ?? []
    const relatedProducts = product
      ? allProducts
          .filter(
            (relatedProduct) =>
              relatedProduct.category === product.category &&
              relatedProduct.id !== product.id,
          )
          .slice(0, 4)
      : []

    return {
      product,
      relatedProducts,
      loading,
      error,
    }
  }, [data, error, loading])
}
