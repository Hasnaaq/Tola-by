import { useState } from 'react'
import { Star, ThumbsUp, ThumbsDown, Filter, Search, MapPin, Calendar, User } from 'lucide-react'

export default function ReviewsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRating, setSelectedRating] = useState('')
  const [selectedCity, setSelectedCity] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [showFilters, setShowFilters] = useState(false)

  const cities = ['الزقازيق', 'القاهرة', 'الإسكندرية', 'المنصورة', 'طنطا', 'أسيوط']

  const reviews = [
    {
      id: 1,
      propertyTitle: 'غرفة مشتركة قريبة من جامعة الزقازيق',
      propertyId: 1,
      city: 'الزقازيق',
      area: 'وسط البلد',
      reviewer: {
        name: 'أحمد محمد',
        avatar: 'https://ui-avatars.com/api/?name=أحمد+محمد&background=FF6F61&color=fff&size=150',
        university: 'جامعة الزقازيق',
        verified: true
      },
      rating: 5,
      date: '2024-01-15',
      title: 'تجربة رائعة ومكان ممتاز',
      content: 'السكن كان أفضل من المتوقع. المكان نظيف جداً والمالك متعاون. قريب من الجامعة والمواصلات متوفرة. الواي فاي سريع والمطبخ مجهز بكل ما نحتاجه. أنصح بشدة بهذا المكان للطلاب.',
      pros: ['نظافة عالية', 'قرب من الجامعة', 'مالك متعاون', 'واي فاي سريع'],
      cons: ['ضوضاء أحياناً من الشارع'],
      helpful: 23,
      notHelpful: 2,
      images: ['https://picsum.photos/300/200?random=1', 'https://picsum.photos/300/200?random=2']
    },
    {
      id: 2,
      propertyTitle: 'شقة مفروشة في المعادي',
      propertyId: 2,
      city: 'القاهرة',
      area: 'المعادي',
      reviewer: {
        name: 'فاطمة علي',
        avatar: 'https://ui-avatars.com/api/?name=فاطمة+علي&background=40E0D0&color=fff&size=150',
        university: 'جامعة القاهرة',
        verified: true
      },
      rating: 4,
      date: '2024-01-10',
      title: 'مكان جيد لكن يحتاج تحسينات',
      content: 'الشقة في موقع ممتاز والمنطقة آمنة. الأثاث جيد والمساحة مناسبة. لكن هناك بعض المشاكل في السباكة وأحياناً ينقطع الماء. المالك وعد بحل المشاكل قريباً.',
      pros: ['موقع ممتاز', 'منطقة آمنة', 'أثاث جيد'],
      cons: ['مشاكل في السباكة', 'انقطاع الماء أحياناً'],
      helpful: 18,
      notHelpful: 5,
      images: ['https://picsum.photos/300/200?random=3']
    },
    {
      id: 3,
      propertyTitle: 'غرفة في سكن طلابي بالإسكندرية',
      propertyId: 3,
      city: 'الإسكندرية',
      area: 'سيدي جابر',
      reviewer: {
        name: 'محمود حسن',
        avatar: 'https://ui-avatars.com/api/?name=محمود+حسن&background=FFB347&color=fff&size=150',
        university: 'جامعة الإسكندرية',
        verified: false
      },
      rating: 3,
      date: '2024-01-05',
      title: 'تجربة متوسطة',
      content: 'السكن عادي، لا يوجد شيء مميز. المكان نظيف نسبياً لكن الأثاث قديم. زملاء السكن لطفاء والمنطقة هادئة. السعر مناسب للجودة المقدمة.',
      pros: ['سعر مناسب', 'منطقة هادئة', 'زملاء لطفاء'],
      cons: ['أثاث قديم', 'لا توجد ميزات خاصة'],
      helpful: 12,
      notHelpful: 8,
      images: []
    },
    {
      id: 4,
      propertyTitle: 'شقة طلابية في المنصورة',
      propertyId: 4,
      city: 'المنصورة',
      area: 'وسط البلد',
      reviewer: {
        name: 'نور أحمد',
        avatar: 'https://ui-avatars.com/api/?name=نور+أحمد&background=FFDAB9&color=333&size=150',
        university: 'جامعة المنصورة',
        verified: true
      },
      rating: 5,
      date: '2024-01-01',
      title: 'مكان مثالي للطالبات',
      content: 'شقة رائعة ونظيفة جداً. المالكة متفهمة جداً وتهتم براحة الطالبات. الأمان ممتاز والمنطقة راقية. المطبخ مجهز بالكامل والحمامات نظيفة. أنصح كل الطالبات بهذا المكان.',
      pros: ['نظافة ممتازة', 'أمان عالي', 'مالكة متفهمة', 'منطقة راقية'],
      cons: ['السعر مرتفع قليلاً'],
      helpful: 31,
      notHelpful: 1,
      images: ['https://picsum.photos/300/200?random=4', 'https://picsum.photos/300/200?random=5', 'https://picsum.photos/300/200?random=6']
    },
    {
      id: 5,
      propertyTitle: 'غرفة مشتركة في طنطا',
      propertyId: 5,
      city: 'طنطا',
      area: 'الجيش',
      reviewer: {
        name: 'عمر سالم',
        avatar: 'https://ui-avatars.com/api/?name=عمر+سالم&background=FF6F61&color=fff&size=150',
        university: 'جامعة طنطا',
        verified: true
      },
      rating: 2,
      date: '2023-12-28',
      title: 'تجربة سيئة لا أنصح بها',
      content: 'للأسف التجربة كانت سيئة. المكان غير نظيف والمالك غير متعاون. مشاكل في الكهرباء والماء. زملاء السكن مزعجون ولا يحترمون قوانين السكن. تركت المكان بعد شهر واحد.',
      pros: ['قريب من الجامعة'],
      cons: ['غير نظيف', 'مالك غير متعاون', 'مشاكل في الخدمات', 'زملاء مزعجون'],
      helpful: 19,
      notHelpful: 3,
      images: []
    }
  ]

  const filteredReviews = reviews.filter(review => {
    const matchesSearch = review.propertyTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         review.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         review.reviewer.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRating = !selectedRating || review.rating.toString() === selectedRating
    const matchesCity = !selectedCity || review.city === selectedCity
    
    return matchesSearch && matchesRating && matchesCity
  })

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.date) - new Date(a.date)
      case 'oldest':
        return new Date(a.date) - new Date(b.date)
      case 'highest':
        return b.rating - a.rating
      case 'lowest':
        return a.rating - b.rating
      case 'helpful':
        return b.helpful - a.helpful
      default:
        return 0
    }
  })

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(review => review.rating === rating).length,
    percentage: (reviews.filter(review => review.rating === rating).length / reviews.length) * 100
  }))

  return (
    <div className="min-h-screen bg-light-bg">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-16">
        <div className="container-max section-padding text-center">
          <h1 className="text-4xl font-bold mb-4">تقييمات الطلاب</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            اقرأ تجارب الطلاب الحقيقية واتخذ قراراً مدروساً لاختيار سكنك
          </p>
        </div>
      </section>

      <div className="container-max section-padding py-12">
        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1">
              <input
                type="text"
                placeholder="ابحث في التقييمات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-field w-auto"
              >
                <option value="newest">الأحدث</option>
                <option value="oldest">الأقدم</option>
                <option value="highest">أعلى تقييم</option>
                <option value="lowest">أقل تقييم</option>
                <option value="helpful">الأكثر فائدة</option>
              </select>
            </div>
          </div>

          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                  value={selectedRating}
                  onChange={(e) => setSelectedRating(e.target.value)}
                  className="input-field"
                >
                  <option value="">كل التقييمات</option>
                  <option value="5">5 نجوم</option>
                  <option value="4">4 نجوم</option>
                  <option value="3">3 نجوم</option>
                  <option value="2">2 نجوم</option>
                  <option value="1">1 نجمة</option>
                </select>

                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="input-field"
                >
                  <option value="">كل المدن</option>
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Reviews List */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-text-main">
                التقييمات ({sortedReviews.length})
              </h2>
            </div>

            <div className="space-y-6">
              {sortedReviews.map(review => (
                <div key={review.id} className="card hover:shadow-xl transition-all duration-300">
                  {/* Review Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-3 space-x-reverse">
                      <img
                        src={review.reviewer.avatar}
                        alt={review.reviewer.name}
                        className="w-12 h-12 rounded-full"
                      />
                      <div>
                        <div className="flex items-center space-x-2 space-x-reverse mb-1">
                          <h3 className="font-semibold text-text-main">{review.reviewer.name}</h3>
                          {review.reviewer.verified && (
                            <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                              <span className="text-white text-xs">✓</span>
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{review.reviewer.university}</p>
                        <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-500">
                          <Calendar size={14} />
                          <span>{new Date(review.date).toLocaleDateString('ar-EG')}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 space-x-reverse">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          className={i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Property Info */}
                  <div className="bg-gray-50 rounded-lg p-3 mb-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-text-main">{review.propertyTitle}</h4>
                      <div className="flex items-center space-x-1 space-x-reverse text-sm text-gray-600">
                        <MapPin size={14} />
                        <span>{review.area}, {review.city}</span>
                      </div>
                    </div>
                  </div>

                  {/* Review Content */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-text-main mb-2">{review.title}</h4>
                    <p className="text-gray-700 leading-relaxed mb-4">{review.content}</p>

                    {/* Images */}
                    {review.images.length > 0 && (
                      <div className="flex space-x-2 space-x-reverse mb-4">
                        {review.images.map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`صورة ${index + 1}`}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                        ))}
                      </div>
                    )}

                    {/* Pros and Cons */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      {review.pros.length > 0 && (
                        <div>
                          <h5 className="font-medium text-green-700 mb-2">الإيجابيات:</h5>
                          <ul className="space-y-1">
                            {review.pros.map((pro, index) => (
                              <li key={index} className="text-sm text-green-600 flex items-center space-x-2 space-x-reverse">
                                <span className="text-green-500">+</span>
                                <span>{pro}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {review.cons.length > 0 && (
                        <div>
                          <h5 className="font-medium text-red-700 mb-2">السلبيات:</h5>
                          <ul className="space-y-1">
                            {review.cons.map((con, index) => (
                              <li key={index} className="text-sm text-red-600 flex items-center space-x-2 space-x-reverse">
                                <span className="text-red-500">-</span>
                                <span>{con}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Review Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-4 space-x-reverse">
                      <button className="flex items-center space-x-1 space-x-reverse text-gray-600 hover:text-green-600 transition-colors">
                        <ThumbsUp size={16} />
                        <span className="text-sm">مفيد ({review.helpful})</span>
                      </button>
                      <button className="flex items-center space-x-1 space-x-reverse text-gray-600 hover:text-red-600 transition-colors">
                        <ThumbsDown size={16} />
                        <span className="text-sm">غير مفيد ({review.notHelpful})</span>
                      </button>
                    </div>
                    <button className="text-primary hover:underline text-sm">
                      عرض العقار
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {sortedReviews.length === 0 && (
              <div className="text-center py-16">
                <Search size={64} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-text-main mb-2">
                  لا توجد تقييمات
                </h3>
                <p className="text-gray-600 mb-6">
                  جرب تعديل معايير البحث أو إزالة بعض الفلاتر
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedRating('')
                    setSelectedCity('')
                  }}
                  className="btn-primary"
                >
                  مسح جميع الفلاتر
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Rating Overview */}
            <div className="card">
              <h3 className="text-lg font-semibold text-text-main mb-4">نظرة عامة على التقييمات</h3>
              
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-primary mb-2">
                  {averageRating.toFixed(1)}
                </div>
                <div className="flex items-center justify-center space-x-1 space-x-reverse mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.round(averageRating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <p className="text-gray-600">من أصل {reviews.length} تقييم</p>
              </div>

              <div className="space-y-2">
                {ratingDistribution.map(({ rating, count, percentage }) => (
                  <div key={rating} className="flex items-center space-x-2 space-x-reverse">
                    <span className="text-sm w-8">{rating} ⭐</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-8">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="card">
              <h3 className="text-lg font-semibold text-text-main mb-4">إحصائيات سريعة</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">إجمالي التقييمات</span>
                  <span className="font-semibold text-primary">{reviews.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">المراجعين المتحققين</span>
                  <span className="font-semibold text-primary">
                    {reviews.filter(r => r.reviewer.verified).length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">متوسط الفائدة</span>
                  <span className="font-semibold text-primary">
                    {Math.round(reviews.reduce((sum, r) => sum + r.helpful, 0) / reviews.length)}
                  </span>
                </div>
              </div>
            </div>

            {/* Write Review CTA */}
            <div className="card bg-primary text-white">
              <h3 className="text-lg font-semibold mb-3">شارك تجربتك</h3>
              <p className="text-sm opacity-90 mb-4">
                ساعد الطلاب الآخرين من خلال مشاركة تجربتك في السكن
              </p>
              <button className="bg-white text-primary px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors w-full">
                اكتب تقييماً
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
