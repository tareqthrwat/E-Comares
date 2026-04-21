import { useCallback, useMemo } from 'react'
import useFetch from './useFetch'
import { productApi } from '../services/api'

export default function useProductCatalog() {
  const fetchCatalog = useCallback(
    () => Promise.all([productApi.getProducts(), productApi.getCategories()]),
    [],
  )

  const { data, loading, error } = useFetch(fetchCatalog, [fetchCatalog])

  return useMemo(
    () => ({
      products: data?.[0] ?? [],
      categories: data?.[1] ?? [],
      loading,
      error,
    }),
    [data, error, loading],
  )
}
