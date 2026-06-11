"use client"
import Image from "next/image"
import { Facebook, Instagram, Twitter, Phone, ChevronUp } from "lucide-react"
import { useEffect, useState } from "react"

export default function Footer() {
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 300)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])
  return (
    <footer className="relative bg-gradient-to-r from-[#1f1f1f] to-[#2a2a2a] text-white pt-20 pb-10">
      <div className="w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <Image src="/Group 4994.png" alt="FoodChow Logo" width={160} height={60} />
          <h3 className="mt-8 text-lg font-semibold">Follow us</h3>
          <div className="flex gap-4 mt-4">
            <div className="bg-teal-500 p-3 rounded-full cursor-pointer hover:opacity-80"><Facebook size={18} /></div>
            <div className="bg-teal-500 p-3 rounded-full cursor-pointer hover:opacity-80"><Instagram size={18} /></div>
            <div className="bg-teal-500 p-3 rounded-full cursor-pointer hover:opacity-80"><Twitter size={18} /></div>
          </div>
          <div className="flex items-center gap-3 mt-6 text-gray-300">
            <Phone size={18} className="text-teal-400" />
            <span>+91 99796 19136</span>
          </div>
          <select className="mt-8 w-full bg-gray-300 text-black py-2 px-3 rounded-md"><option>English</option></select>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-6">FoodChow</h3>
          <ul className="space-y-4 text-gray-300">
            {["Partner", "Contact us", "Blog", "Support", "Download And Demo", "About Us", "Privacy Policy"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 hover:text-white cursor-pointer"><span className="w-2 h-2 bg-teal-400 rounded-full" />{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-6">Business Type</h3>
          <ul className="space-y-4 text-gray-300">
            {["Dine Restaurants", "Bakery", "Pizza Shop", "Cafes", "Hotels", "QSR", "Salon", "Spa", "Cloud kitchens", "Food Trucks"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 hover:text-white cursor-pointer"><span className="w-2 h-2 bg-teal-400 rounded-full" />{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-6">Products and services</h3>
          <ul className="space-y-4 text-gray-300">
            {["Table Reservation", "POS", "Kitchen Display System(KDS)", "Online Ordering", "Contactless Ordering", "Marketing", "Table Ordering", "Room Ordering", "Analytics and Reports", "Ordering App", "Restaurant Management Application"].map((item, i) => (
              <li key={i} className="flex items-center gap-3 hover:text-white cursor-pointer"><span className="w-2 h-2 bg-teal-400 rounded-full" />{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="text-center text-gray-400 mt-16 text-sm w-[80%] mx-auto">Copyright © 2024 Tenacious Group. All rights reserved.</div>
      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-6 right-6 bg-gray-200 text-black p-3 rounded-full shadow-lg hover:bg-white transition">
          <ChevronUp size={20} />
        </button>
      )}
    </footer>
  )
}