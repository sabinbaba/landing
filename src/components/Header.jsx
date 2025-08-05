"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 glass border-b border-white/20 animate-fade-in">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 animate-slide-in-left group cursor-pointer">
            <div className="relative">
              <img
                src="/logo.png"
                alt="LifeBalance Hub"
                className="w-10 h-10 object-contain transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                onError={(e) => {
                  // Fallback to a simple colored circle if logo fails to load
                  e.target.style.display = "none"
                  e.target.nextElementSibling.style.display = "flex"
                }}
              />
              {/* Fallback logo */}
              <div
                className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center text-white font-bold text-sm hidden transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                style={{ display: "none" }}
              >
                LB
              </div>
              <div className="absolute inset-0 bg-primary-500/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900 hidden sm:block group-hover:text-primary-600 transition-colors duration-200">
                LifeBalance Hub
              </span>
              <span className="text-lg font-bold text-gray-900 sm:hidden group-hover:text-primary-600 transition-colors duration-200">
                LBH
              </span>
              <span className="text-xs text-gray-500 hidden lg:block">Life Domain Management</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 animate-slide-in-right">
            <a
              href="#features"
              className="text-gray-600 hover:text-primary-600 transition-colors duration-200 font-medium relative group py-2"
            >
              Features
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-600 to-secondary-600 transition-all duration-300 group-hover:w-full rounded-full"></span>
            </a>
            <a
              href="#testimonials"
              className="text-gray-600 hover:text-primary-600 transition-colors duration-200 font-medium relative group py-2"
            >
              Reviews
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-600 to-secondary-600 transition-all duration-300 group-hover:w-full rounded-full"></span>
            </a>
            <button className="btn btn-primary px-6 py-2 shadow-glow">Get Started</button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-3 rounded-xl hover:bg-gray-100 transition-all duration-200 ${
              mobileMenuOpen ? "bg-gray-100 rotate-90" : ""
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 transition-transform duration-200" />
            ) : (
              <Menu className="w-5 h-5 transition-transform duration-200" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-6 border-t border-gray-200 glass animate-slide-up">
            <nav className="flex flex-col space-y-4">
              <a
                href="#features"
                className="text-gray-600 hover:text-primary-600 transition-colors duration-200 font-medium px-4 py-3 rounded-xl hover:bg-primary-50 flex items-center group"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="w-2 h-2 bg-primary-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                Features
              </a>
              <a
                href="#testimonials"
                className="text-gray-600 hover:text-primary-600 transition-colors duration-200 font-medium px-4 py-3 rounded-xl hover:bg-primary-50 flex items-center group"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="w-2 h-2 bg-primary-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                Reviews
              </a>
              <div className="px-4 pt-4">
                <button className="btn btn-primary w-full justify-center py-3 shadow-glow">Get Started</button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
