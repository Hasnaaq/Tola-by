// Mock properties data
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
    reviews: [
      {
        name: 'أحمد محمد',
        rating: 5,
        comment: 'مكان رائع ونظيف، المالك متعاون جداً'
      },
      {
        name: 'فاطمة علي',
        rating: 4,
        comment: 'موقع ممتاز قريب من الجامعة'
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
    reviews: [
      {
        name: 'محمود سالم',
        rating: 5,
        comment: 'شقة ممتازة والمنطقة راقية'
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
    reviews: []
  },
  {
    id: 4,
    title: 'سكن طلابي مشترك في المنصورة',
    description: 'سكن طلابي مشترك في وسط المنصورة، قريب من جامعة المنصورة. يحتوي على عدة غرف مشتركة مع مرافق مشتركة نظيفة ومريحة.',
    type: 'سكن جامعي',
    city: 'المنصورة',
    area: 'وسط البلد',
    price: 800,
    maxOccupants: 3,
    coordinates: { lat: 31.0409, lng: 31.3785 },
    amenities: ['واي فاي', 'مطبخ مشترك', 'صالة مشتركة', 'أمان 24/7', 'غسالة'],
    images: [
      'https://picsum.photos/600/400?random=10',
      'https://picsum.photos/600/400?random=11',
      'https://picsum.photos/600/400?random=12'
    ],
    landlord: {
      name: 'نور أحمد',
      phone: '+20 122 333 4444',
      email: 'nour@example.com',
      rating: 4.3,
      reviewCount: 27
    },
    rating: 4.4,
    reviewCount: 19,
    views: 134,
    available: true,
    createdAt: '2023-09-10T11:00:00Z',
    updatedAt: '2024-01-12T16:45:00Z',
    reviews: [
      {
        name: 'عمر حسن',
        rating: 4,
        comment: 'مكان جيد والسعر مناسب'
      },
      {
        name: 'مريم خالد',
        rating: 5,
        comment: 'بيئة دراسية ممتازة'
      }
    ]
  },
  {
    id: 5,
    title: 'شقة طلابية في طنطا',
    description: 'شقة مناسبة للطلاب في مدينة طنطا، قريبة من جامعة طنطا. تحتوي على غرفتين وصالة صغيرة ومطبخ. مناسبة لمجموعة من الطلاب.',
    type: 'شقة كاملة',
    city: 'طنطا',
    area: 'الجيش',
    price: 1800,
    maxOccupants: 4,
    coordinates: { lat: 30.7865, lng: 31.0004 },
    amenities: ['واي فاي', 'مطبخ', 'حمام', 'صالة', 'بلكونة صغيرة'],
    images: [
      'https://picsum.photos/600/400?random=13',
      'https://picsum.photos/600/400?random=14'
    ],
    landlord: {
      name: 'سالم محمد',
      phone: '+20 155 666 7777',
      email: 'salem@example.com',
      rating: 4.1,
      reviewCount: 14
    },
    rating: 4.2,
    reviewCount: 11,
    views: 67,
    available: false,
    createdAt: '2023-08-25T13:30:00Z',
    updatedAt: '2024-01-01T09:00:00Z',
    reviews: [
      {
        name: 'ياسمين أحمد',
        rating: 4,
        comment: 'شقة لطيفة لكن تحتاج صيانة بسيطة'
      }
    ]
  },
  {
    id: 6,
    title: 'غرفة مشتركة للطالبات في أسيوط',
    description: 'غرفة مشتركة مخصصة للطالبات في مدينة أسيوط. المكان آمن ونظيف مع إشراف مناسب. قريب من جامعة أسيوط ووسائل المواصلات.',
    type: 'غرفة مشتركة',
    city: 'أسيوط',
    area: 'الوليدية',
    price: 500,
    maxOccupants: 2,
    coordinates: { lat: 27.1809, lng: 31.1837 },
    amenities: ['واي فاي', 'مطبخ مشترك', 'حمام مشترك', 'أمان للطالبات', 'صالة مشتركة'],
    images: [
      'https://picsum.photos/600/400?random=15',
      'https://picsum.photos/600/400?random=16'
    ],
    landlord: {
      name: 'أم محمد',
      phone: '+20 166 777 8888',
      email: 'um.mohamed@example.com',
      rating: 4.9,
      reviewCount: 42
    },
    rating: 4.8,
    reviewCount: 25,
    views: 178,
    available: true,
    createdAt: '2023-07-15T08:00:00Z',
    updatedAt: '2024-01-14T14:20:00Z',
    reviews: [
      {
        name: 'هند سالم',
        rating: 5,
        comment: 'مكان آمن ومريح للطالبات'
      },
      {
        name: 'رنا أحمد',
        rating: 5,
        comment: 'الأم محمد رائعة ومتفهمة'
      }
    ]
  },
  {
    id: 7,
    title: 'استوديو مفروش قريب من جامعة القاهرة',
    description: 'استوديو صغير مفروش بالكامل، مثالي للطالب الذي يفضل الخصوصية. يحتوي على جميع الاحتياجات الأساسية وقريب جداً من جامعة القاهرة.',
    type: 'غرفة منفردة',
    city: 'القاهرة',
    area: 'الجيزة',
    price: 1500,
    maxOccupants: 1,
    coordinates: { lat: 30.0444, lng: 31.2357 },
    amenities: ['واي فاي', 'تكييف', 'حمام خاص', 'مطبخ صغير', 'ثلاجة', 'مكتب'],
    images: [
      'https://picsum.photos/600/400?random=17',
      'https://picsum.photos/600/400?random=18',
      'https://picsum.photos/600/400?random=19'
    ],
    landlord: {
      name: 'خالد حسن',
      phone: '+20 177 888 9999',
      email: 'khaled@example.com',
      rating: 4.6,
      reviewCount: 19
    },
    rating: 4.5,
    reviewCount: 7,
    views: 92,
    available: true,
    createdAt: '2023-12-20T16:00:00Z',
    updatedAt: '2024-01-13T11:30:00Z',
    reviews: [
      {
        name: 'كريم محمد',
        rating: 4,
        comment: 'مكان هادئ ومناسب للدراسة'
      }
    ]
  },
  {
    id: 8,
    title: 'غرفة في بيت عائلة بالزقازيق',
    description: 'غرفة في بيت عائلة مضيافة في الزقازيق. جو عائلي دافئ مع وجبات منزلية. مناسب للطلاب الذين يفضلون الجو العائلي بعيداً عن أهلهم.',
    type: 'غرفة منفردة',
    city: 'الزقازيق',
    area: 'الصاغة',
    price: 900,
    maxOccupants: 1,
    coordinates: { lat: 30.5947, lng: 31.5059 },
    amenities: ['واي فاي', 'وجبات منزلية', 'جو عائلي', 'مكتب دراسة', 'حديقة صغيرة'],
    images: [
      'https://picsum.photos/600/400?random=20',
      'https://picsum.photos/600/400?random=21'
    ],
    landlord: {
      name: 'أبو أحمد',
      phone: '+20 188 999 0000',
      email: 'abu.ahmed@example.com',
      rating: 4.8,
      reviewCount: 35
    },
    rating: 4.9,
    reviewCount: 13,
    views: 145,
    available: true,
    createdAt: '2023-11-01T12:00:00Z',
    updatedAt: '2024-01-11T17:15:00Z',
    reviews: [
      {
        name: 'يوسف علي',
        rating: 5,
        comment: 'عائلة رائعة والأكل لذيذ جداً'
      },
      {
        name: 'حسام محمد',
        rating: 5,
        comment: 'شعرت وكأنني في بيت أهلي'
      }
    ]
  }
]

export default function handler(req, res) {
  const { method, query } = req

  if (method === 'GET') {
    // Filter properties based on query parameters
    let filteredProperties = [...mockProperties]

    // Filter by search query
    if (query.q) {
      const searchTerm = query.q.toLowerCase()
      filteredProperties = filteredProperties.filter(property =>
        property.title.toLowerCase().includes(searchTerm) ||
        property.description.toLowerCase().includes(searchTerm) ||
        property.city.toLowerCase().includes(searchTerm) ||
        property.area.toLowerCase().includes(searchTerm) ||
        property.type.toLowerCase().includes(searchTerm)
      )
    }

    // Filter by city
    if (query.city) {
      filteredProperties = filteredProperties.filter(property =>
        property.city === query.city
      )
    }

    // Filter by area
    if (query.area) {
      filteredProperties = filteredProperties.filter(property =>
        property.area === query.area
      )
    }

    // Filter by type
    if (query.type) {
      filteredProperties = filteredProperties.filter(property =>
        property.type === query.type
      )
    }

    // Filter by price range
    if (query.minPrice) {
      filteredProperties = filteredProperties.filter(property =>
        property.price >= parseInt(query.minPrice)
      )
    }

    if (query.maxPrice) {
      filteredProperties = filteredProperties.filter(property =>
        property.price <= parseInt(query.maxPrice)
      )
    }

    // Filter by availability
    if (query.available !== undefined) {
      const isAvailable = query.available === 'true'
      filteredProperties = filteredProperties.filter(property =>
        property.available === isAvailable
      )
    }

    // Sort results
    const sortBy = query.sortBy || 'newest'
    filteredProperties.sort((a, b) => {
      switch (sortBy) {
        case 'price_low':
          return a.price - b.price
        case 'price_high':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        case 'views':
          return b.views - a.views
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt)
        case 'newest':
        default:
          return new Date(b.createdAt) - new Date(a.createdAt)
      }
    })

    // Pagination
    const page = parseInt(query.page) || 1
    const limit = parseInt(query.limit) || 20
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit

    const paginatedProperties = filteredProperties.slice(startIndex, endIndex)

    res.status(200).json({
      properties: paginatedProperties,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(filteredProperties.length / limit),
        totalItems: filteredProperties.length,
        hasNext: endIndex < filteredProperties.length,
        hasPrev: startIndex > 0
      }
    })

  } else if (method === 'POST') {
    // Add new property
    const newProperty = {
      id: mockProperties.length + 1,
      ...req.body,
      views: 0,
      rating: 0,
      reviewCount: 0,
      reviews: [],
      available: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // In a real app, you would save this to a database
    mockProperties.push(newProperty)

    res.status(201).json({
      success: true,
      message: 'تم إضافة العقار بنجاح',
      property: newProperty
    })

  } else {
    res.setHeader('Allow', ['GET', 'POST'])
    res.status(405).json({ message: `Method ${method} not allowed` })
  }
}
