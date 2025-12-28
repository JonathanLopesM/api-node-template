import mongoose, { Schema } from 'mongoose'

export interface IEvent {
  title: String
  price: string
  description: String
  tenantId: String
}

const eventSchemma = new Schema(
  {
    title: {
      type: String,
      require: true,
    }, // Avaliador
    price: {
      type: String,
      require: true,
    },
    description: {
      type: String,
      default: '',
    },
    tenantId: {
      type: String,
      require: true,
    },
    runTime: {
      // tempo de execução do evento
      type: String,
    },
  },
  {
    timestamps: true,
    minimize: true,
  }
)

export default mongoose.model<IEvent>('Event', eventSchemma, 'event')
