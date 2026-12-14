import mongoose, { Schema, models, model } from 'mongoose'
const UserSchema = new Schema(
  {
    name: String,
    email: { type: String, unique: true, required: true, lowercase: true },
    passwordHash: String,
    image: String,
    persona: { type: String, enum: ['developer', 'designer', 'student', 'teacher', 'entrepreneur'], default: 'developer' },
    plan: { type: String, enum: ['free', 'pro', 'studio'], default: 'free' },
    credits: { type: Number, default: 50 },
    brandKit: { colors: [String], handle: String },
    timezone: { type: String, default: 'UTC' },
  },
  { timestamps: true }
)
export const User = models.User || model('User', UserSchema)
