import { useState } from 'react'
import { Upload, MapPin, DollarSign, Home, Plus, X, Camera } from 'lucide-react'

export default function AddPropertyPage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: '',
    city: '',
    area: '',
    price: '',
    maxOccupants: '',
    amenities: [],
    images: [],
    coordinates: { lat: '', lng: '' },
    landlord: {
      name: '',
      phone: '',
      email: ''
    }
  })
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [newAmenity, setNewAmenity] = useState('')

  const cities = ['الزقازيق', 'القاهرة', 'الإسكندرية', 'المنصورة', 'طنطا', 'أسيوط']
  const propertyTypes = ['غرفة مشتركة', 'غرفة منفردة', 'شقة كاملة', 'سكن جامعي']
  const commonAmenities = [
    'واي فاي', 'تكييف', 'مطبخ', 'حمام خاص', 'موقف سيارات',
    'أمان 24/7', 'تلفزيون', 'ثلاجة', 'غسالة', 'بلكونة'
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    
    if (name.startsWith('landlord.')) {
      const landlordKey = name.split('.')[1]
      setFormData(prev => ({
        ...prev,
        landlord: {
          ...prev.landlord,
          [landlordKey]: value
        }
      }))
    } else if (name.startsWith('coordinates.')) {
      const coordKey = name.split('.')[1]
      setFormData(prev => ({
        ...prev,
        coordinates: {
          ...prev.coordinates,
          [coordKey]: value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  const addAmenity = (amenity) => {
    if (!formData.amenities.includes(amenity)) {
      setFormData(prev => ({
        ...prev,
        amenities: [...prev.amenities, amenity]
      }))
    }
  }

  const removeAmenity = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.filter(a => a !== amenity)
    }))
  }

  const addCustomAmenity = () => {
    if (newAmenity.trim() && !formData.amenities.includes(newAmenity.trim())) {
      addAmenity(newAmenity.trim())
      setNewAmenity('')
    }
  }

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    // In a real app, you would upload these to a server
    // For now, we'll create object URLs for preview
    const imageUrls = files.map(file => URL.createObjectURL(file))
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...imageUrls]
    }))
  }

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        const result = await response.json()
        alert('تم إضافة العقار بنجاح!')
        window.location.href = `/property/${result.id}`
      }
    } catch (error) {
      console.error('Error adding property:', error)
      alert('حدث خطأ أثناء إضافة العقار')
    } finally {
      setLoading(false)
    }
  }

  const nextStep = () => {
    if (step < 4) setStep(step + 1)
  }

  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }

  return (
    <div className="min-h-screen bg-light-bg py-12">
      <div className="container-max section-padding">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-text-main mb-2">
              أضف عقارك
            </h1>
            <p className="text-gray-600">
              شارك سكنك مع الطلاب واحصل على دخل إضافي
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">الخطوة {step} من 4</span>
              <span className="text-sm text-gray-600">{Math.round((step / 4) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="card">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Basic Info */}
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-text-main mb-4 flex items-center space-x-2 space-x-reverse">
                    <Home size={24} />
                    <span>معلومات العقار</span>
                  </h2>

                  <div>
                    <label className="block text-sm font-medium text-text-main mb-2">
                      عنوان العقار *
                    </label>
                    <input
                      type="text"
                      name="title"
                      required
                      value={formData.title}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="مثال: غرفة مشتركة قريبة من جامعة الزقازيق"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-main mb-2">
                      وصف العقار *
                    </label>
                    <textarea
                      name="description"
                      required
                      rows={4}
                      value={formData.description}
                      onChange={handleChange}
                      className="input-field resize-none"
                      placeholder="اكتب وصفاً مفصلاً عن العقار والمنطقة المحيطة..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        نوع العقار *
                      </label>
                      <select
                        name="type"
                        required
                        value={formData.type}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">اختر نوع العقار</option>
                        {propertyTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        عدد الأشخاص الأقصى *
                      </label>
                      <input
                        type="number"
                        name="maxOccupants"
                        required
                        min="1"
                        max="10"
                        value={formData.maxOccupants}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="عدد الأشخاص"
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

                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        المنطقة *
                      </label>
                      <input
                        type="text"
                        name="area"
                        required
                        value={formData.area}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="مثال: وسط البلد"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-main mb-2">
                      السعر الشهري (جنيه) *
                    </label>
                    <input
                      type="number"
                      name="price"
                      required
                      min="0"
                      value={formData.price}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="السعر بالجنيه المصري"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Amenities */}
              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-text-main mb-4">
                    المرافق والخدمات
                  </h2>

                  <div>
                    <h3 className="text-lg font-medium text-text-main mb-3">المرافق المتاحة</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {commonAmenities.map(amenity => (
                        <button
                          key={amenity}
                          type="button"
                          onClick={() => 
                            formData.amenities.includes(amenity) 
                              ? removeAmenity(amenity) 
                              : addAmenity(amenity)
                          }
                          className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                            formData.amenities.includes(amenity)
                              ? 'border-primary bg-primary text-white'
                              : 'border-gray-200 bg-white text-text-main hover:border-primary'
                          }`}
                        >
                          {amenity}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-text-main mb-3">إضافة مرفق مخصص</h3>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newAmenity}
                        onChange={(e) => setNewAmenity(e.target.value)}
                        className="input-field flex-1"
                        placeholder="اكتب اسم المرفق"
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomAmenity())}
                      />
                      <button
                        type="button"
                        onClick={addCustomAmenity}
                        className="btn-primary flex items-center space-x-1 space-x-reverse"
                      >
                        <Plus size={18} />
                        <span>إضافة</span>
                      </button>
                    </div>
                  </div>

                  {formData.amenities.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium text-text-main mb-3">المرافق المحددة</h3>
                      <div className="flex flex-wrap gap-2">
                        {formData.amenities.map(amenity => (
                          <span
                            key={amenity}
                            className="bg-primary text-white px-3 py-1 rounded-full text-sm flex items-center space-x-1 space-x-reverse"
                          >
                            <span>{amenity}</span>
                            <button
                              type="button"
                              onClick={() => removeAmenity(amenity)}
                              className="hover:bg-white/20 rounded-full p-1"
                            >
                              <X size={14} />
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Images & Location */}
              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-text-main mb-4">
                    الصور والموقع
                  </h2>

                  <div>
                    <label className="block text-sm font-medium text-text-main mb-2">
                      صور العقار *
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                      />
                      <label
                        htmlFor="image-upload"
                        className="cursor-pointer flex flex-col items-center space-y-2"
                      >
                        <Camera size={48} className="text-gray-400" />
                        <span className="text-gray-600">اضغط لرفع الصور</span>
                        <span className="text-sm text-gray-500">PNG, JPG حتى 10MB</span>
                      </label>
                    </div>

                    {formData.images.length > 0 && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                        {formData.images.map((image, index) => (
                          <div key={index} className="relative">
                            <img
                              src={image}
                              alt={`صورة ${index + 1}`}
                              className="w-full h-24 object-cover rounded-lg"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-medium text-text-main mb-3">الموقع الجغرافي (اختياري)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-text-main mb-2">
                          خط العرض
                        </label>
                        <input
                          type="number"
                          step="any"
                          name="coordinates.lat"
                          value={formData.coordinates.lat}
                          onChange={handleChange}
                          className="input-field"
                          placeholder="30.5852"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-main mb-2">
                          خط الطول
                        </label>
                        <input
                          type="number"
                          step="any"
                          name="coordinates.lng"
                          value={formData.coordinates.lng}
                          onChange={handleChange}
                          className="input-field"
                          placeholder="31.5048"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Contact Info */}
              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-text-main mb-4">
                    معلومات التواصل
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        اسم المالك *
                      </label>
                      <input
                        type="text"
                        name="landlord.name"
                        required
                        value={formData.landlord.name}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="الاسم الكامل"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-main mb-2">
                        رقم الهاتف *
                      </label>
                      <input
                        type="tel"
                        name="landlord.phone"
                        required
                        value={formData.landlord.phone}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="+20 123 456 7890"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-text-main mb-2">
                        البريد الإلكتروني *
                      </label>
                      <input
                        type="email"
                        name="landlord.email"
                        required
                        value={formData.landlord.email}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="example@email.com"
                      />
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-medium text-blue-900 mb-2">ملاحظة مهمة</h3>
                    <p className="text-blue-800 text-sm">
                      ستظهر معلومات التواصل للطلاب المهتمين بالعقار. تأكد من صحة البيانات.
                    </p>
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
                  {step < 4 ? (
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
                      {loading ? 'جاري النشر...' : 'نشر العقار'}
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
