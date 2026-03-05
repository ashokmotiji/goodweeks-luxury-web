'use client'

import { useState } from 'react'
import Link from 'next/link'
import Login from '@/features/auth/components/Login'
import Register from '@/features/auth/components/Register'
import Button from './Button'

interface MobileMenuProps {
  isOpen: boolean
  navItems: Array<{ href: string; label: string }>
  isActive: (href: string) => boolean
  onClose: () => void
}

export default function MobileMenu({
  isOpen,
  navItems,
  isActive,
  onClose,
}: MobileMenuProps) {
  const [showLogin, setShowLogin] = useState(false)
  const [showRegister, setShowRegister] = useState(false)

  const handleLoginClick = () => {
    onClose()
    setShowLogin(true)
  }

  const handleRegisterClick = () => {
    onClose()
    setShowRegister(true)
  }

  const handleSwitchToRegister = () => {
    setShowLogin(false)
    setShowRegister(true)
  }

  const handleSwitchToLogin = () => {
    setShowRegister(false)
    setShowLogin(true)
  }

  return (
    <>
      {/* Login Popup */}
      {showLogin && (
        <Login
          onClose={() => setShowLogin(false)}
          onContinue={(phone: string, otp: string) => {
            console.log('Login success:', phone, otp)
            setShowLogin(false)
          }}
          onSignup={handleSwitchToRegister}
        />
      )}

      {/* Register Popup */}
      {showRegister && (
        <Register
          onClose={() => setShowRegister(false)}
          onContinue={(data) => {
            console.log('Register success:', data)
            setShowRegister(false)
          }}
          onLogin={handleSwitchToLogin}
        />
      )}

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden animate-fadeIn"
          onClick={onClose}
        ></div>
      )}

      {/* Mobile Menu Panel */}
      <div
        className={`fixed left-0 right-0 top-16 bg-white z-30 md:hidden overflow-hidden transition-all duration-300 ease-out ${isOpen
          ? 'max-h-96 shadow-lg'
          : 'max-h-0'
          }`}
      >
        <div className="p-4 space-y-2">
          {/* Navigation Items */}
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-4 py-3 rounded-lg font-medium transition-all ${isActive(item.href)
                ? 'bg-black text-white'
                : 'text-gray-700 hover:bg-gray-100'
                }`}
              onClick={onClose}
            >
              {item.label}
            </Link>
          ))}

          {/* Divider */}
          <div className="my-2 border-t border-gray-200"></div>

          {/* CTA Buttons */}
          <Button
            size="md"
            onClick={handleRegisterClick}
            className="w-full !justify-start px-4 py-3 !rounded-lg !bg-transparent text-gray-700 hover:!bg-gray-100 !border-0 font-medium"
          >
            Register
          </Button>
          <Button
            size="md"
            onClick={handleLoginClick}
            className="w-full !bg-black text-white px-4 py-3 !rounded-lg hover:!bg-gray-800"
          >
            Login
          </Button>
        </div>
      </div>

      {/* Animation styles via tailwind */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </>
  )
}
