'use client'

import { useState } from 'react'
import { login, signup } from './actions'
import { useSearchParams } from 'next/navigation'

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [loading, setLoading] = useState(false)

  const searchParams = useSearchParams()
  const error = searchParams.get('error')

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">

      <form className="w-full max-w-md p-8 space-y-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl">

        {/* Title */}
        <h1 className="text-2xl font-bold text-center text-white">
          {isLogin ? 'Welcome Back 👋' : 'Create Account 🚀'}
        </h1>

        {/* Error Message */}
        {error && (
          <p className="text-red-400 text-sm text-center">
            {error}
          </p>
        )}

        {/* Email */}
        <input
          name="email"
          type="email"
          required
          placeholder="Email"
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        {/* Password */}
        <input
          name="password"
          type="password"
          required
          placeholder="Password"
          className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />

        {/* Submit Button */}
        <button
          formAction={isLogin ? login : signup}
          onClick={() => setLoading(true)}
          className="w-full py-3 rounded-lg bg-purple-600 hover:bg-purple-700 transition text-white font-semibold"
        >
          {loading
            ? 'Please wait...'
            : isLogin
            ? 'Login'
            : 'Sign Up'}
        </button>

        {/* Toggle */}
        <p className="text-gray-400 text-center text-sm">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          <span
            className="text-purple-400 ml-2 cursor-pointer hover:underline"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? 'Sign up' : 'Login'}
          </span>
        </p>

      </form>
    </div>
  )
}