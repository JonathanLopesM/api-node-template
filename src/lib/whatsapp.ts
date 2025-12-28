import axios from 'axios'
import { config } from '../config'
import { cleanUpCellphone } from './formatters'

const { apiKey, urlApi, webhookConfig } = config.EVOLUTION_API

export const sendMessageWhatsapp = async ({
  instanceName,
  cellphone,
  message,
}: {
  instanceName: string
  cellphone: string
  message: string
}) => {
  try {
    await axios.post(
      `${urlApi}/message/sendText/${instanceName}`,
      {
        number: `55${cleanUpCellphone(cellphone)}`,
        text: message,
      },
      {
        headers: { apiKey },
      }
    )
  } catch (error: any) {
    console.info(
      JSON.stringify(error, null, 2),
      'JSON.stringify(error,null, 2) ocorreu um erro'
    )
    throw new Error(error)
  }
}
