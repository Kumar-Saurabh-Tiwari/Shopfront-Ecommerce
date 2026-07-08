import { useEffect, useMemo, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import type { Product, ColorOption } from '../../types/product'
import { fetchProductById } from '../../services/productService'
import { simulateAddToCart } from '../../services/cartService'
import { generateVariants } from '../../utils/variantGenerator'
import { useCart } from '../../hooks/useCart'
import ProductGallery from '../../components/product/ProductGallery'
import VariantSelector from '../../components/product/VariantSelector'
import QuantitySelector from '../../components/product/QuantitySelector'
import Price from '../../components/product/Price'
import Button from '../../components/common/Button'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import EmptyState from '../../components/common/EmptyState'
import styles from './ProductPage.module.scss'

export default function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const [searchParams, setSearchParams] = useSearchParams()

  const [product, setProduct] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [quantity, setQuantity] = useState(1)
  const [addState, setAddState] = useState<'idle' | 'loading' | 'error' | 'success'>('idle')

  const { addItem } = useCart()

  useEffect(() => {
    if (!id) return

    let cancelled = false
    setIsLoading(true)
    setError(null)

    fetchProductById(id)
      .then((data) => {
        if (!cancelled) setProduct(data)
      })
      .catch(() => {
        if (!cancelled) setError('Could not load this product.')
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [id])

  const variants = useMemo(() => {
    if (!product) return null
    return generateVariants(product.id, product.price)
  }, [product])

  const selectedColor = (searchParams.get('color') as ColorOption) || variants?.colors[0] || 'black'
  const selectedSize = searchParams.get('size') || variants?.sizes.find((s) => s.level !== 'sold-out')?.size || 's'

  const currentSizeStock = variants?.sizes.find((s) => s.size === selectedSize)

  useEffect(() => {
    // Clamp quantity whenever size changes so it never exceeds new stock.
    if (currentSizeStock) {
      setQuantity((prev) => Math.min(prev, Math.max(1, currentSizeStock.quantity)))
    }
  }, [currentSizeStock?.quantity])

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams)
    next.set(key, value)
    setSearchParams(next, { replace: true })
  }

  const handleAddToCart = async () => {
    if (!product || !variants || !currentSizeStock || currentSizeStock.level === 'sold-out') return

    setAddState('loading')
    try {
      await simulateAddToCart()
      addItem({
        productId: product.id,
        title: product.title,
        image: product.image,
        unitPrice: variants.onSale ? (variants.salePrice as number) : product.price,
        color: selectedColor,
        size: selectedSize as any,
        quantity,
      })
      setAddState('success')
    } catch {
      setAddState('error')
    }
  }

  if (isLoading) {
    return (
      <div className={`container ${styles.page}`}>
        <LoadingSkeleton variant="card" />
        <div className={styles.detailsSkeleton}>
          <LoadingSkeleton variant="text" />
          <LoadingSkeleton variant="text" />
          <LoadingSkeleton variant="text" />
        </div>
      </div>
    )
  }

  if (error || !product || !variants) {
    return (
      <div className="container">
        <EmptyState title="Product unavailable" description={error ?? 'This product could not be found.'} />
      </div>
    )
  }

  const isSoldOut = currentSizeStock?.level === 'sold-out'

  return (
    <div className={`container ${styles.page}`}>
      <ProductGallery images={[product.image, product.image, product.image]} title={product.title} />

      <div className={styles.details}>
        <p className={styles.category}>{product.category}</p>
        <h1 className={styles.title}>{product.title}</h1>

        <Price price={product.price} salePrice={variants.onSale ? variants.salePrice : null} />

        <p className={styles.description}>{product.description}</p>

        <VariantSelector
          colors={variants.colors}
          sizes={variants.sizes}
          selectedColor={selectedColor}
          selectedSize={selectedSize}
          onColorChange={(color) => updateParam('color', color)}
          onSizeChange={(size) => updateParam('size', size)}
        />

        <div className={styles.quantityRow}>
          <span className={styles.label}>Quantity</span>
          <QuantitySelector
            quantity={quantity}
            max={Math.max(1, currentSizeStock?.quantity ?? 1)}
            onChange={setQuantity}
          />
        </div>

        <Button
          onClick={handleAddToCart}
          disabled={isSoldOut}
          isLoading={addState === 'loading'}
        >
          {isSoldOut ? 'Sold Out' : 'Add to Cart'}
        </Button>

        {addState === 'error' && (
          <p className={styles.errorMessage}>Unable to add item. Please try again.</p>
        )}
        {addState === 'success' && <p className={styles.successMessage}>Added to cart.</p>}
      </div>
    </div>
  )
}
