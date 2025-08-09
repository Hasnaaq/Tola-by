import Link from 'next/link'
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-text-main text-white">
      <div className="container-max section-padding py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 space-x-reverse mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">ط</span>
              </div>
              <span className="text-2xl font-bold">طلابـي</span>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              منصة السكن الطلابي الأولى في مصر. نساعد الطلاب في العثور على سكن مناسب وآمن بأسعار معقولة.
            </p>
            <div className="flex space-x-4 space-x-reverse">
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li><Link href="/search" className="text-gray-300 hover:text-accent transition-colors">البحث عن سكن</Link></li>
              <li><Link href="/add-property" className="text-gray-300 hover:text-accent transition-colors">أضف سكنك</Link></li>
              <li><Link href="/pro" className="text-gray-300 hover:text-accent transition-colors">طلابـي برو</Link></li>
              <li><Link href="/network" className="text-gray-300 hover:text-accent transition-colors">شبكة طلابـي</Link></li>
              <li><Link href="/reviews" className="text-gray-300 hover:text-accent transition-colors">التقييمات</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">تواصل معنا</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2 space-x-reverse text-gray-300">
                <Mail size={16} />
                <span>info@tolaby.com</span>
              </li>
              <li className="flex items-center space-x-2 space-x-reverse text-gray-300">
                <Phone size={16} />
                <span>+20 123 456 7890</span>
              </li>
              <li className="flex items-center space-x-2 space-x-reverse text-gray-300">
                <MapPin size={16} />
                <span>الزقازيق، مصر</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 طلابـي. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}
