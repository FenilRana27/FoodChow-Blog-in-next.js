import Image from "next/image"
import Link from "next/link"

export default function Navbar() {
  return (
    <header className="w-full bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Image
          src="/Group 4994.png"
          alt="FoodChow Logo"
          width={160}
          height={40}
          priority
        />
        <div className="flex items-center gap-10">
          <nav className="flex items-center gap-8 text-sm font-semibold text-gray-800">
            <Link href="#about" className="hover:text-teal-600">ABOUT</Link>
            <Link href="#features" className="hover:text-teal-600">FEATURES</Link>
            <Link href="#contact" className="hover:text-teal-600">CONTACT</Link>
          </nav>
          <Link
            href="#try"
            className="bg-teal-500 hover:bg-teal-600 text-white text-sm font-bold px-5 py-2.5 rounded-lg transition"
          >
            TRY FOR FREE
          </Link>
        </div>
      </div>
    </header>
  )
}