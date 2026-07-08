import { BrowserRouter } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import AppRouter from './router/AppRouter'

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppRouter />
      </CartProvider>
    </BrowserRouter>
  )
}
