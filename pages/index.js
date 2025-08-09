import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, MapPin, DollarSign, Home, Users, Star, ArrowLeft } from 'lucide-react'
import HeroAnimation from '../components/HeroAnimation'
import PropertyCard from '../components/PropertyCard'

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCity, setSelectedCity] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [priceRange, setPriceRange] = useState('')
  const [featuredProperties, setFeaturedProperties] = useState([])

  const cities = ['الزقازيق', 'القاهرة', 'الإسكندرية', 'المنصورة', 'طنطا', 'أسيوط']
  const propertyTypes = ['غرفة مشتركة', 'غرفة منفردة', 'شقة كاملة', 'سكن جامعي']
  const priceRanges = ['أقل من 500 جنيه', '500-1000 جنيه', '1000-1500 جنيه', 'أكثر من 1500 جنيه']

  const features = [
    {
      icon: Search,
      title: 'بحث متقدم',
      description: 'ابحث عن السكن المثالي بفلاتر متقدمة'
    },
    {
      icon: MapPin,
      title: 'مواقع متميزة',
      description: 'سكن قريب من الجامعات والخدمات'
    },
    {
      icon: DollarSign,
      title: 'أسعار مناسبة',
      description: 'خيارات متنوعة تناسب ميزانية الطلاب'
    },
    {
      icon: Users,
      title: 'مجتمع طلابي',
      description: 'تواصل مع طلاب آخرين وكون صداقات'
    }
  ]

  const testimonials = [
    {
      name: 'أحمد محمد',
      university: 'جامعة الزقازيق',
      text: 'وجدت سكن رائع بسعر مناسب من خلال طلابـي. الموقع سهل الاستخدام والخدمة ممتازة.',
      rating: 5
    },
    {
      name: 'فاطمة علي',
      university: 'جامعة القاهرة',
      text: 'منصة رائعة ساعدتني في العثور على زميلات سكن مناسبات. أنصح بها كل الطلاب.',
      rating: 5
    },
    {
      name: 'محمود حسن',
      university: 'جامعة الإسكندرية',
      text: 'الخدمة سريعة والأسعار معقولة. وفرت علي وقت ومجهود كبير في البحث.',
      rating: 4
    }
  ]

  // Fetch featured properties on component mount
  useEffect(() => {
    const fetchFeaturedProperties = async () => {
      try {
        const response = await fetch('/api/properties?limit=6&featured=true')
        const data = await response.json()
        setFeaturedProperties(data.properties || [])
      } catch (error) {
        console.error('Error fetching featured properties:', error)
      }
    }
    
    fetchFeaturedProperties()
  }, [])

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (searchQuery) params.append('q', searchQuery)
    if (selectedCity) params.append('city', selectedCity)
    if (selectedType) params.append('type', selectedType)
    if (priceRange) params.append('price', priceRange)
    
    window.location.href = `/search?${params.toString()}`
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20 overflow-hidden">
        <div className="container-max section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                اعثر على سكنك الطلابي المثالي
              </h1>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                منصة طلابـي تساعدك في العثور على سكن آمن ومناسب بأفضل الأسعار في جميع أنحاء مصر
              </p>
              
              {/* Search Bar */}
              <div className="bg-white rounded-2xl p-6 shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div>
                    <input
                      type="text"
                      placeholder="ابحث عن سكن طلابي الآن..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-main"
                    />
                  </div>
                  <div>
                    <select
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-main"
                    >
                      <option value="">اختر المدينة</option>
                      {cities.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-main"
                    >
                      <option value="">نوع السكن</option>
                      {propertyTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <select
                      value={priceRange}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-main"
                    >
                      <option value="">نطاق السعر</option>
                      {priceRanges.map(range => (
                        <option key={range} value={range}>{range}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <button
                  onClick={handleSearch}
                  className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-lg font-semibold text-lg transition-all duration-200 hover:scale-105 flex items-center justify-center space-x-2 space-x-reverse"
                >
                  <Search size={20} />
                  <span>ابحث الآن</span>
                </button>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link href="/register" className="btn-secondary flex items-center justify-center space-x-2 space-x-reverse">
                  <Users size={20} />
                  <span>سجل كطالب</span>
                </Link>
                <Link href="/add-property" className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 hover:scale-105 flex items-center justify-center space-x-2 space-x-reverse">
                  <Home size={20} />
                  <span>أضف سكنك</span>
                </Link>
              </div>
            </div>

            <div className="animate-float">
              <HeroAnimation />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-main mb-4">لماذا طلابـي؟</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم لك أفضل تجربة في البحث عن السكن الطلابي مع خدمات متميزة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card text-center group hover:scale-105 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-bounce-gentle">
                  <feature.icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-text-main mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-20 bg-light-bg">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-main mb-4">عقارات مميزة</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              اكتشف أفضل العقارات المتاحة للطلاب في مختلف المدن المصرية
            </p>
          </div>

          {featuredProperties.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {featuredProperties.slice(0, 6).map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
              
              <div className="text-center">
                <Link href="/search" className="btn-primary inline-flex items-center gap-2 hover:gap-4 transition-all duration-300">
                  <span>عرض جميع العقارات</span>
                  <ArrowLeft size={20} />
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">جاري تحميل العقارات المميزة...</p>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      {/* <section className="py-20 bg-light-bg">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-main mb-4">آراء طلابنا</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              اكتشف تجارب الطلاب الذين وجدوا سكنهم المثالي من خلال طلابـي
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <h4 className="font-semibold text-text-main">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.university}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="py-20 gradient-bg text-white">
        <div className="container-max section-padding text-center">
          <h2 className="text-4xl font-bold mb-4">ابدأ رحلتك معنا اليوم</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            انضم إلى آلاف الطلاب الذين وجدوا سكنهم المثالي من خلال طلابـي
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="btn-secondary">
              ابدأ البحث الآن
            </Link>
            <Link href="/contact" className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-lg font-medium transition-all duration-200 hover:scale-105">
              تواصل معنا
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
