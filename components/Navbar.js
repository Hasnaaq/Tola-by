import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Home, Search, Plus, User, Phone } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: '/', label: 'الرئيسية', icon: Home },
    { href: '/search', label: 'البحث', icon: Search },
    { href: '/add-property', label: 'أضف سكن', icon: Plus },
    { href: '/register', label: 'التسجيل', icon: User },
    { href: '/contact', label: 'تواصل معنا', icon: Phone },
  ]

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container-max section-padding">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 space-x-reverse">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">ط</span>
            </div>
            <span className="text-2xl font-bold text-gradient">طلابـي</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 space-x-reverse">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center space-x-2 space-x-reverse text-text-main hover:text-primary transition-colors duration-200 font-medium"
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4 space-x-reverse">
            <Link href="/student-dashboard" className="btn-secondary">
              لوحة الطالب
            </Link>
            <Link href="/landlord-dashboard" className="btn-primary">
              لوحة المالك
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-text-main hover:text-primary transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center space-x-2 space-x-reverse text-text-main hover:text-primary transition-colors duration-200 font-medium py-2"
                  onClick={() => setIsOpen(false)}
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </Link>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t border-gray-200">
                <Link href="/student-dashboard" className="btn-secondary text-center">
                  لوحة الطالب
                </Link>
                <Link href="/landlord-dashboard" className="btn-primary text-center">
                  لوحة المالك
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
