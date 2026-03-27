import mongoose, { Schema } from 'mongoose'

export interface IRegister {
  tenantId: string
  name: string
  openedBy: mongoose.Schema.Types.ObjectId
  closedBy?: mongoose.Schema.Types.ObjectId
  openedAt: Date
  closedAt?: Date
  status: 'open' | 'closed'
  openingBalance: number
  closingBalance?: number
  createdAt: Date
  updatedAt: Date
}

interface RegisterModel extends mongoose.Model<IRegister> {
  STATUS: typeof STATUS
}

const STATUS = Object.freeze({
  OPEN: 'open',
  CLOSED: 'closed',
})

const registerSchema = new Schema(
  {
    tenantId: {
      type: String,
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      default: 'Caixa Principal',
    },
    openedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Users',
      required: true,
    },
    closedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Users',
    },
    openedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    closedAt: {
      type: Date,
    },
    status: {
      type: String,
      enum: Object.values(STATUS),
      default: STATUS.OPEN,
    },
    openingBalance: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    closingBalance: {
      type: Number,
      min: 0,
    },
  },
  {
    statics: {
      STATUS,
    },
    timestamps: true,
    minimize: true,
  },
)

registerSchema.static('STATUS', STATUS)

// Index for efficient queries
registerSchema.index({ tenantId: 1, status: 1 })
registerSchema.index({ tenantId: 1, openedAt: -1 })

export default mongoose.model<IRegister, RegisterModel>(
  'Register',
  registerSchema,
  'registers',
)
