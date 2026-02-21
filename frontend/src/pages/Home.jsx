import React, { useEffect, useState } from 'react'
import api from '../services/api'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const [products, setProducts] = useState([])
  const [page, setPage] = useState(1)

  useEffect(() => { fetchProducts() }, [page])

  const fetchProducts = async () => {
    const res = await api.get('/products', { params: { page, limit: 12 } })
    setProducts(res.data.products)
  }

  return (
    <div className="py-8">
      <div className="mb-12 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Modern Hardware for <span className="text-indigo-600">Devs</span>
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Discover our curated collection of high-performance keyboards, monitors, and headphones designed for creators and innovators.
        </p>
      </div>

      <div className="flex items-center justify-between mb-8 border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-bold text-gray-800">Featured Products</h2>
        <div className="flex gap-2">
          <button disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))} className="h-10 w-10 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50 disabled:opacity-30 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button onClick={() => setPage(p => p + 1)} className="h-10 w-10 flex items-center justify-center rounded-full bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>

      <div className="mt-16 bg-gradient-to-br from-indigo-900 to-violet-900 rounded-3xl p-12 text-center text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <h3 className="text-3xl font-bold mb-4">Limited Time Offer!</h3>
          <p className="text-indigo-100 mb-8 max-w-md mx-auto">Get exclusive early access to our upcoming release: The Ultimate Developers Desk Pro.</p>
          <button className="bg-white text-indigo-900 px-8 py-3 rounded-full font-bold hover:scale-105 transition-transform">Notify Me</button>
        </div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-700 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-violet-700 rounded-full opacity-20 blur-3xl animate-pulse delay-1000"></div>
      </div>
    </div>
  )
}
