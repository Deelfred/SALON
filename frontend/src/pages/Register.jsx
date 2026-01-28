import React from 'react'
import { Link } from 'react-router-dom'

function Register() {
  return (
    <div className="h-screen bg-[url('/spa.jpg')] bg-cover bg-[center_top_30%]">
      
      <div className="h-screen flex items-center justify-center ">
        <div className="w-86 max-w-md bg-blue-100/60 p-8 rounded-lg shadow-md">
          <h1 className="text-3xl font-bold text-center mb-6">Register</h1>

          <form className="flex flex-col space-y-4">
            <div>
              <label className="block mb-1 font-medium">Name</label>
              <input
                type="text"
                placeholder="Name"
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Email</label>
              <input
                type="email"
                placeholder="Email"
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Password</label>
              <input
                type="password"
                placeholder="Password"
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm password"
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <Link to="/signin">
              <button className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition">
                Register
              </button>
            </Link>

            <p className="text-sm text-center">
              Already have an account?{' '}
              <Link to="/signin" className="text-blue-500 hover:underline">
                Sign In
              </Link>
            </p>
          </form>
        </div>
      </div>

    </div>
  )
}

export default Register
