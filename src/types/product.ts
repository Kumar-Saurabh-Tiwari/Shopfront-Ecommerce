export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
  rating: {
    rate: number
    count: number
  }
}

export type ColorOption = 'black' | 'white' | 'blue'
export type SizeOption = 's' | 'm' | 'l' | 'xl'

export type StockLevel = 'available' | 'low-stock' | 'sold-out'

export interface SizeStock {
  size: SizeOption
  quantity: number
  level: StockLevel
}

export interface ProductVariants {
  colors: ColorOption[]
  sizes: SizeStock[]
  onSale: boolean
  salePrice: number | null
}
