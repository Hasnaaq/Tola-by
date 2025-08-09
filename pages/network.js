import { useState } from 'react'
import Link from 'next/link'
import { Users, MessageCircle, MapPin, GraduationCap, Search, Filter, Plus, Star } from 'lucide-react'

export default function NetworkPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedUniversity, setSelectedUniversity] = useState('')
  const [selectedCity, setSelectedCity] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const universities = [
    'جامعة الزقازيق',
    'جامعة القاهرة',
    'جامعة الإسكندرية',
    'جامعة المنصورة',
    'جامعة طنطا',
    'جامعة أسيوط'
  ]

  const cities = ['الزقازيق', 'القاهرة', 'الإسكندرية', 'المنصورة', 'طنطا', 'أسيوط']

  const students = [
    {
      id: 1,
      name: 'أحمد محمد',
      university: 'جامعة الزقازيق',
      major: 'هندسة حاسوب',
      year: 'السنة الثالثة',
      city: 'الزقازيق',
      lookingFor: 'غرفة مشتركة',
      budget: '500-800 جنيه',
      interests: ['كرة القدم', 'البرمجة', 'القراءة'],
      avatar: 'https://ui-avatars.com/api/?name=أحمد+محمد&background=FF6F61&color=fff&size=150',
      rating: 4.8,
      verified: true
    },
    {
      id: 2,
      name: 'فاطمة علي',
      university: 'جامعة القاهرة',
      major: 'طب بشري',
      year: 'السنة الثانية',
      city: 'القاهرة',
      lookingFor: 'غرفة منفردة',
      budget: '800-1200 جنيه',
      interests: ['الطبخ', 'الرسم', 'الموسيقى'],
      avatar: 'https://ui-avatars.com/api/?name=فاطمة+علي&background=40E0D0&color=fff&size=150',
      rating: 4.9,
      verified: true
    },
    {
      id: 3,
      name: 'محمود حسن',
      university: 'جامعة الإسكندرية',
      major: 'إدارة أعمال',
      year: 'السنة الأولى',
      city: 'الإسكندرية',
      lookingFor: 'شقة مشتركة',
      budget: '600-1000 جنيه',
      interests: ['السباحة', 'التصوير', 'السفر'],
      avatar: 'https://ui-avatars.com/api/?name=محمود+حسن&background=FFB347&color=fff&size=150',
      rating: 4.7,
      verified: false
    },
    {
      id: 4,
      name: 'نور أحمد',
      university: 'جامعة المنصورة',
      major: 'صيدلة',
      year: 'السنة الرابعة',
      city: 'المنصورة',
      lookingFor: 'غرفة مشتركة',
      budget: '400-700 جنيه',
      interests: ['اليوجا', 'الكتابة', 'التطوع'],
      avatar: 'https://ui-avatars.com/api/?name=نور+أحمد&background=FFDAB9&color=333&size=150',
      rating: 4.6,
      verified: true
    },
    {
      id: 5,
      name: 'عمر سالم',
      university: 'جامعة طنطا',
      major: 'هندسة مدنية',
      year: 'السنة الثالثة',
      city: 'طنطا',
      lookingFor: 'شقة كاملة',
      budget: '1000-1500 جنيه',
      interests: ['كمال الأجسام', 'الألعاب', 'الطبخ'],
      avatar: 'https://ui-avatars.com/api/?name=عمر+سالم&background=FF6F61&color=fff&size=150',
      rating: 4.5,
      verified: true
    },
    {
      id: 6,
      name: 'مريم خالد',
      university: 'جامعة أسيوط',
      major: 'حقوق',
      year: 'السنة الثانية',
      city: 'أسيوط',
      lookingFor: 'غرفة منفردة',
      budget: '500-900 جنيه',
      interests: ['القراءة', 'المناقشة', 'الشطرنج'],
      avatar: 'https://ui-avatars.com/api/?name=مريم+خالد&background=40E0D0&color=fff&size=150',
      rating: 4.8,
      verified: true
    }
  ]

  const groups = [
    {
      id: 1,
      name: 'طلاب جامعة الزقازيق',
      description: 'مجموعة لطلاب جامعة الزقازيق للتواصل ومشاركة السكن',
      members: 1247,
      posts: 89,
      category: 'جامعة',
      image: 'https://picsum.photos/300/200?random=1'
    },
    {
      id: 2,
      name: 'سكن طلابي القاهرة',
      description: 'أفضل خيارات السكن الطلابي في القاهرة الكبرى',
      members: 2156,
      posts: 156,
      category: 'مدينة',
      image: 'https://picsum.photos/300/200?random=2'
    },
    {
      id: 3,
      name: 'طلاب الطب',
      description: 'مجتمع طلاب الطب في جميع أنحاء مصر',
      members: 892,
      posts: 67,
      category: 'تخصص',
      image: 'https://picsum.photos/300/200?random=3'
    },
    {
      id: 4,
      name: 'سكن البنات - الإسكندرية',
      description: 'مجموعة خاصة بالطالبات في الإسكندرية',
      members: 634,
      posts: 45,
      category: 'مدينة',
      image: 'https://picsum.photos/300/200?random=4'
    }
  ]

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.major.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesUniversity = !selectedUniversity || student.university === selectedUniversity
    const matchesCity = !selectedCity || student.city === selectedCity
    
    return matchesSearch && matchesUniversity && matchesCity
  })

  return (
    <div className="min-h-screen bg-light-bg">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-16">
        <div className="container-max section-padding text-center">
          <h1 className="text-4xl font-bold mb-4">شبكة طلابـي</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            تواصل مع طلاب آخرين، اعثر على زملاء السكن، وانضم للمجتمعات الطلابية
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
                placeholder="ابحث عن طلاب أو تخصصات..."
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
              <Link href="/register" className="btn-primary flex items-center space-x-2 space-x-reverse">
                <Plus size={20} />
                <span>انضم للشبكة</span>
              </Link>
            </div>
          </div>

          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <select
                  value={selectedUniversity}
                  onChange={(e) => setSelectedUniversity(e.target.value)}
                  className="input-field"
                >
                  <option value="">كل الجامعات</option>
                  {universities.map(uni => (
                    <option key={uni} value={uni}>{uni}</option>
                  ))}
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Students List */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-text-main">
                الطلاب ({filteredStudents.length})
              </h2>
              <select className="input-field w-auto">
                <option>ترتيب حسب: الأحدث</option>
                <option>التقييم</option>
                <option>الجامعة</option>
                <option>المدينة</option>
              </select>
            </div>

            <div className="space-y-6">
              {filteredStudents.map(student => (
                <div key={student.id} className="card hover:shadow-xl transition-all duration-300">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-shrink-0">
                      <img
                        src={student.avatar}
                        alt={student.name}
                        className="w-20 h-20 rounded-full mx-auto md:mx-0"
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                        <div>
                          <div className="flex items-center space-x-2 space-x-reverse mb-1">
                            <h3 className="text-lg font-semibold text-text-main">{student.name}</h3>
                            {student.verified && (
                              <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xs">✓</span>
                              </div>
                            )}
                          </div>
                          <div className="flex items-center space-x-1 space-x-reverse text-sm text-gray-600">
                            <Star size={14} className="text-yellow-400 fill-current" />
                            <span>{student.rating}</span>
                          </div>
                        </div>
                        <button className="btn-primary mt-2 md:mt-0">
                          تواصل
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <GraduationCap size={16} />
                          <span>{student.university}</span>
                        </div>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <MapPin size={16} />
                          <span>{student.city}</span>
                        </div>
                        <div>
                          <span className="font-medium">التخصص:</span> {student.major}
                        </div>
                        <div>
                          <span className="font-medium">السنة:</span> {student.year}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm mb-3">
                        <div>
                          <span className="font-medium text-text-main">يبحث عن:</span> {student.lookingFor}
                        </div>
                        <div>
                          <span className="font-medium text-text-main">الميزانية:</span> {student.budget}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {student.interests.map((interest, index) => (
                          <span
                            key={index}
                            className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs"
                          >
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredStudents.length === 0 && (
              <div className="text-center py-16">
                <Users size={64} className="text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-text-main mb-2">
                  لا توجد نتائج
                </h3>
                <p className="text-gray-600 mb-6">
                  جرب تعديل معايير البحث أو إزالة بعض الفلاتر
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedUniversity('')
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
            {/* Groups */}
            <div className="card">
              <h3 className="text-lg font-semibold text-text-main mb-4">المجموعات الشعبية</h3>
              <div className="space-y-4">
                {groups.map(group => (
                  <div key={group.id} className="border border-gray-200 rounded-lg p-3 hover:border-primary transition-colors">
                    <div className="flex items-start space-x-3 space-x-reverse">
                      <img
                        src={group.image}
                        alt={group.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-text-main text-sm">{group.name}</h4>
                        <p className="text-xs text-gray-600 mb-2">{group.description}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{group.members} عضو</span>
                          <span>{group.posts} منشور</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn-secondary w-full mt-4">
                عرض جميع المجموعات
              </button>
            </div>

            {/* Quick Stats */}
            <div className="card">
              <h3 className="text-lg font-semibold text-text-main mb-4">إحصائيات سريعة</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">إجمالي الطلاب</span>
                  <span className="font-semibold text-primary">12,847</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">الجامعات</span>
                  <span className="font-semibold text-primary">25</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">المجموعات النشطة</span>
                  <span className="font-semibold text-primary">156</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">المحادثات اليومية</span>
                  <span className="font-semibold text-primary">2,341</span>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="card bg-blue-50 border border-blue-200">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">نصائح للتواصل</h3>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>• كن واضحاً في وصف احتياجاتك</li>
                <li>• اقرأ الملف الشخصي جيداً قبل التواصل</li>
                <li>• كن مهذباً ومحترماً في المحادثات</li>
                <li>• تأكد من التوافق في الاهتمامات</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
