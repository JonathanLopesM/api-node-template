import mongoose, { Schema } from 'mongoose'
import { IUnit } from './Unit'
import { IProfessional } from './User/Professional'

interface IClientData {
  name: string
  cellphone: string
  email: string
  description: string
}

export interface IAppointment {
  dateTime: Date
  clientId: String
  clientData: IClientData
  timeReserved: string
  startTime: string
  endTime: string
  period: string
  services: string[]
  startDateTime: Date
  endDateTime: Date
  isBlocked: boolean
  confirmed: boolean
  token: string
  name: string
  professional: mongoose.Schema.Types.ObjectId | IProfessional
  cellphone: string
  unit: mongoose.Schema.Types.ObjectId | IUnit
  status: number
  totalAmount?: number
}

interface AppointmentModel extends mongoose.Model<IAppointment> {
  STATUS: typeof STATUS
}
// status
//  0 - não atendido | 1 - atendido | 2 - cancelado | 3 - excluido | 4 - não comparecido | 5 - BLOQUEADO
const STATUS = Object.freeze({
  NOT_ATTEND: 0,
  ATTENDED: 1,
  CANCEL: 2,
  REMOVED: 3,
  DID_NOT_CAME: 4,
  IS_BLOCKED: 5,
})

const STATUS_TRADUCTION = Object.freeze({
  0: 'Não atendido',
  1: 'Atendido',
  2: 'Cancelado',
  3: 'Removido',
  4: 'Não compareceu',
  5: 'Bloqueado',
})
// 0: 'Não atendido',
// 1: 'Atendido',
// 2: 'Cancelado',
// 3: 'Removido',
// 4: 'Não compareceu',
// 5: 'Bloqueado',

const appointmentSchema = new Schema(
  {
    active: {
      type: Boolean,
      default: true,
    },
    startDateTime: {
      type: Date,
      required: true,
    },
    endDateTime: {
      type: Date,
      required: true,
    },
    isBlocked: {
      type: Boolean,
      default: false,
    },
    cellphone: {
      type: String,
      required: function (this: any) {
        return !this.isBlocked
      },
      trim: true,
      set: (value: string) => value.replace(/\D/g, ''),
    },
    email: String,
    name: {
      type: String,
      required: function (this: any) {
        return !this.isBlocked
      },
    },
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    professional: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Users',
      required: true,
    },
    services: {
      type: [mongoose.Schema.Types.ObjectId],
      required: function (this: any) {
        return !this.isBlocked
      },
      ref: 'Event',
    },
    unit: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Unit',
      required: true,
    },
    status: {
      type: Number,
      default: 0,
      enum: Object.values(STATUS),
    },
    totalAmount: {
      type: Number,
      min: 0,
    },
    confirmed: {
      type: Boolean,
      default: false,
    },
    isManual: {
      type: Boolean,
    },
    token: {
      type: String,
    },
    tenantId: {
      type: String,
    },
  },
  {
    statics: {
      STATUS,
      STATUS_TRADUCTION,
    },
    timestamps: true,
    minimize: true,
  },
)

appointmentSchema.static('STATUS', STATUS)
appointmentSchema.static('STATUS_TRADUCTION', STATUS_TRADUCTION)

appointmentSchema.index({ cellphone: 1, tenantId: 1 })
appointmentSchema.index({ token: 1 })

export default mongoose.model<IAppointment, AppointmentModel>(
  'Appointment',
  appointmentSchema,
  'appointments',
)
