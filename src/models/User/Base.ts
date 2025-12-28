import mongoose, { Schema, Types } from 'mongoose'
import Tenant from '../Tenant'

export interface IUser {
  email: string
  name: string
  cellphone: string
  password?: string
  passwordResetToken: string
  passwordResetExpires: Date
  active: boolean
  tenantId: string
  block: boolean

  scope: string
  averageRating: number
  timezone?: string
}
const userSchema = new Schema<IUser>(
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
  },
  {
    timestamps: true,
    minimize: true,
    discriminatorKey: 'scope',
  }
)

userSchema.pre('save', async function (next) {
  if (!this.tenantId) {
    const tenantId = Math.floor(10000 + Math.random() * 90000).toString()
    await new Tenant({ tenantId: tenantId }).save()
    this.tenantId = tenantId
  }
  next()
})

userSchema.index({ tenantId: 1 })
userSchema.index({ cellphone: 1, tenantId: 1 }, { unique: true })

export default mongoose.model<IUser>('Users', userSchema, 'users')
