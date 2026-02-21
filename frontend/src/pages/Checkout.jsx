import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function Checkout() {
  const { items, total, clear } = useContext(CartContext)
  const nav = useNavigate()

  const handleCheckout = async () => {
    // Mock payment success
    try {
      const res = await api.post('/orders', { items })
      clear()
      nav(`/order/${res.data.order.id}`)
    } catch (err) {
      alert(err.response?.data?.message || 'Checkout failed')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <div className="bg-white p-4 rounded shadow">
        <div className="mb-2">Items: {items.length}</div>
        <div className="mb-2">Total: ₹{total.toFixed(2)}</div>
        <button onClick={handleCheckout} className="btn bg-indigo-600 text-white px-4 py-2 rounded">Pay (mock)</button>
      </div>
    </div>
  )
}
