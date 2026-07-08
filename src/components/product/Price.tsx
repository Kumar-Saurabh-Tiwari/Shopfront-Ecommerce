import { formatPrice } from '../../utils/formatPrice'
import styles from './Price.module.scss'

interface PriceProps {
  price: number
  salePrice?: number | null
}

export default function Price({ price, salePrice }: PriceProps) {
  const isOnSale = typeof salePrice === 'number'

  return (
    <div className={styles.priceRow}>
      {isOnSale ? (
        <>
          <span className={styles.original}>{formatPrice(price)}</span>
          <span className={styles.sale}>{formatPrice(salePrice as number)}</span>
        </>
      ) : (
        <span className={styles.current}>{formatPrice(price)}</span>
      )}
    </div>
  )
}
