import type { CartItem } from '../../types/cart'
import { formatPrice } from '../../utils/formatPrice'
import QuantitySelector from '../product/QuantitySelector'
import styles from './CartLineItem.module.scss'

interface CartLineItemProps {
  item: CartItem
  onQuantityChange: (quantity: number) => void
  onRemove: () => void
}

export default function CartLineItem({ item, onQuantityChange, onRemove }: CartLineItemProps) {
  return (
    <div className={styles.lineItem}>
      <img src={item.image} alt={item.title} className={styles.thumbnail} />

      <div className={styles.info}>
        <p className={styles.title}>{item.title}</p>
        <p className={styles.variant}>
          {item.color} / {item.size.toUpperCase()}
        </p>
        <p className={styles.price}>{formatPrice(item.unitPrice)}</p>

        <div className={styles.footer}>
          <QuantitySelector quantity={item.quantity} max={20} onChange={onQuantityChange} />
          <button type="button" className={styles.removeButton} onClick={onRemove}>
            Remove
          </button>
        </div>
      </div>
    </div>
  )
}
