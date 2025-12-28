import { Router } from 'express'
import { efipay } from '../../../config/efipay'
import { config } from '../../../config'
import moment from 'moment'

export const createSubscriptionLink = async (
  planId: number,
  clientId: string,
  email: string
) => {
  const baseDate = moment()
  const newDate = baseDate.add(3, 'days').format('YYYY-MM-DD')
  let items
  try {
    const planEntry = config.PLANS_CONFIG.find((planObj: any) =>
      planObj.hasOwnProperty(planId.toString())
    )

    if (planEntry) {
      items = (
        planEntry as Record<
          string,
          { name: string; value: number; amount: number }
        >
      )[planId.toString()]
    }

    if (!items) {
      throw new Error(`Plano com ID ${planId} não encontrado.`)
    }

    const payload = {
      items: [items],
      customer: {
        email,
      },
      metadata: {
        custom_id: clientId,
        notification_url: config.efiWebhookNotification,
      },
      settings: {
        payment_method: 'credit_card' as const,
        expire_at: newDate,
        request_delivery_address: false,
      },
    }

    const resp = await efipay.createOneStepSubscriptionLink(
      { id: planId },
      payload
    )

    return resp.data
  } catch (err) {
    console.error('Erro ao criar link de assinatura:', err)
    throw err // opcional: relança se quiser que o erro continue subindo
  }
}
