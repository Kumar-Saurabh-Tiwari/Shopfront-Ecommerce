import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import CartDrawer from '../cart/CartDrawer'

export default function Layout() {
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <>
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <main>
        <Outlet />
      </main>
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}
