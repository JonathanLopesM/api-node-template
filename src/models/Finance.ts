import mongoose, { Schema } from 'mongoose'

export interface IFinance {
  tenantId: string
  appointmentId: mongoose.Schema.Types.ObjectId
  registerId: mongoose.Schema.Types.ObjectId
  amount: number
  commissionAmount?: number
  professionalId?: mongoose.Schema.Types.ObjectId
  status: 'pending' | 'paid' | 'cancelled'
  paymentMethod: 'cash' | 'card' | 'pix' | 'other'
  paidAt?: Date
  createdAt: Date
  updatedAt: Date
}

interface FinanceModel extends mongoose.Model<IFinance> {
  STATUS: typeof STATUS
  PAYMENT_METHOD: typeof PAYMENT_METHOD
}

const STATUS = Object.freeze({
  PENDING: 'pending',
  PAID: 'paid',
  CANCELLED: 'cancelled',
})

const PAYMENT_METHOD = Object.freeze({
  CASH: 'cash',
  CARD: 'card',
  PIX: 'pix',
  OTHER: 'other',
})

const financeSchema = new Schema(
  {
    tenantId: {
      type: String,
      required: true,
      index: true,
    },
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Appointment',
      required: true,
      index: true,
    },
    registerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Register',
      required: true,
      index: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    commissionAmount: {
      type: Number,
      min: 0,
      default: 0,
    },
    professionalId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Users',
    },
    status: {
      type: String,
      enum: Object.values(STATUS),
      default: STATUS.PENDING,
    },
    paymentMethod: {
      type: String,
      enum: Object.values(PAYMENT_METHOD),
      default: PAYMENT_METHOD.CASH,
    },
    paidAt: {
      type: Date,
    },
  },
  {
    statics: {
      STATUS,
      PAYMENT_METHOD,
    },
    timestamps: true,
    minimize: true,
  },
)

financeSchema.static('STATUS', STATUS)
financeSchema.static('PAYMENT_METHOD', PAYMENT_METHOD)

// Compound indexes for efficient queries
financeSchema.index({ tenantId: 1, registerId: 1 })
financeSchema.index({ tenantId: 1, appointmentId: 1 })
financeSchema.index({ tenantId: 1, status: 1 })
financeSchema.index({ tenantId: 1, professionalId: 1 })

export default mongoose.model<IFinance, FinanceModel>(
  'Finance',
  financeSchema,
  'finances',
)
