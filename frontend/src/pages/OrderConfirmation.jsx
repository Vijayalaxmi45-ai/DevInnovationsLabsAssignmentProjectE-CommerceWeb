import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'

export default function OrderConfirmation() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)

  useEffect(() => {
    // For simplicity, fetch one order by listing my orders and finding id
    const load = async () => {
      const res = await api.get('/orders/my')
      const found = res.data.orders.find(o => o.id === id)
      setOrder(found || { id, message: 'Order placed' })
    }
    load()
  }, [id])

  if (!order) return <div>Loading...</div>

  return (
    <div>
      <h1 className="text-2xl font-bold">Order Confirmation</h1>
      <div className="mt-4 bg-white p-4 rounded shadow">
        <div>Order ID: {order.id}</div>
        <div>Status: {order.status || 'completed'}</div>
        <div>Total: ₹{order.total_amount || '0.00'}</div>
      </div>
    </div>
  )
}
