import React from 'react'
import { Link, Routes, Route } from 'react-router-dom'
import SignIn from './pages/SignIn'
import Register from './pages/Register'
import Welcome from './pages/Welcome'
import Makeup from './pages/makeup'
import Nails from './pages/Nails'
import Pedicure from './pages/Pedicure'
import Manicure from './pages/Manicure'


function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="h-screen bg-[url(/chat.png)] bg-cover bg-[center_top_30%]">
            <div className="h-full flex flex-col justify-center items-center bg-black/40 px-4">
              
              <h1 className="text-center text-4xl md:text-5xl font-bold text-white">
                CLASSIC BEAUTY GLAM (CBG)
              </h1>

              <p className="text-center text-white font-medium mt-4 max-w-xl">
                Luxury. Style. Elegance. Your Ultimate Salon Experience.
              </p>

              <div className="flex space-x-4 mt-6">
                <Link to="/register">
                  <button className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                    Register
                  </button>
                </Link>

                <Link to="/signin">
                  <button className="px-5 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
                    Sign In
                  </button>
                </Link>
              </div>

            </div>
          </div>
        }
      />

      <Route path="/register" element={<Register />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/welcome" element={<Welcome />} />
      <Route path="/makeup" element={<Makeup />} />
      <Route path="/nails" element={<Nails />} />
      <Route path="/pedicure" element={<Pedicure />} />
      <Route path="/manicure" element={<Manicure />} />
      
    </Routes>
  )
}

export default App
