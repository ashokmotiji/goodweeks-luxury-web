'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, X, LogOut } from 'lucide-react'
import MobileMenu from '../ui/MobileMenu'
import Login from '@/features/auth/components/Login'
import Register from '@/features/auth/components/Register'
import { useAuth, useAuthActions, useAuthStore } from '@/features/auth/store/auth.store'
import Button from '../ui/Button'

export type ActiveModule = 'hotels' | 'flights'

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { isAuthenticated, user } = useAuth()
  const { logout } = useAuthActions()
  const { showLoginModal, showRegisterModal, closeLoginModal, closeRegisterModal } = useAuthStore()

  // Constants
  const PENDING_BOOKING_KEY = 'pendingBooking'


  useEffect(() => {
    setIsMobileOpen(false)
  }, [pathname])

  // Determine which module is active based on URL
  const getActiveModule = (): ActiveModule => {
    if (pathname.startsWith('/flight')) return 'flights'
    return 'hotels' // Default — hotels is always active on / and /hotel
  }

  const activeModule = getActiveModule()

  // Module items: Hotels & Flights — these control module state
  const moduleItems = [
    { id: 'hotels' as ActiveModule, label: 'Hotels', href: '/' },
    { id: 'flights' as ActiveModule, label: 'Flights', href: '/flight' },
  ]

  // Utility nav items — these are always regular links
  const utilityItems = [
    { href: '/booking', label: 'Booking' },
    { href: '/contact', label: 'Contact' },
    { href: '/help', label: 'Help' },
  ].filter(item => {
    if (item.href === '/booking' && !isAuthenticated) return false;
    return true;
  });

  const isUtilityActive = (href: string) => pathname.startsWith(href)

  const handleModuleClick = (module: ActiveModule) => {
    if (pathname === '/') {
      // On homepage: scroll to search and dispatch event to switch module
      window.dispatchEvent(new CustomEvent('switchModule', { detail: module }))
      // Scroll to search section
      const searchSection = document.getElementById('search-section')
      if (searchSection) {
        searchSection.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    } else {
      // On other pages: navigate to listing page (will show search-first if no params)
      const href = module === 'hotels' ? '/hotel' : '/flight'
      router.push(href)
    }
  }

  return (
    <>
      <nav>
        <div className="container">
          <div className="flex justify-between items-center h-16 sm:h-[72px]">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <img
                src="/svg/headerlogo.svg"
                alt="Goodweeks"
                className="h-8 sm:h-9 w-auto hover:opacity-80 transition-opacity"
              />
            </Link>

            {/* Desktop Navigation — centered */}
            <div className="hidden md:flex items-center gap-1">
              {/* Module selectors */}
              {moduleItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-[14px] leading-[18px] font-medium rounded-full transition-all duration-200 ${item.id === activeModule
                    ? 'text-[#0A0A0A] bg-gray-100'
                    : 'text-gray-500 hover:text-[#0A0A0A] hover:bg-gray-50'
                    }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* Divider */}
              <div className="w-px h-5 bg-gray-200 mx-1" />

              {/* Utility links */}
              {utilityItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-[14px] leading-[18px] font-medium rounded-full transition-all duration-200 ${isUtilityActive(item.href)
                    ? 'text-[#0A0A0A] bg-gray-100'
                    : 'text-gray-500 hover:text-[#0A0A0A] hover:bg-gray-50'
                    }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex gap-2.5 items-center">
              {isAuthenticated ? (
                <>
                  {/* User avatar and profile link */}
                  <Link
                    href="/profile"
                    className="flex items-center gap-2 group cursor-pointer"
                  >
                    {user?.profile_image ? (
                      <img
                        src={user.profile_image}
                        alt={`${user.first_name || ''} ${user.last_name || ''}`}
                        className="w-9 h-9 rounded-full object-cover border border-transparent group-hover:border-gray-200"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-[#0A0A0A] flex items-center justify-center text-white text-[13px] leading-[17px] font-bold group-hover:bg-gray-800">
                        {user?.first_name?.[0]?.toUpperCase()}{user?.last_name?.[0]?.toUpperCase()}
                      </div>
                    )}
                    <span className="hidden lg:block text-[13px] leading-[17px] font-medium text-gray-700 group-hover:text-[#0A0A0A]">
                      My Profile
                    </span>
                  </Link>

                  <Button
                    onClick={logout}
                    size="md"
                    icon={<LogOut size={14} />}
                    className="!flex !items-center !gap-1.5 !px-4 !py-2 !text-[13px] !leading-[17px] !font-semibold !text-gray-700
                      !rounded-full !border !border-gray-200 !bg-transparent
                      hover:!border-red-300 hover:!bg-red-50 hover:!text-red-600
                      active:!scale-[0.97]"
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    size="md"
                    className="px-6 py-2 bg-[#F3F4F6] hover:bg-[#E5E7EB] !text-[#0A0A0A]"
                    onClick={() => useAuthStore.getState().openRegisterModal()}
                  >
                    Register
                  </Button>
                  <Button
                    size="md"
                    className="px-6 -2"
                    onClick={() => useAuthStore.getState().openLoginModal()}
                  >
                    Login
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={isMobileOpen}
            >
              <div className="relative w-5 h-5">
                <Menu className={`w-5 h-5 text-gray-800 absolute inset-0 transition-all duration-300 ${isMobileOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'}`} />
                <X className={`w-5 h-5 text-gray-800 absolute inset-0 transition-all duration-300 ${isMobileOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'}`} />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileOpen}
        navItems={[...moduleItems.map(m => ({ href: m.href, label: m.label })), ...utilityItems]}
        isActive={(href) => {
          if (href === '/' || href === '/hotel') return activeModule === 'hotels'
          if (href === '/flight') return activeModule === 'flights'
          return pathname.startsWith(href)
        }}
        onClose={() => setIsMobileOpen(false)}
      />

      {/* Auth Modals */}
      {showLoginModal && (
        <Login
          onClose={closeLoginModal}
          onContinue={() => {
            closeLoginModal()
            // Check if there's booking data to continue to booking
            const bookingData = localStorage.getItem(PENDING_BOOKING_KEY)
            if (bookingData) {
              router.push('/reviewbooking')
              localStorage.removeItem(PENDING_BOOKING_KEY)
            }
          }}
          onSignup={() => {
            closeLoginModal()
            useAuthStore.getState().openRegisterModal()
          }}
        />
      )}

      {showRegisterModal && (
        <Register
          onClose={closeRegisterModal}
          onContinue={() => { }}
          onLogin={() => {
            closeRegisterModal()
            useAuthStore.getState().openLoginModal()
          }}
        />
      )}
    </>
  )
}

export default Navbar;
