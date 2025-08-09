// Import the mock properties from the main properties API
const mockProperties = [
  {
    id: 1,
    title: 'غرفة مشتركة قريبة من جامعة الزقازيق',
    description: 'غرفة مشتركة نظيفة ومريحة في منطقة هادئة قريبة من جامعة الزقازيق. الغرفة مفروشة بالكامل وتحتوي على جميع وسائل الراحة. المنطقة آمنة ومتصلة بوسائل المواصلات.',
    type: 'غرفة مشتركة',
    city: 'الزقازيق',
    area: 'وسط البلد',
    price: 600,
    maxOccupants: 2,
    coordinates: { lat: 30.5852, lng: 31.5048 },
    amenities: ['واي فاي', 'تكييف', 'مطبخ مشترك', 'حمام مشترك', 'أمان 24/7'],
    images: [
      'https://picsum.photos/600/400?random=1',
      'https://picsum.photos/600/400?random=2',
      'https://picsum.photos/600/400?random=3'
    ],
    landlord: {
      name: 'محمد أحمد',
      phone: '+20 123 456 7890',
      email: 'mohamed@example.com',
      rating: 4.7,
      reviewCount: 23
    },
    rating: 4.8,
    reviewCount: 15,
    views: 156,
    available: true,
    createdAt: '2023-12-01T10:00:00Z',
    updatedAt: '2024-01-10T15:30:00Z',
    locationDescription: 'موقع ممتاز في وسط مدينة الزقازيق، قريب من جامعة الزقازيق والخدمات الأساسية مثل المطاعم والمقاهي والصيدليات. المنطقة آمنة ومناسبة للطلاب.',
    reviews: [
      {
        name: 'أحمد محمد',
        rating: 5,
        comment: 'مكان رائع ونظيف، المالك متعاون جداً. الغرفة مريحة والموقع ممتاز قريب من الجامعة.'
      },
      {
        name: 'فاطمة علي',
        rating: 4,
        comment: 'موقع ممتاز قريب من الجامعة، لكن أحياناً يكون هناك ضوضاء من الشارع.'
      },
      {
        name: 'محمود حسن',
        rating: 5,
        comment: 'تجربة رائعة، المالك متفهم والمكان نظيف جداً. أنصح به بشدة.'
      }
    ]
  },
  {
    id: 2,
    title: 'شقة مفروشة للطلاب في القاهرة',
    description: 'شقة مفروشة بالكامل في منطقة المعادي، مناسبة للطلاب. تحتوي على غرفتين وصالة ومطبخ وحمام. المنطقة راقية وآمنة مع سهولة الوصول للجامعات.',
    type: 'شقة كاملة',
    city: 'القاهرة',
    area: 'المعادي',
    price: 2500,
    maxOccupants: 4,
    coordinates: { lat: 29.9602, lng: 31.2569 },
    amenities: ['واي فاي', 'تكييف', 'مطبخ كامل', 'حمام خاص', 'بلكونة', 'موقف سيارات'],
    images: [
      'https://picsum.photos/600/400?random=4',
      'https://picsum.photos/600/400?random=5',
      'https://picsum.photos/600/400?random=6',
      'https://picsum.photos/600/400?random=7'
    ],
    landlord: {
      name: 'فاطمة حسن',
      phone: '+20 111 222 3333',
      email: 'fatma@example.com',
      rating: 4.5,
      reviewCount: 18
    },
    rating: 4.6,
    reviewCount: 12,
    views: 203,
    available: true,
    createdAt: '2023-11-15T09:00:00Z',
    updatedAt: '2024-01-08T12:00:00Z',
    locationDescription: 'منطقة المعادي الراقية، قريبة من الجامعة الأمريكية ووسائل المواصلات. المنطقة هادئة وآمنة مع توفر جميع الخدمات.',
    reviews: [
      {
        name: 'محمود سالم',
        rating: 5,
        comment: 'شقة ممتازة والمنطقة راقية جداً. كل شيء متوفر والمالكة متعاونة.'
      },
      {
        name: 'نور أحمد',
        rating: 4,
        comment: 'مكان جيد لكن السعر مرتفع قليلاً. الشقة نظيفة والموقع ممتاز.'
      }
    ]
  },
  {
    id: 3,
    title: 'غرفة منفردة هادئة في الإسكندرية',
    description: 'غرفة منفردة في منطقة سيدي جابر، هادئة ومناسبة للدراسة. قريبة من جامعة الإسكندرية والبحر. الغرفة مفروشة ونظيفة مع حمام خاص.',
    type: 'غرفة منفردة',
    city: 'الإسكندرية',
    area: 'سيدي جابر',
    price: 1200,
    maxOccupants: 1,
    coordinates: { lat: 31.2001, lng: 29.9187 },
    amenities: ['واي فاي', 'تكييف', 'حمام خاص', 'مكتب دراسة', 'خزانة ملابس'],
    images: [
      'https://picsum.photos/600/400?random=8',
      'https://picsum.photos/600/400?random=9'
    ],
    landlord: {
      name: 'أحمد محمود',
      phone: '+20 100 111 2222',
      email: 'ahmed@example.com',
      rating: 4.8,
      reviewCount: 31
    },
    rating: 4.7,
    reviewCount: 8,
    views: 89,
    available: true,
    createdAt: '2023-10-20T14:00:00Z',
    updatedAt: '2024-01-05T10:15:00Z',
    locationDescription: 'منطقة سيدي جابر الهادئة، قريبة من جامعة الإسكندرية والكورنيش. المنطقة آمنة ومناسبة للدراسة.',
    reviews: [
      {
        name: 'عمر سالم',
        rating: 5,
        comment: 'مكان هادئ جداً ومناسب للدراسة. قريب من البحر والجامعة.'
      }
    ]
  }
]

export default function handler(req, res) {
  const { method, query } = req
  const { id } = query

  if (method === 'GET') {
    // Find property by ID
    const property = mockProperties.find(p => p.id === parseInt(id))

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'العقار غير موجود'
      })
    }

    // Increment views count (in a real app, this would be saved to database)
    property.views += 1

    res.status(200).json(property)

  } else if (method === 'PUT') {
    // Update property
    const propertyIndex = mockProperties.findIndex(p => p.id === parseInt(id))

    if (propertyIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'العقار غير موجود'
      })
    }

    // Update property data
    mockProperties[propertyIndex] = {
      ...mockProperties[propertyIndex],
      ...req.body,
      updatedAt: new Date().toISOString()
    }

    res.status(200).json({
      success: true,
      message: 'تم تحديث العقار بنجاح',
      property: mockProperties[propertyIndex]
    })

  } else if (method === 'DELETE') {
    // Delete property
    const propertyIndex = mockProperties.findIndex(p => p.id === parseInt(id))

    if (propertyIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'العقار غير موجود'
      })
    }

    // Remove property from array
    const deletedProperty = mockProperties.splice(propertyIndex, 1)[0]

    res.status(200).json({
      success: true,
      message: 'تم حذف العقار بنجاح',
      property: deletedProperty
    })

  } else {
    res.setHeader('Allow', ['GET', 'PUT', 'DELETE'])
    res.status(405).json({ message: `Method ${method} not allowed` })
  }
}
