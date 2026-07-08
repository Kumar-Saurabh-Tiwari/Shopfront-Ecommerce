import { useCallback, useEffect, useState } from 'react'
import type { Product } from '../types/product'
import { fetchProducts } from '../services/productService'

interface UseProductsResult {
  products: Product[]
  isLoading: boolean
  error: string | null
  retry: () => void
}

export function useProducts(): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)

  const load = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await fetchProducts()
      setProducts(data)
    } catch (err) {
      setError('Something went wrong while loading products.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load, attempt])

  const retry = () => setAttempt((prev) => prev + 1)

  return { products, isLoading, error, retry }
}
