import React from 'react'
import { Link } from 'react-router-dom'

function SignIn() {
  return (
    <div className="h-screen bg-[url('/nn.jpg')] bg-cover bg-[center_top_60%]">
      
      <div className="h-full flex items-center justify-center ">
        <div className="rounded-lg shadow-lg p-8 bg-blue-100/60 w-80">

          <h1 className="text-3xl font-bold text-center mb-6">
            Sign In
          </h1>

          <form className="flex flex-col space-y-4">

            <div>
              <label className="block text-black mb-1 font-medium">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border  rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
              />
            </div>

            <div>
              <label className="block text-black mb-1 font-medium">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <Link to="/welcome">
              <button
                type="button"
                className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
              >
                Sign In
              </button>
            </Link>

            <p className="text-sm text-center">
              Don't have an account?{' '}
              <Link to="/register" className="text-blue-800 hover:underline">
                Register
              </Link>
            </p>

          </form>

        </div>
      </div>

    </div>
  )
}

export default SignIn
