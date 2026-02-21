import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <div className="group bg-white p-4 rounded-2xl shadow-sm border border-transparent hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
      <div className="relative h-56 bg-gray-50 rounded-xl overflow-hidden mb-4 flex items-center justify-center">
        {product.image_url ? (
          <img src={product.image_url} alt={product.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        ) : (
          <div className="text-gray-400">No Image</div>
        )}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-xs font-bold text-indigo-600 shadow-sm border border-indigo-50">
          In Stock
        </div>
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-gray-800 text-lg mb-1 line-clamp-2 group-hover:text-indigo-600 transition-colors">{product.title}</h3>
        <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">{product.description || 'Premium product for modern developers.'}</p>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-gray-50 pt-4">
        <span className="text-xl font-extrabold text-indigo-600">₹{product.price}</span>
        <Link to={`/product/${product.id}`} className="inline-flex items-center justify-center h-10 px-4 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-indigo-600 transition-colors">
          View Details
        </Link>
      </div>
    </div>
  )
}
