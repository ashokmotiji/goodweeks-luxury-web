'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import MobileMenu from '../ui/MobileMenu'
import Login from '../Authentication/Login'
import Register from '../Authentication/Register'
import Button from '../common/Button/Button'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [activeModal, setActiveModal] = useState<'login' | 'register' | null>(null)
  const pathname = usePathname()

  // Track scroll position for shadow effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileOpen(false)
  }, [pathname])

  const navItems = [
    { href: '/hotel', label: 'Hotel' },
    { href: '/flight', label: 'Flight' },
    { href: '/booking', label: 'Booking' },
  ]

  const isActive = (href: string) => {
    if (href === '/' && pathname === '/') return true
    if (href !== '/' && pathname.startsWith(href)) return true
    return false
  }

  return (
    <>
      <nav
        className={`sticky top-0 z-40 bg-white transition-shadow duration-300 ${isScrolled ? 'shadow-md' : 'shadow-sm'
          }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-7.5 ">
          <div className="flex justify-between items-center py-3 sm:py-4 lg:py-5">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <img
                src="/headerlogo.svg"
                alt="Goodweek Logo"
                className="w-43 h-10 hover:opacity-80 transition-opacity"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-medium transition-colors relative group ${isActive(item.href)
                    ? 'text-black'
                    : 'text-gray-700 hover:text-black'
                    }`}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-black"></span>
                  )}
                  {!isActive(item.href) && (
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span>
                  )}
                </Link>
              ))}
            </div>

            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex gap-3 items-center">
              <Button
                size="md"
                className="px-6 py-2 bg-[#F3F4F6] hover:bg-[#E5E7EB] !text-[#0A0A0A]"
                onClick={() => setActiveModal('register')}
              >
                Register
              </Button>
              <Button
                size="md"
                className="px-6 py-2"
                onClick={() => setActiveModal('login')}
              >
                Login
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button
              size="sm"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden !p-2 hover:!bg-gray-100 !rounded-lg !border-0 !bg-transparent"
              aria-label="Toggle menu"
              aria-expanded={isMobileOpen}
            >
              <div className="w-6 h-6 flex flex-col justify-center gap-1.5">
                <span
                  className={`h-0.5 w-6 bg-black transition-all duration-300 ${isMobileOpen ? 'rotate-45 translate-y-2' : ''
                    }`}
                ></span>
                <span
                  className={`h-0.5 w-6 bg-black transition-all duration-300 ${isMobileOpen ? 'opacity-0' : ''
                    }`}
                ></span>
                <span
                  className={`h-0.5 w-6 bg-black transition-all duration-300 ${isMobileOpen ? '-rotate-45 -translate-y-2' : ''
                    }`}
                ></span>
              </div>
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileOpen}
        navItems={navItems}
        isActive={isActive}
        onClose={() => setIsMobileOpen(false)}
      />

      {/* Auth Modals */}
      {activeModal === 'login' && (
        <Login
          onClose={() => setActiveModal(null)}
          onContinue={() => { }}
          onSignup={() => setActiveModal('register')}
        />
      )}

      {activeModal === 'register' && (
        <Register
          onClose={() => setActiveModal(null)}
          onContinue={() => { }}
          onLogin={() => setActiveModal('login')}
        />
      )}
    </>
  )
}

export default Navbar;
