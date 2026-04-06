"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-22">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/" className="text-3xl font-serif font-black text-green-700 flex items-center ">
               <img src="/images/logo.png" alt="Company Logo"  className="h-20 "/>
                <h2> Appraisals</h2>
              </Link>
            </div>
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-16">
                <Link
                  href="/about"
                  className="text-gray-600 hover:text-green-700 px-3 py-2 text-sm font-medium transition-colors"
                >
                  About Us
                </Link>
                <Link
                  href="/services"
                  className="text-gray-600 hover:text-green-700 px-3 py-2 text-sm font-medium transition-colors"
                >
                  Services
                </Link>
              
                <Link
                  href="/testimonials"
                  className="text-gray-600 hover:text-green-700 px-3 py-2 text-sm font-medium transition-colors"
                >
                  Testimonials
                </Link>
                {/* <Link
                  href="/pricing"
                  className="text-gray-600 hover:text-green-700 px-3 py-2 text-sm font-medium transition-colors"
                >
                  Pricing
                </Link> */}
                <Link
                  href="/contact"
                  className="text-gray-600 hover:text-green-700 px-3 py-2 text-sm font-medium transition-colors"
                >
                  Contact
                </Link>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/consultation">
              <Button variant="outline" className="border-green-700 text-green-700 hover:bg-green-70 bg-transparent">
                Schedule Consultation
              </Button>
            </Link>
            {/* <Link href="/login">
              <Button className="bg-green-700 hover:bg-green-700 text-white">Login</Button>
            </Link> */}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-green-700 p-2">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                href="/about"
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-green-700"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/services"
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-green-700"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              {/* <Link
                href="/blog"
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-green-700"
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </Link> */}
              <Link
                href="/testimonials"
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-green-700"
                onClick={() => setIsMenuOpen(false)}
              >
                Testimonials
              </Link>
              {/* <Link
                href="/pricing"
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-green-700"
                onClick={() => setIsMenuOpen(false)}
              >
                Pricing
              </Link> */}
              <Link
                href="/contact"
                className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-green-700"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link href="/consultation" className="block px-3 py-2" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full bg-green-700 hover:bg-green-700 text-white mb-2">Schedule Consultation</Button>
              </Link>
              {/* <Link href="/login" className="block px-3 py-2" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full bg-gray-600 hover:bg-gray-700 text-white">Login</Button>
              </Link> */}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
