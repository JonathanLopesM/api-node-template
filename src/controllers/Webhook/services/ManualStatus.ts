import { Request, Response } from 'express'
import { efipay } from '../../../config/efipay'

export async function ConfirmManualPayment(req: Request, res: Response) {
  const {
    params: { chargeId },
  } = req
  try {
    const resp = await efipay.settleCharge({ id: Number(chargeId) })

    return res.status(200).json({
      message: 'Cobrança atualizada',
      response: resp,
    })
  } catch (err: any) {
    console.error('Erro ao confirmar pagamento:', err.response?.data || err)
  }
}
