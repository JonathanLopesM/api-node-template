// models/client.model.ts
import mongoose, { Schema } from 'mongoose'
import UserModel, { IUser } from './Base'

// Interface para Cliente (herda de IUser)
export interface IClient extends IUser {
  birthDate: Date
  gender: 'male' | 'female' | 'other'
}

// Schema com campos específicos do Cliente
const clientSchema = new Schema<IClient>(
  {
    birthDate: { type: Date },
    gender: {
      type: String,
      enum: ['male', 'female', 'other'],
    },
  },
  {
    timestamps: true,
  }
)

// Discriminador: o campo `scope` será automaticamente definido como 'client'
const ClientModel = UserModel.discriminator<IClient>('client', clientSchema)

export default ClientModel
