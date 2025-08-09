import { useState } from 'react'
import Link from 'next/link'
import { User, Mail, Phone, MapPin, GraduationCap, Eye, EyeOff } from 'lucide-react'

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    university: '',
    city: '',
    studentId: '',
    yearOfStudy: '',
    budget: '',
    preferences: {
      roomType: '',
      gender: '',
      smoking: false,
      pets: false
    }
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)

  const universities = [
    'جامعة الزقازيق',
    'جامعة القاهرة',
    'جامعة الإسكندرية',
    'جامعة المنصورة',
    'جامعة طنطا',
    'جامعة أسيوط',
    'الجامعة الأمريكية',
    'جامعة النيل'
  ]

  const cities = ['الزقازيق', 'القاهرة', 'الإسكندرية', 'المنصورة', 'طنطا', 'أسيوط']
  const roomTypes = ['غرفة مشتركة', 'غرفة منفردة', 'شقة كاملة']
  const studyYears = ['السنة الأولى', 'السنة الثانية', 'السنة الثالثة', 'السنة الرابعة', 'دراسات عليا']

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    if (name.startsWith('preferences.')) {
      const prefKey = name.split('.')[1]
      setFormData(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          [prefKey]: type === 'checkbox' ? checked : value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert('كلمات المرور غير متطابقة')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          university: formData.university,
          city: formData.city,
          studentId: formData.studentId,
          yearOfStudy: formData.yearOfStudy,
          budget: formData.budget,
          preferences: formData.preferences
        }),
      })

      const data = await response.json()

      if (response.ok) {
        alert('تم التسجيل بنجاح! يمكنك الآن تسجيل الدخول')
        window.location.href = '/student-dashboard'
      } else {
        alert(data.message || 'حدث خطأ أثناء التسجيل')
      }
    } catch (error) {
      console.error('Registration error:', error)
      alert('حدث خطأ في الاتصال بالخادم')
    } finally {
      setLoading(false)
    }
  }

  const nextStep = () => {
    if (step < 3) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  return (
    <div className="min-h-screen bg-light-bg py-12">
      <div className="container-max section-padding">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-text-main mb-2">
              انضم إلى طلابـي
            </h1>
            <p className="text-gray-600">
              سجل الآن واعثر على سكنك المثالي
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">الخطوة {step} من 3</span>
              <span className="text-sm text-gray-600">{Math.round((step / 3) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="card">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Basic Info */}
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-text-main mb-4 flex items-center space-x-2 space-x-reverse">
                    <User size={24} />
                    <span>المعلومات الأساسية</span>
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        الاسم الكامل *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="اكتب اسمك الكامل"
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
                        رقم الهاتف *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="+20 123 456 7890"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        المدينة *
                      </label>
                      <select
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">اختر المدينة</option>
                        {cities.map(city => (
                          <option key={city} value={city}>{city}</option>
                        ))}
                      </select>
                    </div>

                    <div className="relative">
                      <label className="block text-sm font-medium text-text-main mb-2">
                        كلمة المرور *
                      </label>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        required
                        value={formData.password}
                        onChange={handleChange}
                        className="input-field pl-10"
                        placeholder="كلمة مرور قوية"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute left-3 top-9 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>

                    <div className="relative">
                      <label className="block text-sm font-medium text-text-main mb-2">
                        تأكيد كلمة المرور *
                      </label>
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        required
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="input-field pl-10"
                        placeholder="أعد كتابة كلمة المرور"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute left-3 top-9 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Academic Info */}
              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-text-main mb-4 flex items-center space-x-2 space-x-reverse">
                    <GraduationCap size={24} />
                    <span>المعلومات الأكاديمية</span>
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        الجامعة *
                      </label>
                      <select
                        name="university"
                        required
                        value={formData.university}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">اختر الجامعة</option>
                        {universities.map(uni => (
                          <option key={uni} value={uni}>{uni}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        السنة الدراسية *
                      </label>
                      <select
                        name="yearOfStudy"
                        required
                        value={formData.yearOfStudy}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">اختر السنة الدراسية</option>
                        {studyYears.map(year => (
                          <option key={year} value={year}>{year}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        رقم الطالب (اختياري)
                      </label>
                      <input
                        type="text"
                        name="studentId"
                        value={formData.studentId}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="رقم الطالب الجامعي"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        الميزانية الشهرية *
                      </label>
                      <select
                        name="budget"
                        required
                        value={formData.budget}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">اختر الميزانية</option>
                        <option value="أقل من 500">أقل من 500 جنيه</option>
                        <option value="500-1000">500-1000 جنيه</option>
                        <option value="1000-1500">1000-1500 جنيه</option>
                        <option value="1500-2000">1500-2000 جنيه</option>
                        <option value="أكثر من 2000">أكثر من 2000 جنيه</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Preferences */}
              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-text-main mb-4">
                    تفضيلات السكن
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        نوع السكن المفضل
                      </label>
                      <select
                        name="preferences.roomType"
                        value={formData.preferences.roomType}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">اختر نوع السكن</option>
                        {roomTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        الجنس
                      </label>
                      <select
                        name="preferences.gender"
                        value={formData.preferences.gender}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">اختر</option>
                        <option value="ذكر">ذكر</option>
                        <option value="أنثى">أنثى</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <input
                        type="checkbox"
                        id="smoking"
                        name="preferences.smoking"
                        checked={formData.preferences.smoking}
                        onChange={handleChange}
                        className="w-4 h-4 text-primary focus:ring-primary border-gray-300 rounded"
                      />
                      <label htmlFor="smoking" className="text-sm text-text-main">
                        أسمح بالتدخين في السكن
                      </label>
                    </div>

                    <div className="flex items-center space-x-3 space-x-reverse">
                      <input
                        type="checkbox"
                        id="pets"
                        name="preferences.pets"
                        checked={formData.preferences.pets}
                        onChange={handleChange}
                        className="w-4 h-4 text-primary focus:ring-primary border-gray-300 rounded"
                      />
                      <label htmlFor="pets" className="text-sm text-text-main">
                        أسمح بالحيوانات الأليفة
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                <div>
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="btn-secondary"
                    >
                      السابق
                    </button>
                  )}
                </div>

                <div>
                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="btn-primary"
                    >
                      التالي
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary disabled:opacity-50"
                    >
                      {loading ? 'جاري التسجيل...' : 'إنشاء الحساب'}
                    </button>
                  )}
                </div>
              </div>
            </form>

            {/* Login Link */}
            <div className="text-center mt-6 pt-6 border-t border-gray-200">
              <p className="text-gray-600">
                لديك حساب بالفعل؟{' '}
                <Link href="/login" className="text-primary hover:underline font-medium">
                  سجل دخولك هنا
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
