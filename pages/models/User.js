import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    match: [/^[0-9]{10,15}$/, 'Please enter a valid phone number']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  university: {
    type: String,
    required: [true, 'University is required']
  },
  city: {
    type: String,
    required: [true, 'City is required']
  },
  studentId: {
    type: String,
    required: [true, 'Student ID is required']
  },
  yearOfStudy: {
    type: String,
    required: [true, 'Year of study is required']
  },
  budget: {
    type: String,
    required: [true, 'Budget is required']
  },
  preferences: {
    roomType: {
      type: String,
      enum: ['غرفة مشتركة', 'غرفة منفردة', 'شقة كاملة']
    },
    gender: {
      type: String,
      enum: ['ذكر', 'أنثى']
    },
    smoking: {
      type: Boolean,
      default: false
    },
    pets: {
      type: Boolean,
      default: false
    }
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  role: {
    type: String,
    enum: ['student', 'landlord'],
    default: 'student'
  }
}, {
  timestamps: true
});

// Index for faster queries
UserSchema.index({ email: 1 });
UserSchema.index({ studentId: 1 });

export default mongoose.models.User || mongoose.model('User', UserSchema);
