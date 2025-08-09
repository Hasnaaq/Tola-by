import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Home, Eye, MessageCircle, DollarSign, TrendingUp, Plus, Edit, Trash2, Star, Calendar, Users } from 'lucide-react'

export default function LandlordDashboard() {
  const [activeTab, setActiveTab] = useState('overview')
  const [properties, setProperties] = useState([])

  // Mock landlord data
  const landlord = {
    name: 'محمد أحمد',
    email: 'mohamed@example.com',
    phone: '+20 123 456 7890',
    avatar: 'https://ui-avatars.com/api/?name=محمد+أحمد&background=FF6F61&color=fff&size=150',
    memberSince: '2023-06-01',
    verified: true,
    rating: 4.7,
    totalProperties: 5,
    totalEarnings: 15600
  }

  const mockProperties = [
    {
      id: 1,
      title: 'غرفة مشتركة قريبة من جامعة الزقازيق',
      type: 'غرفة مشتركة',
      price: 600,
      city: 'الزقازيق',
      area: 'وسط البلد',
      status: 'متاح',
      views: 156,
      inquiries: 12,
      rating: 4.8,
      images: ['https://picsum.photos/300/200?random=1'],
      createdAt: '2023-12-01',
      lastUpdated: '2024-01-10'
    },
    {
      id: 2,
      title: 'شقة مفروشة للطلاب',
      type: 'شقة كاملة',
      price: 1200,
      city: 'الزقازيق',
      area: 'الجامعة',
      status: 'مؤجر',
      views: 89,
      inquiries: 8,
      rating: 4.5,
      images: ['https://picsum.photos/300/200?random=2'],
      createdAt: '2023-11-15',
      lastUpdated: '2024-01-05'
    },
    {
      id: 3,
      title: 'غرفة منفردة هادئة',
      type: 'غرفة منفردة',
      price: 800,
      city: 'الزقازيق',
      area: 'المنطقة الشعبية',
      status: 'متاح',
      views: 203,
      inquiries: 15,
      rating: 4.7,
      images: ['https://picsum.photos/300/200?random=3'],
      createdAt: '2023-10-20',
      lastUpdated: '2024-01-12'
    }
  ]

  const messages = [
    {
      id: 1,
      from: 'أحمد محمد',
      property: 'غرفة مشتركة قريبة من جامعة الزقازيق',
      message: 'مرحباً، هل الغرفة متاحة للإيجار؟ أنا طالب في جامعة الزقازيق.',
      date: '2024-01-15',
      unread: true
    },
    {
      id: 2,
      from: 'فاطمة علي',
      property: 'غرفة منفردة هادئة',
      message: 'هل يمكنني معاينة الغرفة غداً؟',
      date: '2024-01-14',
      unread: true
    },
    {
      id: 3,
      from: 'محمود حسن',
      property: 'شقة مفروشة للطلاب',
      message: 'شكراً لك، الشقة رائعة',
      date: '2024-01-13',
      unread: false
    }
  ]

  const analytics = {
    totalViews: 448,
    totalInquiries: 35,
    conversionRate: 7.8,
    averageRating: 4.7,
    monthlyEarnings: 2600,
    occupancyRate: 80
  }

  useEffect(() => {
    setProperties(mockProperties)
  }, [])

  const tabs = [
    { id: 'overview', label: 'نظرة عامة', icon: Home },
    { id: 'properties', label: 'عقاراتي', icon: Home },
    { id: 'messages', label: 'الرسائل', icon: MessageCircle },
    { id: 'analytics', label: 'الإحصائيات', icon: TrendingUp },
    { id: 'earnings', label: 'الأرباح', icon: DollarSign }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'متاح':
        return 'bg-green-100 text-green-800'
      case 'مؤجر':
        return 'bg-blue-100 text-blue-800'
      case 'قيد المراجعة':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-light-bg">
      <div className="container-max section-padding py-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-4 space-x-reverse mb-4 md:mb-0">
              <img
                src={landlord.avatar}
                alt={landlord.name}
                className="w-16 h-16 rounded-full"
              />
              <div>
                <div className="flex items-center space-x-2 space-x-reverse mb-1">
                  <h1 className="text-2xl font-bold text-text-main">مرحباً، {landlord.name}</h1>
                  {landlord.verified && (
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center space-x-4 space-x-reverse text-sm text-gray-600">
                  <div className="flex items-center space-x-1 space-x-reverse">
                    <Star size={14} className="text-yellow-400 fill-current" />
                    <span>{landlord.rating}</span>
                  </div>
                  <span>{landlord.totalProperties} عقار</span>
                  <span>عضو منذ {new Date(landlord.memberSince).toLocaleDateString('ar-EG')}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{landlord.totalEarnings.toLocaleString()}</div>
                <div className="text-sm text-gray-600">إجمالي الأرباح</div>
              </div>
              <Link href="/add-property" className="btn-primary flex items-center space-x-2 space-x-reverse">
                <Plus size={20} />
                <span>أضف عقار</span>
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
                    {tab.id === 'messages' && messages.filter(m => m.unread).length > 0 && (
                      <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center mr-auto">
                        {messages.filter(m => m.unread).length}
                      </span>
                    )}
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
                    <Home size={32} className="text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-text-main">{properties.length}</div>
                    <div className="text-sm text-gray-600">عقاراتي</div>
                  </div>
                  <div className="card text-center">
                    <Eye size={32} className="text-accent mx-auto mb-2" />
                    <div className="text-2xl font-bold text-text-main">{analytics.totalViews}</div>
                    <div className="text-sm text-gray-600">إجمالي المشاهدات</div>
                  </div>
                  <div className="card text-center">
                    <MessageCircle size={32} className="text-secondary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-text-main">{messages.filter(m => m.unread).length}</div>
                    <div className="text-sm text-gray-600">رسائل جديدة</div>
                  </div>
                  <div className="card text-center">
                    <DollarSign size={32} className="text-highlight mx-auto mb-2" />
                    <div className="text-2xl font-bold text-text-main">{analytics.monthlyEarnings}</div>
                    <div className="text-sm text-gray-600">أرباح الشهر</div>
                  </div>
                </div>

                {/* Recent Properties */}
                <div className="card">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-text-main">عقاراتي الأخيرة</h2>
                    <Link href="#" onClick={() => setActiveTab('properties')} className="text-primary hover:underline">
                      عرض الكل
                    </Link>
                  </div>
                  <div className="space-y-4">
                    {properties.slice(0, 3).map(property => (
                      <div key={property.id} className="flex items-center space-x-4 space-x-reverse p-3 border border-gray-200 rounded-lg">
                        <img
                          src={property.images[0]}
                          alt={property.title}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium text-text-main">{property.title}</h3>
                          <div className="flex items-center space-x-4 space-x-reverse text-sm text-gray-600">
                            <span>{property.price} جنيه/شهر</span>
                            <span>{property.views} مشاهدة</span>
                            <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(property.status)}`}>
                              {property.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Messages */}
                <div className="card">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-text-main">الرسائل الأخيرة</h2>
                    <Link href="#" onClick={() => setActiveTab('messages')} className="text-primary hover:underline">
                      عرض الكل
                    </Link>
                  </div>
                  <div className="space-y-3">
                    {messages.slice(0, 3).map(message => (
                      <div key={message.id} className={`p-3 rounded-lg ${message.unread ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'}`}>
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium text-text-main">{message.from}</h4>
                          <span className="text-xs text-gray-500">{new Date(message.date).toLocaleDateString('ar-EG')}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{message.property}</p>
                        <p className="text-sm text-gray-700">{message.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Properties Tab */}
            {activeTab === 'properties' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-text-main">عقاراتي</h2>
                  <Link href="/add-property" className="btn-primary flex items-center space-x-2 space-x-reverse">
                    <Plus size={20} />
                    <span>أضف عقار جديد</span>
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {properties.map(property => (
                    <div key={property.id} className="card hover:shadow-xl transition-all duration-300">
                      <div className="relative mb-4">
                        <img
                          src={property.images[0]}
                          alt={property.title}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                        <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(property.status)}`}>
                          {property.status}
                        </div>
                      </div>

                      <h3 className="text-lg font-semibold text-text-main mb-2">{property.title}</h3>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                        <div>
                          <span className="font-medium">السعر:</span> {property.price} جنيه/شهر
                        </div>
                        <div>
                          <span className="font-medium">النوع:</span> {property.type}
                        </div>
                        <div>
                          <span className="font-medium">المشاهدات:</span> {property.views}
                        </div>
                        <div>
                          <span className="font-medium">الاستفسارات:</span> {property.inquiries}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-1 space-x-reverse">
                          <Star size={14} className="text-yellow-400 fill-current" />
                          <span className="text-sm">{property.rating}</span>
                        </div>
                        <span className="text-xs text-gray-500">
                          آخر تحديث: {new Date(property.lastUpdated).toLocaleDateString('ar-EG')}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <Link href={`/property/${property.id}`} className="btn-secondary flex-1 text-center">
                          عرض
                        </Link>
                        <button className="btn-primary flex items-center space-x-1 space-x-reverse px-3">
                          <Edit size={16} />
                          <span>تعديل</span>
                        </button>
                        <button className="text-red-500 hover:text-red-700 px-3">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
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
                        {message.unread && (
                          <button className="text-gray-500 hover:text-gray-700">
                            تحديد كمقروء
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-text-main">الإحصائيات</h2>

                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="card text-center">
                    <Eye size={32} className="text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-text-main">{analytics.totalViews}</div>
                    <div className="text-sm text-gray-600">إجمالي المشاهدات</div>
                  </div>
                  <div className="card text-center">
                    <MessageCircle size={32} className="text-accent mx-auto mb-2" />
                    <div className="text-2xl font-bold text-text-main">{analytics.totalInquiries}</div>
                    <div className="text-sm text-gray-600">إجمالي الاستفسارات</div>
                  </div>
                  <div className="card text-center">
                    <TrendingUp size={32} className="text-secondary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-text-main">{analytics.conversionRate}%</div>
                    <div className="text-sm text-gray-600">معدل التحويل</div>
                  </div>
                </div>

                {/* Property Performance */}
                <div className="card">
                  <h3 className="text-lg font-semibold text-text-main mb-4">أداء العقارات</h3>
                  <div className="space-y-4">
                    {properties.map(property => (
                      <div key={property.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3 space-x-reverse">
                          <img
                            src={property.images[0]}
                            alt={property.title}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div>
                            <h4 className="font-medium text-text-main">{property.title}</h4>
                            <p className="text-sm text-gray-600">{property.area}, {property.city}</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <div className="font-bold text-primary">{property.views}</div>
                            <div className="text-xs text-gray-600">مشاهدات</div>
                          </div>
                          <div>
                            <div className="font-bold text-accent">{property.inquiries}</div>
                            <div className="text-xs text-gray-600">استفسارات</div>
                          </div>
                          <div>
                            <div className="font-bold text-secondary">{property.rating}</div>
                            <div className="text-xs text-gray-600">تقييم</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Earnings Tab */}
            {activeTab === 'earnings' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-text-main">الأرباح</h2>

                {/* Earnings Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="card text-center">
                    <DollarSign size={32} className="text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-text-main">{analytics.monthlyEarnings.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">أرباح هذا الشهر</div>
                  </div>
                  <div className="card text-center">
                    <TrendingUp size={32} className="text-accent mx-auto mb-2" />
                    <div className="text-2xl font-bold text-text-main">{landlord.totalEarnings.toLocaleString()}</div>
                    <div className="text-sm text-gray-600">إجمالي الأرباح</div>
                  </div>
                  <div className="card text-center">
                    <Users size={32} className="text-secondary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-text-main">{analytics.occupancyRate}%</div>
                    <div className="text-sm text-gray-600">معدل الإشغال</div>
                  </div>
                </div>

                {/* Earnings by Property */}
                <div className="card">
                  <h3 className="text-lg font-semibold text-text-main mb-4">الأرباح حسب العقار</h3>
                  <div className="space-y-4">
                    {properties.map(property => (
                      <div key={property.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3 space-x-reverse">
                          <img
                            src={property.images[0]}
                            alt={property.title}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div>
                            <h4 className="font-medium text-text-main">{property.title}</h4>
                            <p className="text-sm text-gray-600">{property.area}, {property.city}</p>
                          </div>
                        </div>
                        <div className="text-left">
                          <div className="font-bold text-primary">{property.price.toLocaleString()} جنيه/شهر</div>
                          <div className="text-sm text-gray-600">
                            {property.status === 'مؤجر' ? 'نشط' : 'غير نشط'}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Payment History */}
                <div className="card">
                  <h3 className="text-lg font-semibold text-text-main mb-4">تاريخ المدفوعات</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-3 space-x-reverse">
                        <Calendar size={16} className="text-green-600" />
                        <div>
                          <p className="font-medium text-text-main">دفعة شهر يناير</p>
                          <p className="text-sm text-gray-600">شقة مفروشة للطلاب</p>
                        </div>
                      </div>
                      <span className="font-bold text-green-600">+1,200 جنيه</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-3 space-x-reverse">
                        <Calendar size={16} className="text-green-600" />
                        <div>
                          <p className="font-medium text-text-main">دفعة شهر يناير</p>
                          <p className="text-sm text-gray-600">غرفة مشتركة قريبة من الجامعة</p>
                        </div>
                      </div>
                      <span className="font-bold text-green-600">+600 جنيه</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-3 space-x-reverse">
                        <Calendar size={16} className="text-green-600" />
                        <div>
                          <p className="font-medium text-text-main">دفعة شهر يناير</p>
                          <p className="text-sm text-gray-600">غرفة منفردة هادئة</p>
                        </div>
                      </div>
                      <span className="font-bold text-green-600">+800 جنيه</span>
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
