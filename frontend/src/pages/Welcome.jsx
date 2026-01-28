import React, { useState } from "react";
import { Link } from "react-router-dom";


function Welcome() {
  const [isOpen, setIsOpen] = useState(false);

  const services = [
    { name: "Make Up", path: "/makeup" },
    { name: "Nails", path: "/nails" },
    { name: "Pedicure", path: "/pedicure" },
    { name: "Manicure", path: "/manicure" },
    { name: "Braids", path: "/braids" },
    { name: "Hair Styling", path: "/hair" },
    { name: "Facials", path: "/facials" },
    { name: "Massage", path: "/massage" },
  ];

  return (
    <div className="w-full min-h-screen relative bg-white">

      {/* Navbar */}
      <nav className="bg-pink-500 bg-opacity-90 shadow-lg px-4 py-3 flex justify-between items-center fixed top-0 w-full z-20">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white">
          CLASSIC BEAUTY GLAM
        </h2>

        <div className="hidden md:flex items-center space-x-4">
          <p className="hover:text-blue-600 cursor-pointer transition">Booking</p>
          <p className="hover:text-blue-600 cursor-pointer transition">About</p>
          <p className="hover:text-blue-600 cursor-pointer transition">Services</p>
          <p className="hover:text-blue-600 cursor-pointer transition">Contacts</p>

          <div className="relative">
            <input
              type="text"
              placeholder="Search services..."
              className="pl-10 pr-4 py-1.5 rounded-full border-2 border-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 w-48 sm:w-64 md:w-72"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            >
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M21 21l-4.35-4.35m1.85-5.65a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z"
              />
            </svg>
          </div>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
            strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed top-14 left-0 w-full bg-pink-500 relative shadow-lg overflow-hidden transition-all duration-300 z-10 ${
          isOpen ? "max-h-96 opacity-200 py-3" : "max-h-0 opacity-0"
        }`}
      >
        <p className="py-2 px-6 hover:text-white cursor-pointer">Booking</p>
        <p className="py-2 px-6 hover:text-white cursor-pointer">About</p>
        <p className="py-2 px-6 hover:text-white cursor-pointer">Services</p>
        <p className="py-2 px-6 hover:text-white cursor-pointer">Contacts</p>
      </div>

      {/* Hero Section */}
      <div className="relative h-[60vh] mt-16 flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('/spa.jpg')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Welcome to Classic Beauty Glam!
          </h1>
          <p className="text-base sm:text-lg md:text-xl">
            Experience luxury, style, and elegance at our premier salon. Book your appointment today and indulge in the ultimate salon experience.
          </p>
        </div>
      </div>

      {/* Services */}
      <div className="mt-10 px-4 pb-6 shadow-md">
        <div className="flex gap-4 overflow-x-auto scrollbar-hide md:flex-wrap md:justify-center">
          {services.map((item, index) => (
            <Link key={index} to={item.path}>
              <div className="min-w-[120px] text-center border border-gray-300 py-3 px-5 rounded-full bg-white shadow hover:bg-pink-500 transition cursor-pointer whitespace-nowrap">
                {item.name}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Makeup Gallery */}
      <div className="text-center mt-12 px-4">
        <h2 className="text-3xl font-bold text-pink-500 mb-6">Makeup Gallery</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {["m1.jpg", "m2.jpg", "m3.jpg"].map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Makeup ${i + 1}`}
              className="h-64 w-56 sm:h-60 sm:w-52 object-cover rounded-lg shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-2xl"
            />
          ))}
        </div>
      </div>

      {/* Makeup Benefits */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
        {[
          { title: "Boost Confidence", desc: "Look and feel your best every day." },
          { title: "Express Yourself", desc: "Play with colors, styles, and your unique personality." },
          { title: "Protect & Care", desc: "Many products shield your skin and nourish it while looking flawless." },
          { title: "Be Camera-Ready", desc: "Perfect for selfies, events, and special moments." },
          { title: "Elevate Your Style", desc: "Enhance your natural features and leave a lasting impression." },
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-2xl mb-2">{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Nail Gallery */}
      <div className="text-center mt-12 px-4">
        <h2 className="text-3xl font-bold text-pink-500 mb-6">Nail Gallery</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {["n1.jpg", "n2.jpg", "n3.jpg", "n4.jpg"].map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Nail ${i + 1}`}
              className="h-64 w-56 sm:h-60 sm:w-52 object-cover rounded-lg shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-2xl"
            />
          ))}
        </div>
      </div>

      {/* Nail Section Text */}
      <div className="max-w-4xl mx-auto my-12 px-6 text-center">
        <h2 className="text-xl sm:text-2xl md:text-5xl font-bold mb-6 text-pink-500 animate-fadeIn">
          “Beautiful Nails, Confident You”
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed animate-fadeIn delay-200">
          Your hands say a lot about you—make sure they shine! At our salon, we create stunning nail designs that match your style and personality.  
          Treat your hands to the pampering they deserve and leave with nails that turn heads wherever you go.
        </p>
      </div>

      {/* Social Section */}
      <div className="px-4 text-center border-t pt-6 border-gray-600 border-b">
        <p className="text-2xl font-medium">We Are On All Socials</p>
        <p>Don’t miss the conversation. Interact with us on our various social media channels.</p>
        <div className="mt-6 mb-12 flex flex-wrap justify-center gap-6">
          {["snap.jpg", "Facebook.jpg", "x.jpg", "twitter.jpg"].map((img, i) => (
            <img key={i} src={img} alt="socials" className="w-20 h-20 rounded-lg" />
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-blue-900 text-white mt-12">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Classic Beauty Glam</h3>
            <p>Experience luxury, style, and elegance at our premier salon. Your beauty is our priority.</p>
            <div className="flex space-x-4 flex-wrap">
              <a href="#" className="hover:text-pink-500 transition">Facebook</a>
              <a href="#" className="hover:text-pink-500 transition">Instagram</a>
              <a href="#" className="hover:text-pink-500 transition">Twitter</a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/welcome" className="hover:text-pink-500 transition">Home</Link></li>
              <li><Link to="/makeup" className="hover:text-pink-500 transition">Make Up</Link></li>
              <li><Link to="/nails" className="hover:text-pink-500 transition">Nails</Link></li>
              <li><Link to="/booking" className="hover:text-pink-500 transition">Booking</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">Contact Us</h3>
            <p>📍 123 Beauty Street, Accra, Ghana</p>
            <p>📞 +233 592 716 043</p>
            <p>✉️ classicbeautyglam@gmail.com</p>
          </div>
        </div>

        <div className="bg-pink-500 text-center py-4 mt-4 text-sm">
          © 2026 Classic Beauty Glam. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Welcome;
