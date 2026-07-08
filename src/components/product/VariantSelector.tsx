import type { ColorOption, SizeStock } from '../../types/product'
import styles from './VariantSelector.module.scss'

interface VariantSelectorProps {
  colors: ColorOption[]
  sizes: SizeStock[]
  selectedColor: ColorOption
  selectedSize: string
  onColorChange: (color: ColorOption) => void
  onSizeChange: (size: string) => void
}

const stockLabel: Record<SizeStock['level'], string> = {
  available: '',
  'low-stock': 'Low Stock',
  'sold-out': 'Sold Out',
}

export default function VariantSelector({
  colors,
  sizes,
  selectedColor,
  selectedSize,
  onColorChange,
  onSizeChange,
}: VariantSelectorProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.group}>
        <span className={styles.label}>Color</span>
        <div className={styles.optionRow}>
          {colors.map((color) => (
            <button
              key={color}
              type="button"
              className={`${styles.colorSwatch} ${
                color === selectedColor ? styles.colorSwatchActive : ''
              }`}
              style={{ background: color }}
              onClick={() => onColorChange(color)}
              aria-label={color}
              title={color}
            />
          ))}
        </div>
      </div>

      <div className={styles.group}>
        <span className={styles.label}>Size</span>
        <div className={styles.optionRow}>
          {sizes.map((sizeOption) => {
            const isDisabled = sizeOption.level === 'sold-out'
            const isActive = sizeOption.size === selectedSize

            return (
              <button
                key={sizeOption.size}
                type="button"
                className={`${styles.sizeButton} ${isActive ? styles.sizeButtonActive : ''} ${
                  isDisabled ? styles.sizeButtonDisabled : ''
                }`}
                disabled={isDisabled}
                onClick={() => onSizeChange(sizeOption.size)}
              >
                {sizeOption.size.toUpperCase()}
                {sizeOption.level === 'low-stock' && (
                  <span className={styles.stockNote}>{sizeOption.quantity} left</span>
                )}
                {isDisabled && <span className={styles.stockNote}>{stockLabel[sizeOption.level]}</span>}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
