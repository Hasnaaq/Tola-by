import bcrypt from 'bcryptjs';
import connectMongoDB from '../lib/mongodb';
import User from '../models/User';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }

    try {
        await connectMongoDB();

        const {
            name,
            email,
            phone,
            password,
            university,
            city,
            studentId,
            yearOfStudy,
            budget,
            preferences
        } = await req.body;

        // Validate required fields
        if (!name || !email || !phone || !password || !university || !city || !studentId || !yearOfStudy || !budget) {
            return res.status(400).json({
                message: 'جميع الحقول مطلوبة',
                error: 'Missing required fields'
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({
            $or: [
                { email: email.toLowerCase() },
                { studentId: studentId }
            ]
        });

        if (existingUser) {
            if (existingUser.email === email.toLowerCase()) {
                return res.status(400).json({
                    message: 'البريد الإلكتروني مسجل بالفعل',
                    error: 'Email already exists'
                });
            }
            if (existingUser.studentId === studentId) {
                return res.status(400).json({
                    message: 'رقم الطالب مسجل بالفعل',
                    error: 'Student ID already exists'
                });
            }
        }

        // Hash password
        const saltRounds = 12;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create new user
        const newUser = new User({
            name: name.trim(),
            email: email.toLowerCase().trim(),
            phone: phone.trim(),
            password: hashedPassword,
            university: university.trim(),
            city: city.trim(),
            studentId: studentId.trim(),
            yearOfStudy: yearOfStudy.trim(),
            budget: budget.trim(),
            preferences: {
                roomType: preferences?.roomType || '',
                gender: preferences?.gender || '',
                smoking: preferences?.smoking || false,
                pets: preferences?.pets || false
            }
        });

        await newUser.save();

        // Remove password from response
        const userResponse = {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            phone: newUser.phone,
            university: newUser.university,
            city: newUser.city,
            studentId: newUser.studentId,
            yearOfStudy: newUser.yearOfStudy,
            budget: newUser.budget,
            preferences: newUser.preferences,
            isVerified: newUser.isVerified,
            role: newUser.role,
            createdAt: newUser.createdAt
        };

        res.status(201).json({
            message: 'تم إنشاء الحساب بنجاح',
            success: true,
            user: userResponse
        });

    } catch (error) {
        console.error('Registration error:', error);

        // Handle validation errors
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                message: 'خطأ في البيانات المدخلة',
                error: 'Validation error',
                details: errors
            });
        }

        // Handle duplicate key errors
        if (error.code === 11000) {
            const field = Object.keys(error.keyPattern)[0];
            let message = 'البيانات مكررة';

            if (field === 'email') {
                message = 'البريد الإلكتروني مسجل بالفعل';
            } else if (field === 'studentId') {
                message = 'رقم الطالب مسجل بالفعل';
            }

            return res.status(400).json({
                message,
                error: 'Duplicate entry'
            });
        }

        res.status(500).json({
            message: 'حدث خطأ في الخادم',
            error: 'Internal server error'
        });
    }
}
