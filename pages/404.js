import Link from 'next/link'
import { Home, Search, ArrowRight, MapPin } from 'lucide-react'

export default function Custom404() {
  return (
    <div className="min-h-screen bg-light-bg flex items-center justify-center">
      <div className="container-max section-padding">
        <div className="text-center">
          {/* 404 Animation */}
          <div className="mb-8">
            <div className="relative inline-block">
              <div className="text-9xl font-bold text-primary opacity-20 animate-pulse">404</div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center animate-bounce-gentle">
                  <Home size={48} className="text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Error Message */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-text-main mb-4">
              عذراً، الصفحة غير موجودة
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              يبدو أن الصفحة التي تبحث عنها قد تم نقلها أو حذفها أو أن الرابط غير صحيح.
              لا تقلق، يمكنك العثور على ما تبحث عنه من خلال الروابط أدناه.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/" className="btn-primary flex items-center space-x-2 space-x-reverse">
              <Home size={20} />
              <span>العودة للرئيسية</span>
            </Link>
            <Link href="/search" className="btn-secondary flex items-center space-x-2 space-x-reverse">
              <Search size={20} />
              <span>ابحث عن سكن</span>
            </Link>
          </div>

          {/* Quick Links */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-text-main mb-6">أو جرب هذه الروابط</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link href="/search" className="card group hover:scale-105 transition-all duration-300 text-center">
                <Search size={32} className="text-primary mx-auto mb-3 group-hover:animate-bounce-gentle" />
                <h3 className="font-semibold text-text-main mb-2">البحث عن سكن</h3>
                <p className="text-sm text-gray-600">ابحث عن السكن المثالي</p>
              </Link>

              <Link href="/add-property" className="card group hover:scale-105 transition-all duration-300 text-center">
                <Home size={32} className="text-accent mx-auto mb-3 group-hover:animate-bounce-gentle" />
                <h3 className="font-semibold text-text-main mb-2">أضف عقارك</h3>
                <p className="text-sm text-gray-600">شارك سكنك مع الطلاب</p>
              </Link>

              <Link href="/register" className="card group hover:scale-105 transition-all duration-300 text-center">
                <div className="w-8 h-8 bg-secondary rounded-full mx-auto mb-3 flex items-center justify-center group-hover:animate-bounce-gentle">
                  <span className="text-text-main font-bold">ط</span>
                </div>
                <h3 className="font-semibold text-text-main mb-2">انضم لطلابـي</h3>
                <p className="text-sm text-gray-600">سجل حساب جديد</p>
              </Link>

              <Link href="/contact" className="card group hover:scale-105 transition-all duration-300 text-center">
                <MapPin size={32} className="text-highlight mx-auto mb-3 group-hover:animate-bounce-gentle" />
                <h3 className="font-semibold text-text-main mb-2">تواصل معنا</h3>
                <p className="text-sm text-gray-600">نحن هنا لمساعدتك</p>
              </Link>
            </div>
          </div>

          {/* Popular Searches */}
          <div className="mt-12 max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-text-main mb-4">عمليات البحث الشائعة</h3>
            <div className="flex flex-wrap gap-2 justify-center">
              <Link href="/search?city=الزقازيق" className="bg-white hover:bg-gray-50 text-text-main px-4 py-2 rounded-full text-sm border border-gray-200 transition-colors">
                سكن الزقازيق
              </Link>
              <Link href="/search?type=غرفة مشتركة" className="bg-white hover:bg-gray-50 text-text-main px-4 py-2 rounded-full text-sm border border-gray-200 transition-colors">
                غرفة مشتركة
              </Link>
              <Link href="/search?city=القاهرة" className="bg-white hover:bg-gray-50 text-text-main px-4 py-2 rounded-full text-sm border border-gray-200 transition-colors">
                سكن القاهرة
              </Link>
              <Link href="/search?price=500-1000" className="bg-white hover:bg-gray-50 text-text-main px-4 py-2 rounded-full text-sm border border-gray-200 transition-colors">
                500-1000 جنيه
              </Link>
              <Link href="/search?type=شقة كاملة" className="bg-white hover:bg-gray-50 text-text-main px-4 py-2 rounded-full text-sm border border-gray-200 transition-colors">
                شقة كاملة
              </Link>
            </div>
          </div>

          {/* Help Text */}
          <div className="mt-12 p-6 bg-blue-50 border border-blue-200 rounded-xl max-w-2xl mx-auto">
            <h3 className="font-semibold text-blue-900 mb-2">هل تحتاج مساعدة؟</h3>
            <p className="text-blue-800 text-sm mb-4">
              إذا كنت تعتقد أن هذا خطأ أو تحتاج مساعدة في العثور على ما تبحث عنه، لا تتردد في التواصل معنا.
            </p>
            <Link href="/contact" className="inline-flex items-center space-x-2 space-x-reverse text-blue-600 hover:text-blue-800 font-medium">
              <span>تواصل معنا</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
