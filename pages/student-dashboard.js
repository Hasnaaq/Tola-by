import { useState, useEffect } from 'react'
import Link from 'next/link'
import { User, Heart, Eye, MessageCircle, Search, Bell, Settings, MapPin, Calendar, Star, Plus } from 'lucide-react'

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [notifications, setNotifications] = useState([])

  // Mock student data
  const student = {
    name: 'أحمد محمد',
    email: 'ahmed@example.com',
    university: 'جامعة الزقازيق',
    year: 'السنة الثالثة',
    major: 'هندسة حاسوب',
    city: 'الزقازيق',
    avatar: 'https://ui-avatars.com/api/?name=أحمد+محمد&background=FF6F61&color=fff&size=150',
    memberSince: '2023-09-01',
    verified: true
  }

  const favoriteProperties = [
    {
      id: 1,
      title: 'غرفة مشتركة قريبة من الجامعة',
      price: 600,
      city: 'الزقازيق',
      area: 'وسط البلد',
      image: 'https://picsum.photos/300/200?random=1',
      rating: 4.8,
      available: true
    },
    {
      id: 2,
      title: 'شقة مفروشة للطلاب',
      price: 1200,
      city: 'الزقازيق',
      area: 'الجامعة',
      image: 'https://picsum.photos/300/200?random=2',
      rating: 4.5,
      available: false
    },
    {
      id: 3,
      title: 'غرفة منفردة هادئة',
      price: 800,
      city: 'الزقازيق',
      area: 'المنطقة الشعبية',
      image: 'https://picsum.photos/300/200?random=3',
      rating: 4.7,
      available: true
    }
  ]

  const recentSearches = [
    { query: 'غرفة مشتركة الزقازيق', date: '2024-01-15', results: 23 },
    { query: 'شقة مفروشة 500-800', date: '2024-01-14', results: 15 },
    { query: 'سكن قريب من الجامعة', date: '2024-01-13', results: 31 }
  ]

  const messages = [
    {
      id: 1,
      from: 'محمد أحمد',
      property: 'غرفة مشتركة قريبة من الجامعة',
      message: 'مرحباً، هل الغرفة متاحة للإيجار؟',
      date: '2024-01-15',
      unread: true
    },
    {
      id: 2,
      from: 'فاطمة علي',
      property: 'شقة مفروشة للطلاب',
      message: 'شكراً لك على الاستفسار، الشقة متاحة',
      date: '2024-01-14',
      unread: false
    }
  ]

  const savedSearches = [
    {
      id: 1,
      name: 'غرف مشتركة الزقازيق',
      filters: { city: 'الزقازيق', type: 'غرفة مشتركة', maxPrice: 800 },
      alertsEnabled: true,
      newResults: 3
    },
    {
      id: 2,
      name: 'شقق مفروشة',
      filters: { type: 'شقة كاملة', minPrice: 1000, maxPrice: 1500 },
      alertsEnabled: false,
      newResults: 0
    }
  ]

  useEffect(() => {
    // Mock notifications
    setNotifications([
      { id: 1, type: 'new_property', message: 'عقار جديد يطابق بحثك المحفوظ', time: '5 دقائق' },
      { id: 2, type: 'message', message: 'رسالة جديدة من مالك عقار', time: '1 ساعة' },
      { id: 3, type: 'favorite', message: 'انخفض سعر أحد العقارات المفضلة', time: '3 ساعات' }
    ])
  }, [])

  const tabs = [
    { id: 'overview', label: 'نظرة عامة', icon: User },
    { id: 'favorites', label: 'المفضلة', icon: Heart },
    { id: 'searches', label: 'عمليات البحث', icon: Search },
    { id: 'messages', label: 'الرسائل', icon: MessageCircle },
    { id: 'settings', label: 'الإعدادات', icon: Settings }
  ]

  return (
    <div className="min-h-screen bg-light-bg">
      <div className="container-max section-padding py-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-4 space-x-reverse mb-4 md:mb-0">
              <img
                src={student.avatar}
                alt={student.name}
                className="w-16 h-16 rounded-full"
              />
              <div>
                <div className="flex items-center space-x-2 space-x-reverse mb-1">
                  <h1 className="text-2xl font-bold text-text-main">مرحباً، {student.name}</h1>
                  {student.verified && (
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>
                <p className="text-gray-600">{student.university} - {student.major}</p>
                <p className="text-sm text-gray-500">عضو منذ {new Date(student.memberSince).toLocaleDateString('ar-EG')}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="relative">
                <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                  <Bell size={20} className="text-gray-600" />
                </button>
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {notifications.length}
                  </span>
                )}
              </div>
              <Link href="/search" className="btn-primary">
                ابحث عن سكن
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card">
              <nav className="space-y-2">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 space-x-reverse px-4 py-3 rounded-lg text-right transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon size={20} />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="card text-center">
                    <Heart size={32} className="text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-text-main">{favoriteProperties.length}</div>
                    <div className="text-sm text-gray-600">عقارات مفضلة</div>
                  </div>
                  <div className="card text-center">
                    <Search size={32} className="text-accent mx-auto mb-2" />
                    <div className="text-2xl font-bold text-text-main">{recentSearches.length}</div>
                    <div className="text-sm text-gray-600">عمليات بحث</div>
                  </div>
                  <div className="card text-center">
                    <MessageCircle size={32} className="text-secondary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-text-main">{messages.filter(m => m.unread).length}</div>
                    <div className="text-sm text-gray-600">رسائل جديدة</div>
                  </div>
                  <div className="card text-center">
                    <Eye size={32} className="text-highlight mx-auto mb-2" />
                    <div className="text-2xl font-bold text-text-main">156</div>
                    <div className="text-sm text-gray-600">مشاهدات</div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="card">
                  <h2 className="text-xl font-semibold text-text-main mb-4">النشاط الأخير</h2>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <Heart size={16} className="text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-text-main">أضفت عقار جديد للمفضلة</p>
                        <p className="text-sm text-gray-500">منذ ساعتين</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                        <Search size={16} className="text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-text-main">بحثت عن "غرفة مشتركة الزقازيق"</p>
                        <p className="text-sm text-gray-500">منذ 5 ساعات</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                        <MessageCircle size={16} className="text-text-main" />
                      </div>
                      <div className="flex-1">
                        <p className="text-text-main">تلقيت رسالة من مالك عقار</p>
                        <p className="text-sm text-gray-500">أمس</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Notifications */}
                <div className="card">
                  <h2 className="text-xl font-semibold text-text-main mb-4">الإشعارات</h2>
                  <div className="space-y-3">
                    {notifications.map(notification => (
                      <div key={notification.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center space-x-3 space-x-reverse">
                          <Bell size={16} className="text-blue-600" />
                          <span className="text-text-main">{notification.message}</span>
                        </div>
                        <span className="text-sm text-gray-500">{notification.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Favorites Tab */}
            {activeTab === 'favorites' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-text-main">العقارات المفضلة</h2>
                  <span className="text-gray-600">{favoriteProperties.length} عقار</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {favoriteProperties.map(property => (
                    <div key={property.id} className="card hover:shadow-xl transition-all duration-300">
                      <div className="relative mb-4">
                        <img
                          src={property.image}
                          alt={property.title}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                        <button className="absolute top-2 left-2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
                          <Heart size={16} className="text-red-500 fill-current" />
                        </button>
                        <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${
                          property.available ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                        }`}>
                          {property.available ? 'متاح' : 'غير متاح'}
                        </div>
                      </div>

                      <h3 className="text-lg font-semibold text-text-main mb-2">{property.title}</h3>
                      
                      <div className="flex items-center space-x-2 space-x-reverse text-gray-600 mb-2">
                        <MapPin size={16} />
                        <span className="text-sm">{property.area}, {property.city}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <span className="text-lg font-bold text-primary">{property.price} جنيه/شهر</span>
                        </div>
                        <div className="flex items-center space-x-1 space-x-reverse">
                          <Star size={14} className="text-yellow-400 fill-current" />
                          <span className="text-sm text-gray-600">{property.rating}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Link href={`/property/${property.id}`} className="btn-primary flex-1 text-center">
                          عرض التفاصيل
                        </Link>
                        <button className="btn-secondary">
                          إزالة
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Searches Tab */}
            {activeTab === 'searches' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-text-main">عمليات البحث</h2>
                  <Link href="/search" className="btn-primary">
                    بحث جديد
                  </Link>
                </div>

                {/* Saved Searches */}
                <div className="card">
                  <h3 className="text-lg font-semibold text-text-main mb-4">عمليات البحث المحفوظة</h3>
                  <div className="space-y-4">
                    {savedSearches.map(search => (
                      <div key={search.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 space-x-reverse mb-2">
                            <h4 className="font-medium text-text-main">{search.name}</h4>
                            {search.newResults > 0 && (
                              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                {search.newResults} جديد
                              </span>
                            )}
                          </div>
                          <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-600">
                            <Bell size={14} />
                            <span>{search.alertsEnabled ? 'الإشعارات مفعلة' : 'الإشعارات معطلة'}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <button className="btn-secondary">
                            تشغيل
                          </button>
                          <button className="text-red-500 hover:text-red-700">
                            حذف
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Searches */}
                <div className="card">
                  <h3 className="text-lg font-semibold text-text-main mb-4">عمليات البحث الأخيرة</h3>
                  <div className="space-y-3">
                    {recentSearches.map((search, index) => (
                      <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <p className="text-text-main">{search.query}</p>
                          <div className="flex items-center space-x-4 space-x-reverse text-sm text-gray-500">
                            <span>{new Date(search.date).toLocaleDateString('ar-EG')}</span>
                            <span>{search.results} نتيجة</span>
                          </div>
                        </div>
                        <button className="text-primary hover:underline">
                          إعادة البحث
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Messages Tab */}
            {activeTab === 'messages' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-text-main">الرسائل</h2>
                  <span className="text-gray-600">{messages.filter(m => m.unread).length} غير مقروءة</span>
                </div>

                <div className="space-y-4">
                  {messages.map(message => (
                    <div key={message.id} className={`card ${message.unread ? 'border-primary' : ''}`}>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3 space-x-reverse">
                          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-sm">
                              {message.from.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-medium text-text-main">{message.from}</h4>
                            <p className="text-sm text-gray-600">{message.property}</p>
                          </div>
                        </div>
                        <div className="text-sm text-gray-500">
                          {new Date(message.date).toLocaleDateString('ar-EG')}
                        </div>
                      </div>
                      <p className="text-gray-700 mb-3">{message.message}</p>
                      <div className="flex gap-2">
                        <button className="btn-primary">
                          رد
                        </button>
                        <button className="btn-secondary">
                          عرض العقار
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-text-main">الإعدادات</h2>

                {/* Profile Settings */}
                <div className="card">
                  <h3 className="text-lg font-semibold text-text-main mb-4">الملف الشخصي</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">الاسم</label>
                      <input
                        type="text"
                        defaultValue={student.name}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">البريد الإلكتروني</label>
                      <input
                        type="email"
                        defaultValue={student.email}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">الجامعة</label>
                      <input
                        type="text"
                        defaultValue={student.university}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">التخصص</label>
                      <input
                        type="text"
                        defaultValue={student.major}
                        className="input-field"
                      />
                    </div>
                  </div>
                  <button className="btn-primary mt-4">
                    حفظ التغييرات
                  </button>
                </div>

                {/* Notification Settings */}
                <div className="card">
                  <h3 className="text-lg font-semibold text-text-main mb-4">إعدادات الإشعارات</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-text-main">إشعارات العقارات الجديدة</span>
                      <input type="checkbox" defaultChecked className="toggle" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-text-main">إشعارات الرسائل</span>
                      <input type="checkbox" defaultChecked className="toggle" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-text-main">إشعارات تغيير الأسعار</span>
                      <input type="checkbox" className="toggle" />
                    </div>
                  </div>
                </div>

                {/* Privacy Settings */}
                <div className="card">
                  <h3 className="text-lg font-semibold text-text-main mb-4">الخصوصية</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-text-main">إظهار الملف الشخصي للآخرين</span>
                      <input type="checkbox" defaultChecked className="toggle" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-text-main">السماح بالرسائل من الملاك</span>
                      <input type="checkbox" defaultChecked className="toggle" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
