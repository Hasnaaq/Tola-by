import { useState } from 'react'
import { Mail, Phone, MapPin, Send, MessageCircle, HelpCircle, Clock } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    type: 'general'
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const contactTypes = [
    { value: 'general', label: 'استفسار عام' },
    { value: 'support', label: 'دعم فني' },
    { value: 'complaint', label: 'شكوى' },
    { value: 'suggestion', label: 'اقتراح' },
    { value: 'partnership', label: 'شراكة' }
  ]

  const faqs = [
    {
      question: 'كيف يمكنني البحث عن سكن؟',
      answer: 'يمكنك استخدام شريط البحث في الصفحة الرئيسية أو الذهاب إلى صفحة البحث واستخدام الفلاتر المتقدمة للعثور على السكن المناسب.'
    },
    {
      question: 'هل الخدمة مجانية؟',
      answer: 'نعم، البحث عن السكن والتواصل مع الملاك مجاني تماماً للطلاب. نحن نحصل على عمولة بسيطة من الملاك عند إتمام الحجز.'
    },
    {
      question: 'كيف يمكنني إضافة عقاري؟',
      answer: 'اضغط على "أضف سكنك" في القائمة العلوية واتبع الخطوات البسيطة لإضافة عقارك مع الصور والتفاصيل.'
    },
    {
      question: 'هل يمكنني تعديل بيانات العقار؟',
      answer: 'نعم، يمكنك تعديل بيانات العقار من خلال لوحة التحكم الخاصة بك أو التواصل معنا.'
    },
    {
      question: 'كيف يمكنني التأكد من صحة العقار؟',
      answer: 'نحن نراجع جميع العقارات قبل نشرها، كما يمكنك قراءة تقييمات المستأجرين السابقين والتواصل مباشرة مع المالك.'
    },
    {
      question: 'ماذا لو واجهت مشكلة مع المالك؟',
      answer: 'يمكنك التواصل معنا فوراً وسنساعدك في حل المشكلة. لدينا فريق دعم متخصص للتعامل مع هذه الحالات.'
    }
  ]

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSuccess(true)
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          type: 'general'
        })
      }
    } catch (error) {
      console.error('Error sending message:', error)
      alert('حدث خطأ أثناء إرسال الرسالة')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-light-bg">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-16">
        <div className="container-max section-padding text-center">
          <h1 className="text-4xl font-bold mb-4">تواصل معنا</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            نحن هنا لمساعدتك. تواصل معنا في أي وقت وسنرد عليك في أقرب وقت ممكن
          </p>
        </div>
      </section>

      <div className="container-max section-padding py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-text-main mb-6">معلومات التواصل</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-main mb-1">الهاتف</h3>
                    <p className="text-gray-600">+20 123 456 7890</p>
                    <p className="text-sm text-gray-500">متاح 24/7</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-main mb-1">البريد الإلكتروني</h3>
                    <p className="text-gray-600">info@tolaby.com</p>
                    <p className="text-sm text-gray-500">نرد خلال 24 ساعة</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-text-main" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-main mb-1">العنوان</h3>
                    <p className="text-gray-600">الزقازيق، الشرقية، مصر</p>
                    <p className="text-sm text-gray-500">قريب من جامعة الزقازيق</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 space-x-reverse">
                  <div className="w-12 h-12 bg-highlight rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-text-main" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-main mb-1">ساعات العمل</h3>
                    <p className="text-gray-600">الأحد - الخميس: 9:00 - 18:00</p>
                    <p className="text-gray-600">الجمعة - السبت: 10:00 - 16:00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="card">
              <h3 className="text-lg font-semibold text-text-main mb-4">روابط سريعة</h3>
              <div className="space-y-3">
                <a href="/search" className="flex items-center space-x-2 space-x-reverse text-gray-600 hover:text-primary transition-colors">
                  <MessageCircle size={16} />
                  <span>البحث عن سكن</span>
                </a>
                <a href="/add-property" className="flex items-center space-x-2 space-x-reverse text-gray-600 hover:text-primary transition-colors">
                  <MessageCircle size={16} />
                  <span>أضف عقارك</span>
                </a>
                <a href="/student-dashboard" className="flex items-center space-x-2 space-x-reverse text-gray-600 hover:text-primary transition-colors">
                  <MessageCircle size={16} />
                  <span>لوحة الطالب</span>
                </a>
                <a href="/landlord-dashboard" className="flex items-center space-x-2 space-x-reverse text-gray-600 hover:text-primary transition-colors">
                  <MessageCircle size={16} />
                  <span>لوحة المالك</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-2xl font-bold text-text-main mb-6">أرسل لنا رسالة</h2>
              
              {success ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send size={32} className="text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-main mb-2">
                    تم إرسال الرسالة بنجاح!
                  </h3>
                  <p className="text-gray-600 mb-6">
                    شكراً لتواصلك معنا. سنرد عليك في أقرب وقت ممكن.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="btn-primary"
                  >
                    إرسال رسالة أخرى
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        الاسم *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="اكتب اسمك"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        البريد الإلكتروني *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="example@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        رقم الهاتف
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="+20 123 456 7890"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        نوع الاستفسار *
                      </label>
                      <select
                        name="type"
                        required
                        value={formData.type}
                        onChange={handleChange}
                        className="input-field"
                      >
                        {contactTypes.map(type => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-main mb-2">
                      موضوع الرسالة *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="اكتب موضوع الرسالة"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-main mb-2">
                      الرسالة *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="input-field resize-none"
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full flex items-center justify-center space-x-2 space-x-reverse disabled:opacity-50"
                  >
                    {loading ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    ) : (
                      <>
                        <Send size={20} />
                        <span>إرسال الرسالة</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text-main mb-4">الأسئلة الشائعة</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              إجابات على أكثر الأسئلة شيوعاً من طلابنا
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="card">
                <div className="flex items-start space-x-3 space-x-reverse">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <HelpCircle size={16} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-main mb-2">{faq.question}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
