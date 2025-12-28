import mongoose, { Schema } from 'mongoose'

export interface IEventsPortifolio {
  serviceId: string
  images: { id: string; url: string; alt: string }
}

export interface IPortfolio {
  tenantId: String
  professional: mongoose.Types.ObjectId
  events: IEventsPortifolio[]
}

const portfolioSchemma = new Schema(
  {
    tenantId: {
      type: String,
      require: true,
    },
    professional: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Users',
      required: true,
    },
    events: {
      type: [
        {
          serviceId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Events',
          },
          images: [{ type: { id: String, url: String, alt: String } }],
        },
      ],
    },
  },
  {
    timestamps: true,
    minimize: true,
  }
)

export default mongoose.model<IPortfolio>(
  'Portfolio',
  portfolioSchemma,
  'portfolio'
)
