import type { ColorOption, ProductVariants, SizeOption, SizeStock, StockLevel } from '../types/product'

const COLORS: ColorOption[] = ['black', 'white', 'blue']
const SIZES: SizeOption[] = ['s', 'm', 'l', 'xl']

// Simple seeded pseudo-random so the same product always gets the same
// mock variants/stock/sale status instead of reshuffling on every render.
function seededRandom(seed: number): () => number {
  let value = seed
  return () => {
    value = (value * 9301 + 49297) % 233280
    return value / 233280
  }
}

function stockLevelFor(quantity: number): StockLevel {
  if (quantity === 0) return 'sold-out'
  if (quantity <= 3) return 'low-stock'
  return 'available'
}

export function generateVariants(productId: number, basePrice: number): ProductVariants {
  const random = seededRandom(productId * 7 + 13)

  const sizes: SizeStock[] = SIZES.map((size, index) => {
    // Bias toward a realistic mix rather than pure randomness every time.
    const roll = random()
    let quantity: number

    if (roll < 0.2) quantity = 0
    else if (roll < 0.4) quantity = Math.floor(random() * 3) + 1 // 1-3, low stock
    else quantity = Math.floor(random() * 15) + 4 // 4-18, available

    // keep it deterministic-ish but still varied across sizes
    quantity = index === 0 && roll < 0.5 ? 0 : quantity

    return {
      size,
      quantity,
      level: stockLevelFor(quantity),
    }
  })

  const onSale = random() < 0.4
  const salePrice = onSale ? Math.round(basePrice * 0.7 * 100) / 100 : null

  return {
    colors: COLORS,
    sizes,
    onSale,
    salePrice,
  }
}
