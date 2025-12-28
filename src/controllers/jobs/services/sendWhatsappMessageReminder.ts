import { Job } from 'agenda'
import { sendMessageWhatsapp } from '../../../lib/whatsapp'
import { IUnit } from '../../../models/Unit'

export const jobName = 'send-whatsapp-reminder'

export const handler = async (job: Job) => {
  let { instanceName, phone, name, appointmentTime, professionalName, unit } =
    job.attrs.data as {
      instanceName: string
      phone: string
      name: string
      appointmentTime: string
      professionalName: string
      unit: IUnit
    }
  let localMessage = ''
  if (!instanceName) {
    instanceName = process.env.DEFAULT_INSTANCE || ''
    let address
    if (unit?.address) {
      address = `${unit?.address?.street}, ${unit?.address?.capacity}, ${unit?.address?.city} - ${unit?.address?.state}`
    }
    localMessage = `${professionalName} irá te atender.${
      address ? `\n\nLocal: ${address}` : ''
    }`
  }

  try {
    let message = `Olá ${name}, \n\n Lembramos que seu atendimento será às ${appointmentTime} 🕒 \n\n${localMessage} \n\nAté logo!!`
    sendMessageWhatsapp({
      instanceName,
      cellphone: phone,
      message,
    })
  } catch (error: any) {
    console.error(
      `❌ Falha ao enviar para ${name}:`,
      error.response?.data || error.message
    )
  }
}
