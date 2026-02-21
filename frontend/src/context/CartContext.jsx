import React, { createContext, useState, useEffect } from 'react'

export const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([])

  useEffect(() => {
    const raw = localStorage.getItem('cart')
    if (raw) setItems(JSON.parse(raw))
  }, [])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items))
  }, [items])

  const add = (product, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((p) => p.product_id === product.product_id)
      if (found) return prev.map((p) => p.product_id === product.product_id ? { ...p, quantity: p.quantity + qty } : p)
      return [...prev, { ...product, quantity: qty }]
    })
  }

  const update = (product_id, quantity) => {
    setItems((prev) => prev.map((p) => p.product_id === product_id ? { ...p, quantity } : p).filter(p => p.quantity>0))
  }

  const remove = (product_id) => setItems((prev) => prev.filter(p => p.product_id !== product_id))

  const clear = () => setItems([])

  const total = items.reduce((s, i) => s + i.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{ items, add, update, remove, clear, total }}>
      {children}
    </CartContext.Provider>
  )
}
