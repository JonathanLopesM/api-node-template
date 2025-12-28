// src/models/unit.model.ts

import mongoose, { Schema, model, Document } from 'mongoose'
import { start } from 'repl'

export interface IAddress {
  street: string
  capacity: string
  neighborhood: string
  city: string
  state: string
}

export interface IUnit extends Document {
  name: string
  address: IAddress
  cellphone: string
  active: boolean
  tenantId: string
  workingHours: {
    start: string
    end: string
  }
}

const AddressSchema = new Schema<IAddress>(
  {
    street: { type: String, required: true },
    capacity: { type: String, required: true },
    neighborhood: { type: String },
    city: { type: String, required: true },
    state: { type: String, required: true },
  },
  { _id: false }
)

const UnitSchema = new Schema<IUnit>(
  {
    name: { type: String, required: true },
    address: { type: AddressSchema, required: true },
    cellphone: { type: String },
    workingHours: {
      type: {
        start: String,
        end: String,
      },
    },
    tenantId: { type: String, required: true },
  },
  { timestamps: true }
)

UnitSchema.index({ tenantId: 1 })
UnitSchema.index({ _id: 1, tenantId: 1 })

// export const UnitModel = model<IUnit>('Unit', UnitSchema)

export default mongoose.model<IUnit>('Unit', UnitSchema, 'unit')
