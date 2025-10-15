"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-100 border-b border-gray-200">
      <div className="container mx-auto px-4 py-3">
        {/* ✅ Grid layout with 3 equal columns */}
        <div className="grid grid-cols-3 items-center">
          {/* Logo */}
          <div className="flex justify-start">
            <Link href="/" className="text-xl font-semibold text-gray-800">
              MK <span className="text-blue-600">Collection</span>
            </Link>
          </div>

          {/* Menu (center) */}
          <div className="hidden lg:flex justify-center">
            <ul className="flex items-center gap-8">
              <li>
                <Link
                  href="/"
                  className="text-gray-800 hover:text-blue-600 font-medium"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/Product"
                  className="text-gray-800 hover:text-blue-600 font-medium"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  href="/Contact"
                  className="text-gray-800 hover:text-blue-600 font-medium"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links (right) */}
          <div className="hidden lg:flex justify-end gap-4">
            <a href="#" onClick={()=>{alert("Link will be Available Soon")}} className="text-gray-700 hover:text-blue-600">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="#" onClick={()=>{alert("Link will be Available Soon")}} className="text-gray-700 hover:text-pink-600">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://wa.me/923212188455" target="_blank" className="text-gray-700 hover:text-green-600">
              <i className="fab fa-whatsapp"></i>
            </a>
          </div>

          {/* Mobile Toggler */}
          <div className="flex justify-end lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-700 rounded-md border border-gray-300 focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={
                    isOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-gray-50">
          <ul className="flex flex-col items-center gap-3 py-3">
            <li>
              <a href="" className="text-gray-800 hover:text-blue-600 font-medium">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-800 hover:text-blue-600 font-medium">
                Shop
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-800 hover:text-blue-600 font-medium">
                Contact
              </a>
            </li>
            <li className="flex gap-4 pt-2">
              <a href="#" onClick={()=>{alert("Link will be Available Soon")}} className="text-gray-700 hover:text-blue-600">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" onClick={()=>{alert("Link will be Available Soon")}} className="text-gray-700 hover:text-pink-600">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://wa.me/923212188455" target="_blank" className="text-gray-700 hover:text-green-600">
                <i className="fab fa-whatsapp"></i>
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
