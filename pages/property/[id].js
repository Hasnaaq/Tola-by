import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { MapPin, DollarSign, Users, Star, Heart, Share2, Phone, Mail, Calendar, Wifi, Car, Utensils, Tv, AirVent, Shield } from 'lucide-react'
import ContactForm from '../../components/ContactForm'

export default function PropertyDetail() {
  const router = useRouter()
  const { id } = router.query
  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showContactForm, setShowContactForm] = useState(false)
  const [isFavorited, setIsFavorited] = useState(false)

  useEffect(() => {
    if (id) {
      fetchProperty()
    }
  }, [id])

  const fetchProperty = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/properties/${id}`)
      if (response.ok) {
        const data = await response.json()
        setProperty(data)
      } else {
        router.push('/404')
      }
    } catch (error) {
      console.error('Error fetching property:', error)
      router.push('/404')
    } finally {
      setLoading(false)
    }
  }

  const amenityIcons = {
    'واي فاي': Wifi,
    'موقف سيارات': Car,
    'مطبخ': Utensils,
    'تلفزيون': Tv,
    'تكييف': AirVent,
    'أمان 24/7': Shield,
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-light-bg">
        <div className="container-max section-padding py-8">
          <div className="animate-pulse">
            <div className="h-96 bg-gray-200 rounded-xl mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-8 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-32 bg-gray-200 rounded"></div>
              </div>
              <div className="h-64 bg-gray-200 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!property) {
    return null
  }

  return (
    <div className="min-h-screen bg-light-bg">
      <div className="container-max section-padding py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-gray-600">
          <Link href="/" className="hover:text-primary">الرئيسية</Link>
          <span className="mx-2">←</span>
          <Link href="/search" className="hover:text-primary">البحث</Link>
          <span className="mx-2">←</span>
          <span className="text-text-main">{property.title}</span>
        </nav>

        {/* Image Gallery */}
        <div className="relative h-96 mb-8 rounded-xl overflow-hidden">
          <img
            src={property.images[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          
          {/* Navigation Arrows */}
          {property.images.length > 1 && (
            <>
              <button
                onClick={() => setCurrentImageIndex(prev => 
                  prev === 0 ? property.images.length - 1 : prev - 1
                )}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
              >
                ←
              </button>
              <button
                onClick={() => setCurrentImageIndex(prev => 
                  prev === property.images.length - 1 ? 0 : prev + 1
                )}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
              >
                →
              </button>
            </>
          )}

          {/* Image Counter */}
          <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
            {currentImageIndex + 1} / {property.images.length}
          </div>

          {/* Action Buttons */}
          <div className="absolute top-4 left-4 flex space-x-2 space-x-reverse">
            <button
              onClick={() => setIsFavorited(!isFavorited)}
              className="bg-white/80 hover:bg-white p-3 rounded-full transition-colors"
            >
              <Heart
                size={20}
                className={isFavorited ? 'text-red-500 fill-current' : 'text-gray-600'}
              />
            </button>
            <button className="bg-white/80 hover:bg-white p-3 rounded-full transition-colors">
              <Share2 size={20} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Thumbnail Gallery */}
        {property.images.length > 1 && (
          <div className="flex space-x-2 space-x-reverse mb-8 overflow-x-auto">
            {property.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                  index === currentImageIndex ? 'border-primary' : 'border-gray-200'
                }`}
              >
                <img
                  src={image}
                  alt={`صورة ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Property Header */}
            <div className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-text-main mb-2">
                    {property.title}
                  </h1>
                  <div className="flex items-center space-x-2 space-x-reverse text-gray-600">
                    <MapPin size={18} />
                    <span>{property.area}, {property.city}</span>
                  </div>
                </div>
                <div className="text-left">
                  <div className="text-3xl font-bold text-primary mb-1">
                    {property.price} جنيه
                  </div>
                  <div className="text-sm text-gray-600">شهرياً</div>
                </div>
              </div>

              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="flex items-center space-x-1 space-x-reverse">
                  <Users size={16} />
                  <span className="text-sm">{property.maxOccupants} أشخاص</span>
                </div>
                <div className="flex items-center space-x-1 space-x-reverse">
                  <Star size={16} className="text-yellow-400 fill-current" />
                  <span className="text-sm">{property.rating} ({property.reviewCount} تقييم)</span>
                </div>
                <div className="bg-primary text-white px-3 py-1 rounded-full text-sm">
                  {property.type}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text-main mb-4">الوصف</h2>
              <p className="text-gray-600 leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text-main mb-4">المرافق والخدمات</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.amenities.map((amenity, index) => {
                  const Icon = amenityIcons[amenity] || Shield
                  return (
                    <div key={index} className="flex items-center space-x-2 space-x-reverse">
                      <Icon size={18} className="text-primary" />
                      <span className="text-gray-600">{amenity}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Location */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text-main mb-4">الموقع</h2>
              <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center mb-4">
                <div className="text-center text-gray-500">
                  <MapPin size={48} className="mx-auto mb-2" />
                  <p>خريطة الموقع</p>
                  <p className="text-sm">({property.coordinates?.lat}, {property.coordinates?.lng})</p>
                </div>
              </div>
              <p className="text-gray-600">
                {property.locationDescription || 'موقع متميز قريب من الجامعة والخدمات الأساسية'}
              </p>
            </div>

            {/* Reviews */}
            <div className="card">
              <h2 className="text-xl font-semibold text-text-main mb-4">التقييمات</h2>
              <div className="space-y-4">
                {property.reviews?.map((review, index) => (
                  <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {review.name.charAt(0)}
                        </div>
                        <span className="font-medium">{review.name}</span>
                      </div>
                      <div className="flex items-center space-x-1 space-x-reverse">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm">{review.comment}</p>
                  </div>
                )) || (
                  <p className="text-gray-500 text-center py-8">لا توجد تقييمات بعد</p>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <div className="card sticky top-24">
              <h3 className="text-lg font-semibold text-text-main mb-4">تواصل مع المالك</h3>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                    {property.landlord?.name?.charAt(0) || 'م'}
                  </div>
                  <div>
                    <div className="font-medium">{property.landlord?.name || 'مالك العقار'}</div>
                    <div className="text-sm text-gray-500">مالك العقار</div>
                  </div>
                </div>
                
                {property.landlord?.rating && (
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <Star size={14} className="text-yellow-400 fill-current" />
                    <span className="text-sm">{property.landlord.rating} ({property.landlord.reviewCount} تقييم)</span>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => setShowContactForm(true)}
                  className="btn-primary w-full flex items-center justify-center space-x-2 space-x-reverse"
                >
                  <Mail size={18} />
                  <span>إرسال رسالة</span>
                </button>
                
                <a
                  href={`tel:${property.landlord?.phone || '+20123456789'}`}
                  className="btn-secondary w-full flex items-center justify-center space-x-2 space-x-reverse"
                >
                  <Phone size={18} />
                  <span>اتصل الآن</span>
                </a>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 text-center">
                <p className="text-xs text-gray-500">
                  آخر تحديث: {new Date(property.updatedAt || Date.now()).toLocaleDateString('ar-EG')}
                </p>
              </div>
            </div>

            {/* Similar Properties */}
            <div className="card">
              <h3 className="text-lg font-semibold text-text-main mb-4">عقارات مشابهة</h3>
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <Link key={i} href={`/property/${i}`} className="block">
                    <div className="flex space-x-3 space-x-reverse hover:bg-gray-50 p-2 rounded-lg transition-colors">
                      <img
                        src={`https://picsum.photos/80/60?random=${i + 10}`}
                        alt="عقار مشابه"
                        className="w-20 h-15 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-sm text-text-main">
                          غرفة مشتركة في {property.city}
                        </h4>
                        <p className="text-xs text-gray-500">{property.area}</p>
                        <p className="text-sm font-bold text-primary">
                          {Math.floor(property.price * (0.8 + Math.random() * 0.4))} جنيه/شهر
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Modal */}
      {showContactForm && (
        <ContactForm
          propertyId={property.id}
          landlordName={property.landlord?.name}
          onClose={() => setShowContactForm(false)}
        />
      )}
    </div>
  )
}
