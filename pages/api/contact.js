export default function handler(req, res) {
  const { method } = req

  if (method === 'POST') {
    const { name, email, phone, subject, message, type, propertyId } = req.body

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'الرجاء ملء جميع الحقول المطلوبة'
      })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'البريد الإلكتروني غير صحيح'
      })
    }

    // Create contact record
    const contactRecord = {
      id: Date.now(), // In a real app, use proper ID generation
      name,
      email,
      phone: phone || null,
      subject: subject || 'استفسار عام',
      message,
      type: type || 'general',
      propertyId: propertyId || null,
      createdAt: new Date().toISOString(),
      status: 'new', // new, in_progress, resolved
      priority: 'normal' // low, normal, high
    }

    // In a real application, you would:
    // 1. Save to database
    // 2. Send email notification to admin
    // 3. Send confirmation email to user
    // 4. Add to support ticket system

    console.log('New contact form submission:', contactRecord)

    // Simulate processing time
    setTimeout(() => {
      // Mock email sending logic
      console.log(`Sending confirmation email to ${email}`)
      console.log(`Notifying admin about new contact from ${name}`)
    }, 100)

    // Return success response
    res.status(200).json({
      success: true,
      message: 'تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.',
      contactId: contactRecord.id,
      estimatedResponse: '24 ساعة'
    })

  } else {
    res.setHeader('Allow', ['POST'])
    res.status(405).json({ 
      success: false,
      message: `Method ${method} not allowed` 
    })
  }
}
