'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, X, LogOut } from 'lucide-react'
import MobileMenu from '../ui/MobileMenu'
import Login from '@/features/auth/components/Login'
import Register from '@/features/auth/components/Register'
import { useAuth, useAuthActions } from '@/features/auth/store/auth.store'

export type ActiveModule = 'hotels' | 'flights'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [activeModal, setActiveModal] = useState<'login' | 'register' | null>(null)
  const pathname = usePathname()
  const router = useRouter()
  const { isAuthenticated, user } = useAuth()
  const { logout } = useAuthActions()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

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
    { id: 'hotels' as ActiveModule, label: 'Hotels', href: '/hotel' },
    { id: 'flights' as ActiveModule, label: 'Flights', href: '/flight' },
  ]

  // Utility nav items — these are always regular links
  const utilityItems = [
    { href: '/contact', label: 'Contact' },
    { href: '/help', label: 'Help' },
  ]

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
      <nav
        className={`sticky top-0 z-40 transition-all duration-300 ${isScrolled
          ? 'bg-white/80 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)]'
          : 'bg-white'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                <button
                  key={item.id}
                  onClick={() => handleModuleClick(item.id)}
                  className={`relative px-4 py-2 text-[14px] font-medium rounded-full transition-all duration-200 cursor-pointer ${activeModule === item.id
                    ? 'text-[#0A0A0A] bg-gray-100'
                    : 'text-gray-500 hover:text-[#0A0A0A] hover:bg-gray-50'
                    }`}
                >
                  {item.label}
                </button>
              ))}

              {/* Divider */}
              <div className="w-px h-5 bg-gray-200 mx-1" />

              {/* Utility links */}
              {utilityItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-[14px] font-medium rounded-full transition-all duration-200 ${isUtilityActive(item.href)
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
                      <div className="w-9 h-9 rounded-full bg-[#0A0A0A] flex items-center justify-center text-white text-[13px] font-bold group-hover:bg-gray-800">
                        {user?.first_name?.[0]?.toUpperCase()}{user?.last_name?.[0]?.toUpperCase()}
                      </div>
                    )}
                    <span className="hidden lg:block text-[13px] font-medium text-gray-700 group-hover:text-[#0A0A0A]">
                      My Profile
                    </span>
                  </Link>

                  <button
                    onClick={logout}
                    className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold text-gray-700
                      rounded-full border border-gray-200
                      hover:border-red-300 hover:bg-red-50 hover:text-red-600
                      active:scale-[0.97]
                      transition-all duration-150 cursor-pointer"
                  >
                    <LogOut size={14} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setActiveModal('register')}
                    className="px-5 py-2 text-[13px] font-semibold text-gray-700
                      rounded-full border border-gray-200
                      hover:border-gray-300 hover:bg-gray-50
                      active:scale-[0.97]
                      transition-all duration-150 cursor-pointer"
                  >
                    Register
                  </button>
                  <button
                    onClick={() => setActiveModal('login')}
                    className="px-5 py-2 text-[13px] font-semibold text-white
                      rounded-full bg-[#0A0A0A]
                      hover:bg-[#1A1A1A] hover:shadow-md
                      active:scale-[0.97]
                      transition-all duration-150 cursor-pointer"
                  >
                    Login
                  </button>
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
          if (href === '/hotel') return activeModule === 'hotels'
          if (href === '/flight') return activeModule === 'flights'
          return pathname.startsWith(href)
        }}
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
