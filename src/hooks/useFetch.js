import { useEffect, useState } from 'react'

export default function useFetch(fetcher, dependencies = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    const run = async () => {
      try {
        setLoading(true)
        const result = await fetcher()

        if (!isMounted) return
        setData(result)
        setError('')
      } catch (err) {
        if (!isMounted) return
        setError(err.message || 'Something went wrong.')
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    run()

    return () => {
      isMounted = false
    }
  }, dependencies)

  return { data, loading, error }
}
