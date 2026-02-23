'use client'

import Link from 'next/link'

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
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden animate-fadeIn"
          onClick={onClose}
        ></div>
      )}

      {/* Mobile Menu Panel */}
      <div
        className={`fixed left-0 right-0 top-16 bg-white z-30 md:hidden overflow-hidden transition-all duration-300 ease-out ${
          isOpen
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
              className={`block px-4 py-3 rounded-lg font-medium transition-all ${
                isActive(item.href)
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
          <button className="w-full px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors font-medium text-left">
            Register
          </button>
          <button className="w-full px-4 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors font-medium">
            Login
          </button>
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
