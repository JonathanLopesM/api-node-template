import mongoose, { Schema } from 'mongoose'

interface IAddress {
  timezone: string //"America/Sao_Paulo",
  zipcode: string //"93534620",
  street: string //"Rua venancio aires",
  number: string //'22',
  neighborhood: string //'São Jorge',
  city: string //'Novo Hamburgo',
  state: string //'43',
  country: string //'Brasil',
  complement: string
}

export interface IInstanceConfig {
  instanceName: string
  cellphone: string
  status: string
  hash: string
  instanceId: string
  active: boolean
  humanService: boolean
  activeAIAgent: boolean
}

export interface IChargePay {
  id: number
  status: string
  total: number
  parcel: number
}

export interface IPayment {
  payment_url: String
  status: String
  expire_at: String
  created_at: Date
  custom_id: String
  charge: IChargePay
}

export interface IFeatures {
  hasInstancesWhatsApp: boolean
  hasMarketing: boolean
}

export interface ITenant {
  title: string
  price: string
  description: string
  tenantId: string
  hasPaid: boolean
  config: Object
  bannerImageUrl: string
  address: IAddress
  businessName: string
  payment: IPayment
  instanceConfig: IInstanceConfig
  features: IFeatures
  marketing: {
    tokensTotal: number
    tokensRemaining: number
  }
  timezone: string
  planIdActive: string
}

// planos
// pro - 2 usuários  | conta, perfil, bot

const tenantSchemma = new Schema<ITenant>(
  {
    tenantId: {
      type: String,
      require: true,
    },
    hasPaid: {
      type: Boolean,
      default: false,
    },
    config: {
      type: {},
    },
    bannerImageUrl: {
      type: String,
    },
    address: {
      type: {
        timezone: String, //"America/Sao_Paulo",
        zipcode: String, //"93534620",
        street: String, //"Rua venancio aires",
        number: String, //'22',
        neighborhood: String, //'São Jorge',
        city: String, //'Novo Hamburgo',
        state: String, //'43',
        complement: String,
      },
    },
    businessName: {
      type: String,
    },
    payment: {
      type: {
        payment_url: String,
        status: String,
        expire_at: String,
        created_at: Date,
        custom_id: String,
        charge: {
          type: {
            id: Number,
            status: String,
            total: Number,
            parcel: Number,
          },
        },
      },
    },
    instanceConfig: {
      type: {
        instanceName: String,
        cellphone: String,
        status: String,
        hash: {
          type: String,
        },
        instanceId: {
          type: String,
        },
        active: {
          type: Boolean,
          default: true,
        },
        humanService: {
          type: Boolean,
          default: false,
        },
        activeAIAgent: {
          type: Boolean,
          default: true,
        },
      },
    },
    features: {
      type: {
        hasInstancesWhatsApp: Boolean,
        hasMarketing: Boolean,
      },
      default: {
        hasInstancesWhatsApp: false,
        hasMarketing: false,
      },
    },
    marketing: {
      type: {
        tokensTotal: Number,
        tokensRemaining: Number,
      },
    },
    planIdActive: {
      type: String,
    },
    timezone: {
      type: String,
      default: 'America/Sao_Paulo',
    },
  },
  {
    timestamps: true,
    minimize: true,
  }
)

tenantSchemma.index({ tenantId: 1 })

export default mongoose.model<ITenant>('Tenant', tenantSchemma, 'tenant')
