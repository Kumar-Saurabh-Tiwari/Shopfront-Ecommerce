import styles from './QuantitySelector.module.scss'

interface QuantitySelectorProps {
  quantity: number
  min?: number
  max: number
  onChange: (quantity: number) => void
}

export default function QuantitySelector({ quantity, min = 1, max, onChange }: QuantitySelectorProps) {
  const decrement = () => onChange(Math.max(min, quantity - 1))
  const increment = () => onChange(Math.min(max, quantity + 1))

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={styles.stepButton}
        onClick={decrement}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
      >
        &minus;
      </button>
      <span className={styles.value}>{quantity}</span>
      <button
        type="button"
        className={styles.stepButton}
        onClick={increment}
        disabled={quantity >= max}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}
