import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-200 shadow-sm">
      {/* max-w-7xl এবং mx-auto দেওয়ার কারণে ডান এবং বামে ফাঁকা জায়গা (space) থাকবে */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          
          {/* Logo Section */}
          <div className="flex items-center gap-2">
           <Image 
  src="/logo.png" 
  alt="Pizza Hub Logo" 
  width={40} 
  height={40} 
  className="object-contain"
/>
            <Link href="/" className="text-2xl font-bold text-gray-800">
              Pizza<span className="text-red-600">Hub</span>
            </Link>
          </div>

          {/* Divider */}
          <div className="hidden md:block h-8 w-px bg-gray-300"></div>

          {/* Middle Links */}
          <div className="hidden md:flex items-center gap-6">
            {/* Home Button (Red) */}
            <Link
              href="/"
              className="flex items-center gap-2 bg-red-600 text-white px-5 py-2 rounded-full font-medium hover:bg-red-700 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
              </svg>
              Home
            </Link>

            {/* Browse Menu Button (Text only) */}
            <Link
              href="/menu"
              className="flex items-center gap-2 text-gray-700 font-medium hover:text-red-600 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 0h6v6h-6v-6z" />
              </svg>
              Browse Menu
            </Link>
          </div>

          {/* Divider */}
          <div className="hidden md:block h-8 w-px bg-gray-300"></div>

          {/* Right Side Auth Buttons */}
          <div className="flex items-center gap-4">
            {/* Sign In Button (Outline) */}
            <Link
              href="/signin"
              className="flex items-center gap-2 border border-gray-300 text-gray-700 px-5 py-2 rounded-full font-medium hover:bg-gray-100 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
              Sign In
            </Link>

            {/* Sign Up Button (Red Solid) */}
            <Link
              href="/signup"
              className="flex items-center gap-2 bg-red-600 text-white px-5 py-2 rounded-full font-medium hover:bg-red-700 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-9-2V7H4v3H1v2h3v3h2v-3h3v-2H6zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
              Sign Up
            </Link>
          </div>
          
        </div>
      </div>
    </nav>
  );
}