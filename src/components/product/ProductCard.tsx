import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../../types/product'
import { generateVariants } from '../../utils/variantGenerator'
import { simulateAddToCart } from '../../services/cartService'
import { useCart } from '../../hooks/useCart'
import Price from './Price'
import Badge from '../common/Badge'
import styles from './ProductCard.module.scss'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const [isAdding, setIsAdding] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const variants = generateVariants(product.id, product.price)
  const firstAvailableSize = variants.sizes.find((s) => s.level !== 'sold-out')

  const handleQuickAdd = async () => {
    if (!firstAvailableSize) return

    setIsAdding(true)
    setError(null)

    try {
      await simulateAddToCart()
      addItem({
        productId: product.id,
        title: product.title,
        image: product.image,
        unitPrice: variants.onSale ? (variants.salePrice as number) : product.price,
        color: variants.colors[0],
        size: firstAvailableSize.size,
        quantity: 1,
      })
    } catch (err) {
      setError('Unable to add item. Please try again.')
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div className={styles.card}>
      <Link to={`/product/${product.id}`} className={styles.imageLink}>
        <img src={product.image} alt={product.title} className={styles.image} />
        {variants.onSale && (
          <span className={styles.saleTag}>
            <Badge tone="danger">Sale</Badge>
          </span>
        )}
      </Link>

      <Link to={`/product/${product.id}`} className={styles.title}>
        {product.title}
      </Link>

      <Price price={product.price} salePrice={variants.onSale ? variants.salePrice : null} />

      <button
        type="button"
        className={styles.quickAdd}
        onClick={handleQuickAdd}
        disabled={!firstAvailableSize || isAdding}
      >
        {isAdding ? 'Adding...' : !firstAvailableSize ? 'Sold out' : 'Quick Add'}
      </button>

      {error && <p className={styles.error}>{error}</p>}
    </div>
  )
}
