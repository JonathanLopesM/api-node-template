import { Request, Response } from 'express'
import Tenant from '../../../../models/Tenant'
import { emitToTenant, EVENTS } from '../../../../websocket'

export const ConnectionStatus = (req: Request, res: Response) => {
  const data = req.body
  // Aqui você pode tratar o evento conforme o tipo
  switch (data.event) {
    case 'qrcode-updated':
      // Lógica para mensagens recebidas
      break
    case 'connection.update':
      // Lógica para status de mensagem
      connection(data)
      break
    // Adicione outros casos conforme necessário
  }

  res.sendStatus(200)
}

export const connection = async (data: {
  instance: string
  state: string
  event: string
}) => {
  const instanceId = data.instance.split('_')[0]
  const tenantExists = await Tenant.findOne(
    {
      tenantId: instanceId,
      instanceConfig: { $exists: true },
    },
    { 'instanceConfig.status': true },
    { autopopulate: false, lean: true }
  )

  await Tenant.updateOne(
    {
      tenantId: instanceId,
    },
    {
      $set: {
        'instanceConfig.status': data.state,
      },
    }
  )

  emitToTenant(instanceId, EVENTS.INTANCE_UPDATED, data)
  // }
}
