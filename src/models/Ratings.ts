import mongoose, { Schema } from 'mongoose'

export interface IRatings {
  userId: String
  rating: Number
  comment: String
}

const ratingSchemma = new Schema(
  {
    profId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    }, // Avaliador
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },
    comment: {
      type: String,
      default: '',
      ref: 'User',
    },
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
    minimize: true,
  }
)

export default mongoose.model<IRatings>('Ratings', ratingSchemma, 'ratings')
