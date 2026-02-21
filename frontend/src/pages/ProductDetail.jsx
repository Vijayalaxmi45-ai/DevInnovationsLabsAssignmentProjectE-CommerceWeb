import React, { useEffect, useState, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { CartContext } from '../context/CartContext'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const { add } = useContext(CartContext)
  const nav = useNavigate()

  useEffect(() => { fetchProduct() }, [id])
  const fetchProduct = async () => {
    const res = await api.get(`/products/${id}`)
    setProduct(res.data.product)
  }

  if (!product) return <div>Loading...</div>

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white p-4 rounded shadow">
        <div className="h-96 flex items-center justify-center bg-gray-100">
          {product.image_url ? <img src={product.image_url} alt={product.title} className="h-full" /> : 'No image'}
        </div>
      </div>
      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-bold">{product.title}</h2>
        <p className="text-gray-700 mt-2">{product.description}</p>
        <p className="mt-4 text-lg font-semibold">₹{product.price}</p>
        <p className="text-sm text-gray-600">Stock: {product.stock}</p>
        <div className="mt-4">
          <button className="btn bg-indigo-600 text-white px-4 py-2 rounded" onClick={() => { add({ product_id: product.id, title: product.title, price: parseFloat(product.price), image_url: product.image_url }, 1); nav('/cart') }}>Add to cart</button>
        </div>
      </div>
    </div>
  )
}
