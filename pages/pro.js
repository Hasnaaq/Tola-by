import { useState } from 'react'
import Link from 'next/link'
import { Crown, Star, Zap, Shield, Eye, MessageCircle, Check, ArrowLeft } from 'lucide-react'

export default function ProPage() {
  const [selectedPlan, setSelectedPlan] = useState('monthly')

  const features = [
    {
      icon: Eye,
      title: 'أولوية في النتائج',
      description: 'عقارك يظهر في المقدمة دائماً'
    },
    {
      icon: Star,
      title: 'شارة مميزة',
      description: 'شارة "طلابـي برو" تزيد الثقة'
    },
    {
      icon: MessageCircle,
      title: 'دعم مخصص',
      description: 'دعم فني مخصص على مدار الساعة'
    },
    {
      icon: Zap,
      title: 'إحصائيات متقدمة',
      description: 'تقارير مفصلة عن أداء عقارك'
    },
    {
      icon: Shield,
      title: 'ضمان الجودة',
      description: 'مراجعة مجانية لعقارك'
    },
    {
      icon: Crown,
      title: 'ميزات حصرية',
      description: 'وصول مبكر للميزات الجديدة'
    }
  ]

  const plans = [
    {
      id: 'monthly',
      name: 'شهري',
      price: 99,
      period: 'شهر',
      popular: false,
      savings: null
    },
    {
      id: 'quarterly',
      name: 'ربع سنوي',
      price: 249,
      period: '3 أشهر',
      popular: true,
      savings: '15%'
    },
    {
      id: 'yearly',
      name: 'سنوي',
      price: 799,
      period: 'سنة',
      popular: false,
      savings: '33%'
    }
  ]

  const testimonials = [
    {
      name: 'أحمد محمود',
      role: 'مالك عقار',
      text: 'بعد الاشتراك في طلابـي برو، زادت استفساراتي 300% وتمكنت من تأجير جميع وحداتي في أسبوع واحد!',
      rating: 5
    },
    {
      name: 'فاطمة علي',
      role: 'مالكة عقار',
      text: 'الدعم المخصص والإحصائيات المتقدمة ساعدتني في تحسين عقاري وزيادة الإيرادات بشكل كبير.',
      rating: 5
    },
    {
      name: 'محمد حسن',
      role: 'مالك عقار',
      text: 'أفضل استثمار قمت به! العائد على الاستثمار كان مذهلاً والخدمة احترافية جداً.',
      rating: 5
    }
  ]

  const faqItems = [
    {
      question: 'ما هو طلابـي برو؟',
      answer: 'طلابـي برو هو اشتراك مدفوع يوفر ميزات متقدمة لأصحاب العقارات لزيادة فرص التأجير والحصول على المزيد من الاستفسارات.'
    },
    {
      question: 'هل يمكنني إلغاء الاشتراك في أي وقت؟',
      answer: 'نعم، يمكنك إلغاء الاشتراك في أي وقت من لوحة التحكم الخاصة بك. لن يتم تجديد الاشتراك تلقائياً بعد الإلغاء.'
    },
    {
      question: 'كيف يتم الدفع؟',
      answer: 'نقبل جميع وسائل الدفع الرئيسية بما في ذلك فيزا وماستركارد والدفع عبر فودافون كاش.'
    },
    {
      question: 'هل هناك ضمان استرداد؟',
      answer: 'نعم، نوفر ضمان استرداد لمدة 30 يوماً إذا لم تكن راضياً عن الخدمة.'
    }
  ]

  return (
    <div className="min-h-screen bg-light-bg">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="container-max section-padding text-center">
          <div className="flex items-center justify-center space-x-2 space-x-reverse mb-4">
            <Crown size={32} className="text-yellow-300" />
            <h1 className="text-4xl md:text-6xl font-bold">طلابـي برو</h1>
          </div>
          <p className="text-xl opacity-90 max-w-3xl mx-auto mb-8">
            ارفع مستوى عقارك واحصل على المزيد من المستأجرين مع الميزات المتقدمة لطلابـي برو
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-secondary">
              ابدأ الآن - تجربة مجانية 7 أيام
            </button>
            <button className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-lg font-medium transition-all duration-200 hover:scale-105">
              شاهد العرض التوضيحي
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-main mb-4">ميزات طلابـي برو</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              احصل على جميع الأدوات التي تحتاجها لتحقيق أقصى استفادة من عقارك
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

      {/* Pricing Section */}
      <section className="py-20 bg-light-bg">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-main mb-4">خطط الاشتراك</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              اختر الخطة التي تناسب احتياجاتك وميزانيتك
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`card relative transition-all duration-300 hover:scale-105 ${
                  plan.popular ? 'ring-2 ring-primary' : ''
                } ${selectedPlan === plan.id ? 'ring-2 ring-accent' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      الأكثر شعبية
                    </span>
                  </div>
                )}

                <div className="text-center">
                  <h3 className="text-xl font-bold text-text-main mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-primary">{plan.price}</span>
                    <span className="text-gray-600"> جنيه/{plan.period}</span>
                  </div>
                  
                  {plan.savings && (
                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium mb-4">
                      وفر {plan.savings}
                    </div>
                  )}

                  <ul className="space-y-3 mb-8 text-right">
                    <li className="flex items-center space-x-2 space-x-reverse">
                      <Check size={16} className="text-green-500 flex-shrink-0" />
                      <span className="text-gray-600">أولوية في النتائج</span>
                    </li>
                    <li className="flex items-center space-x-2 space-x-reverse">
                      <Check size={16} className="text-green-500 flex-shrink-0" />
                      <span className="text-gray-600">شارة مميزة</span>
                    </li>
                    <li className="flex items-center space-x-2 space-x-reverse">
                      <Check size={16} className="text-green-500 flex-shrink-0" />
                      <span className="text-gray-600">إحصائيات متقدمة</span>
                    </li>
                    <li className="flex items-center space-x-2 space-x-reverse">
                      <Check size={16} className="text-green-500 flex-shrink-0" />
                      <span className="text-gray-600">دعم مخصص</span>
                    </li>
                    <li className="flex items-center space-x-2 space-x-reverse">
                      <Check size={16} className="text-green-500 flex-shrink-0" />
                      <span className="text-gray-600">ضمان الجودة</span>
                    </li>
                  </ul>

                  <button
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`w-full py-3 rounded-lg font-medium transition-all duration-200 ${
                      plan.popular
                        ? 'btn-primary'
                        : selectedPlan === plan.id
                        ? 'btn-primary'
                        : 'btn-secondary'
                    }`}
                  >
                    {selectedPlan === plan.id ? 'محدد' : 'اختر هذه الخطة'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="btn-primary text-lg px-8 py-4">
              ابدأ تجربتك المجانية الآن
            </button>
            <p className="text-sm text-gray-500 mt-2">
              لا حاجة لبطاقة ائتمان • إلغاء في أي وقت
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-main mb-4">آراء عملائنا</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              اكتشف كيف ساعد طلابـي برو أصحاب العقارات في تحقيق نتائج مذهلة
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
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-light-bg">
        <div className="container-max section-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text-main mb-4">الأسئلة الشائعة</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              إجابات على أكثر الأسئلة شيوعاً حول طلابـي برو
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {faqItems.map((item, index) => (
              <div key={index} className="card">
                <h3 className="font-semibold text-text-main mb-2">{item.question}</h3>
                <p className="text-gray-600 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-bg text-white">
        <div className="container-max section-padding text-center">
          <h2 className="text-4xl font-bold mb-4">جاهز لتجربة طلابـي برو؟</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            ابدأ تجربتك المجانية اليوم واكتشف الفرق الذي يمكن أن يحدثه طلابـي برو لعقارك
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-secondary">
              ابدأ التجربة المجانية
            </button>
            <Link href="/contact" className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-lg font-medium transition-all duration-200 hover:scale-105 flex items-center justify-center space-x-2 space-x-reverse">
              <span>تواصل معنا</span>
              <ArrowLeft size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
