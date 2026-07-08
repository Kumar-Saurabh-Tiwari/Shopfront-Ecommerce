import type { ColorOption, SizeOption } from './product'

export interface CartItem {
  cartItemId: string
  productId: number
  title: string
  image: string
  unitPrice: number
  color: ColorOption
  size: SizeOption
  quantity: number
}
