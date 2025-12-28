import moment from 'moment'

export const toDateUtc = (day: string, dateTime: string) => {
  return moment(`${day}T${dateTime}`, 'YYYY-MM-DDTHH:mm').utc().toDate()
}

export const createDateTime = (day: string, startTime: string) => {
  const cleanTime = startTime.includes('T')
    ? startTime.split('T')[1]
    : startTime

  // Se não tiver segundos explícitos (ex: 13:00), adiciona ":00"
  const timeWithSeconds = /^\d{2}:\d{2}$/.test(cleanTime)
    ? `${cleanTime}:00`
    : cleanTime

  return `${day.split('T')[0]}T${timeWithSeconds}.000-03:00`
}

export const timeToMinutes = (timeStr: string) => {
  const [hours, minutes] = timeStr.split(':').map(Number)
  return hours * 60 + minutes
}

export const isWithinSchedule = (
  time: string,
  schedule: { startTime: string; endTime: string }
) => {
  const timeMinutes = timeToMinutes(time)
  const start = timeToMinutes(schedule.startTime)
  const end = timeToMinutes(schedule.endTime)
  return timeMinutes >= start && timeMinutes < end
}

export const formatForDisplay = (number: string) => {
  let num = number.replace(/\D/g, '').replace(/^55/, '') // remove tudo menos DDD e número
  let ddd = num.slice(0, 2)
  let phone = num.slice(2)

  // Adiciona o 9 se o número tem 8 dígitos (sem o 9)
  if (phone.length === 8) {
    phone = '9' + phone
  }

  return `${ddd}${phone}`
  // return `+55 (${ddd}) ${phone.slice(0, 5)}-${phone.slice(5)}` // formato a ser pensado futuramente
}

export const formatDataFront = (dateformat: string) => {
  const date = dateformat.split('T')[0]
  const [year, month, day] = date.split('-')
  return `${day}/${month}/${year}`
}

export const cleanUpCellphone = (number: string) => {
  let phone = number.replace(/\D/g, '').replace(/^55/, '')

  if (phone.length === 8) {
    phone = '9' + phone
  }
  return phone
}
