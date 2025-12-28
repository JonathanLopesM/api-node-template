// models/professional.model.ts
import mongoose, { Schema, Types } from 'mongoose'
import UserModel, { IUser } from './Base'

interface ISchedule {
  minAge: number
  maxAge: number
  dayOfWeek: number
  startTime: string
  endTime: string
  breakStartTime: string
  breakEndTime: string
  reopeningPeriod: string
  reopeningDay: string
  reopeningIntervalTimeRange: string
  openingDate: string
  closingDate: string
  intervalTime: string
}
// Interface para Profissional (herda de IUser)
export interface IProfessional extends IUser {
  isAdmin: boolean
  schedules: [ISchedule]
  hasPaid: boolean
  notAccessBeta: boolean
  events: Types.ObjectId[]
  profileImage: string
  bio: string
  description: string
  isFirstLogin: {
    step: number
  }
  units: Types.ObjectId[]
}

// Schema com campos específicos do Profissional
const professionalSchema = new Schema<IProfessional>(
  {
    schedules: [
      {
        minAge: { type: Number, default: 0 }, // Idade mínima permitida
        maxAge: { type: Number, default: 120 }, // Idade máxima permitida
        dayOfWeek: { type: Number, required: true }, // Dia da semana como string (ex: "0" representando domingo)
        startTime: { type: String, required: true }, // Hora de início do trabalho no formato HH:mm
        endTime: { type: String, required: true }, // Hora de término do trabalho no formato HH:mm
        breakStartTime: { type: String, default: '' }, // Hora de início do intervalo no formato HH:mm (pode ser vazio)
        breakEndTime: { type: String, default: '' }, // Hora de término do intervalo no formato HH:mm (pode ser vazio)
        // reopeningPeriod: { type: String, default: '' }, // Período de reabertura (pode ser vazio)
        // reopeningDay: { type: String, default: '' }, // Dia de reabertura (pode ser vazio)
        // reopeningIntervalTimeRange: { type: String, default: '' }, // Intervalo de tempo para reabertura (pode ser vazio)
        // openingDate: { type: Date, required: false }, // Data de abertura no formato ISO
        // closingDate: { type: Date, default: null }, // Data de fechamento no formato ISO (pode ser vazio)
        // intervalTime: { type: String, required: false }, // Intervalo de tempo no formato HH:mm
      },
    ],
    notAccessBeta: {
      type: Boolean,
      default: true,
    },
    isAdmin: {
      type: Boolean,
      default: true,
    },
    profileImage: { type: String },
    bio: { type: String },
    description: { type: String },
    events: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'Event',
      default: [],
    },
    isFirstLogin: {
      type: new mongoose.Schema(
        {
          step: { type: Number, required: true },
        },
        { _id: false }
      ),
    },
    units: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'Unit',
    },
  },
  {
    timestamps: true,
    minimize: true,
  }
)

// Discriminador: o campo `scope` será automaticamente definido como 'professional'
const ProfessionalModel = UserModel.discriminator<IProfessional>(
  'professional',
  professionalSchema
)

export default ProfessionalModel
