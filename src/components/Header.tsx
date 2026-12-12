'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Profilo', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contatti', href: '/contact' },
  ]

  return (
    <header className="bg-[#f7f8f3]/95 backdrop-blur border-b border-primary-900/10 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="w-9 h-9 bg-primary-900 text-accent rounded-full flex items-center justify-center font-bold text-sm tracking-wide">
                FL
              </span>
              <span className="font-semibold text-gray-900 hidden sm:block">Francesco Lucignano</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-600 hover:text-primary-700 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-3 btn-primary text-sm py-2 px-4"
            >
              Contattami
            </Link>
          </div>

          <div className="md:hidden">
            <button
              aria-label="Menu principale"
              aria-expanded={isMenuOpen}
              aria-controls="menu-mobile"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-primary-700 p-2"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        <div id="menu-mobile" hidden={!isMenuOpen} className="md:hidden border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-600 hover:text-primary-700 block px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
      </nav>
    </header>
  )
}
