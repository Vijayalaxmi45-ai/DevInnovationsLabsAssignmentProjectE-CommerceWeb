import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { CartContext } from '../context/CartContext'

export default function Header() {
  const { user, logout } = useContext(AuthContext)
  const { items } = useContext(CartContext)

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="font-extrabold text-2xl bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent hover:scale-105 transition-transform">
          DevShop
        </Link>
        <nav className="flex items-center gap-6">
          <Link to="/cart" className="relative group p-2 rounded-full hover:bg-gray-100 transition-colors">
            <span className="text-gray-700 group-hover:text-indigo-600 font-medium flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Cart <span className="bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">{items.length}</span>
            </span>
          </Link>
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-gray-600 font-medium">Hi, {user.name}</span>
              <button onClick={logout} className="text-sm font-semibold text-red-500 hover:text-red-700 transition-colors py-2 px-4 rounded-lg bg-red-50">Logout</button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="text-gray-600 hover:text-indigo-600 font-medium px-4 py-2">Login</Link>
              <Link to="/register" className="bg-indigo-600 text-white px-5 py-2 rounded-full font-medium hover:bg-indigo-700 hover:shadow-lg transition-all shadow-indigo-200">Register</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  )
}
