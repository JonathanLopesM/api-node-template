// models/client.model.ts
import mongoose, { Schema } from 'mongoose'

// Interface para Cliente (herda de IUser)
export interface IClient {
  email: string
  name: string
  cellphone: string
  password: string
  passwordResetToken: string
  passwordResetExpires: Date
  active: boolean
  tenantId: string
  block: boolean
  scope: string
  averageRating: number
  birthDate: Date
  gender: 'male' | 'female' | 'other'
  appointmentsCount: Number
  absencesCount: Number
  cancelCount: Number
  discountPercent: Number
  totalRevenue: Schema.Types.Decimal128
}

// Schema com campos específicos do Cliente
const clientSchema = new Schema<IClient>(
  {
    email: { type: String },
    name: { type: String, required: true },
    cellphone: { type: String, required: true },
    password: { type: String },
    passwordResetToken: {
      type: String,
      select: false,
    },
    passwordResetExpires: {
      type: Date,
      select: false,
    },
    active: {
      type: Boolean,
      default: true,
    },
    tenantId: {
      type: String,
      ref: 'Tenant',
    },
    block: {
      type: Boolean,
      default: false,
    },
    scope: {
      type: String,
      default: 'admin',
      enum: ['admin', 'professional', 'client'],
    },
    averageRating: { type: Number, default: 0 },
    birthDate: { type: Date },
    gender: {
      type: String,
      enum: ['male', 'female', 'other'],
    },
    appointmentsCount: {
      type: Number,
      default: 0,
    },
    absencesCount: {
      type: Number,
      default: 0,
    },
    cancelCount: {
      type: Number,
      default: 0,
    },
    discountPercent: {
      type: Number,
    },
    totalRevenue: {
      type: Schema.Types.Decimal128,
      default: 0,
    },
  },
  {
    timestamps: true,
    minimize: true,
  }
)

export default mongoose.model<IClient>('Client', clientSchema, 'clients')
