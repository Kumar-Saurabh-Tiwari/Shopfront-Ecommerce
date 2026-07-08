import { useProducts } from '../../hooks/useProducts'
import ProductCard from '../../components/product/ProductCard'
import LoadingSkeleton from '../../components/common/LoadingSkeleton'
import EmptyState from '../../components/common/EmptyState'
import Button from '../../components/common/Button'
import styles from './Home.module.scss'

export default function Home() {
  const { products, isLoading, error, retry } = useProducts()

  if (error) {
    return (
      <div className="container">
        <EmptyState
          title="Couldn't load products"
          description={error}
          action={<Button onClick={retry}>Retry</Button>}
        />
      </div>
    )
  }

  return (
    <div className="container">
      <h1 className={styles.heading}>All Products</h1>

      <div className={styles.grid}>
        {isLoading
          ? Array.from({ length: 8 }).map((_, index) => (
              <LoadingSkeleton key={index} variant="card" />
            ))
          : products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  )
}
