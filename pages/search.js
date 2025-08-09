import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { Search, Filter, MapPin, DollarSign, Users, Star, Heart } from 'lucide-react'
import PropertyCard from '../components/PropertyCard'

export default function SearchPage() {
  const router = useRouter()
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    q: '',
    city: '',
    type: '',
    minPrice: '',
    maxPrice: '',
    area: ''
  })
  const [showFilters, setShowFilters] = useState(false)

  const cities = ['الزقازيق', 'القاهرة', 'الإسكندرية', 'المنصورة', 'طنطا', 'أسيوط']
  const propertyTypes = ['غرفة مشتركة', 'غرفة منفردة', 'شقة كاملة', 'سكن جامعي']
  const areas = ['وسط البلد', 'الجامعة', 'المنطقة الشعبية', 'المنطقة الراقية']

  useEffect(() => {
    // Initialize filters from URL params
    const { q, city, type, price, area } = router.query
    setFilters(prev => ({
      ...prev,
      q: q || '',
      city: city || '',
      type: type || '',
      area: area || ''
    }))
    
    fetchProperties()
  }, [router.query])

  const fetchProperties = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value)
      })
      
      const response = await fetch(`/api/properties?${params.toString()}`)
      const data = await response.json()
      setProperties(data)
    } catch (error) {
      console.error('Error fetching properties:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const handleSearch = () => {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value)
    })
    
    router.push(`/search?${params.toString()}`)
  }

  const clearFilters = () => {
    setFilters({
      q: '',
      city: '',
      type: '',
      minPrice: '',
      maxPrice: '',
      area: ''
    })
    router.push('/search')
  }

  return (
    <div className="min-h-screen bg-light-bg">
      <div className="container-max section-padding py-8">
        {/* Search Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1">
              <input
                type="text"
                placeholder="ابحث عن سكن طلابي..."
                value={filters.q}
                onChange={(e) => handleFilterChange('q', e.target.value)}
                className="input-field"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="btn-secondary flex items-center space-x-2 space-x-reverse"
              >
                <Filter size={20} />
                <span>فلاتر</span>
              </button>
              <button
                onClick={handleSearch}
                className="btn-primary flex items-center space-x-2 space-x-reverse"
              >
                <Search size={20} />
                <span>بحث</span>
              </button>
            </div>
          </div>

          {/* Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <select
                  value={filters.city}
                  onChange={(e) => handleFilterChange('city', e.target.value)}
                  className="input-field"
                >
                  <option value="">كل المدن</option>
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>

                <select
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                  className="input-field"
                >
                  <option value="">كل الأنواع</option>
                  {propertyTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>

                <select
                  value={filters.area}
                  onChange={(e) => handleFilterChange('area', e.target.value)}
                  className="input-field"
                >
                  <option value="">كل المناطق</option>
                  {areas.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>

                <input
                  type="number"
                  placeholder="أقل سعر"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  className="input-field"
                />

                <input
                  type="number"
                  placeholder="أعلى سعر"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  className="input-field"
                />
              </div>

              <div className="flex gap-2 mt-4">
                <button onClick={handleSearch} className="btn-primary">
                  تطبيق الفلاتر
                </button>
                <button onClick={clearFilters} className="btn-secondary">
                  مسح الفلاتر
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-text-main">
            نتائج البحث ({properties.length} عقار)
          </h1>
          <select className="input-field w-auto">
            <option>ترتيب حسب: الأحدث</option>
            <option>السعر: من الأقل للأعلى</option>
            <option>السعر: من الأعلى للأقل</option>
            <option>التقييم</option>
          </select>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        ) : properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Search size={48} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-text-main mb-2">
              لا توجد نتائج
            </h3>
            <p className="text-gray-600 mb-6">
              جرب تعديل معايير البحث أو إزالة بعض الفلاتر
            </p>
            <button onClick={clearFilters} className="btn-primary">
              مسح جميع الفلاتر
            </button>
          </div>
        )}

        {/* Load More */}
        {properties.length > 0 && (
          <div className="text-center mt-12">
            <button className="btn-secondary">
              عرض المزيد
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
