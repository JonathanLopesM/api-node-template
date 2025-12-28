import { formatForDisplay } from '../../../../lib/formatters'
import UserClient from '../../../../models/User/Client'

export const RegisterClient = async (data: any, tenantId?: string) => {
  const cellphoneFormated = formatForDisplay(data.cellphone)

  const userClient = new UserClient({
    ...data,
    cellphone: cellphoneFormated,
    scope: 'client',
    tenantId,
  })

  await userClient.save()

  return userClient
}
