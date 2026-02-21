import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { Link, useNavigate } from 'react-router-dom'

export default function Cart() {
  const { items, update, remove, total } = useContext(CartContext)
  const nav = useNavigate()

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Cart</h1>
      <div className="grid grid-cols-1 gap-4">
        {items.length === 0 && <div>Your cart is empty</div>}
        {items.map(i => (
          <div key={i.product_id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">{i.title}</div>
              <div className="text-sm text-gray-600">₹{i.price}</div>
            </div>
            <div className="flex items-center gap-2">
              <input type="number" min="1" value={i.quantity} onChange={(e) => update(i.product_id, parseInt(e.target.value) || 1)} className="w-20 p-1 border rounded" />
              <button onClick={() => remove(i.product_id)} className="text-red-600">Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 bg-white p-4 rounded shadow">
        <div className="flex justify-between">
          <div className="font-semibold">Total</div>
          <div>₹{total.toFixed(2)}</div>
        </div>
        <div className="mt-4">
          <button onClick={() => nav('/checkout')} className="btn bg-green-600 text-white px-4 py-2 rounded">Checkout</button>
        </div>
      </div>
    </div>
  )
}
