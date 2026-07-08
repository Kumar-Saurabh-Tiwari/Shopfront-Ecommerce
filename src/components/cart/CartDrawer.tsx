import { Link } from 'react-router-dom'
import Drawer from '../common/Drawer'
import CartLineItem from './CartLineItem'
import EmptyState from '../common/EmptyState'
import Button from '../common/Button'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatPrice'
import styles from './CartDrawer.module.scss'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, updateQuantity, removeItem, subtotal } = useCart()

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="Your Cart">
      {items.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          description="Browse products and add something you like."
          action={
            <Link to="/" onClick={onClose}>
              <Button variant="outline">Continue Shopping</Button>
            </Link>
          }
        />
      ) : (
        <>
          <div className={styles.list}>
            {items.map((item) => (
              <CartLineItem
                key={item.cartItemId}
                item={item}
                onQuantityChange={(quantity) => updateQuantity(item.cartItemId, quantity)}
                onRemove={() => removeItem(item.cartItemId)}
              />
            ))}
          </div>

          <div className={styles.summary}>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className={`${styles.summaryRow} ${styles.total}`}>
              <span>Grand Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <Button className={styles.checkoutButton}>Checkout</Button>
          </div>
        </>
      )}
    </Drawer>
  )
}
