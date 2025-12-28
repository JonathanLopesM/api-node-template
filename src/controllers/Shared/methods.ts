import moment from 'moment'

export function calculateEndTime(startTime: string, services: any[]) {
  let totalMinutes = 0
  if (typeof services === 'string') {
    try {
      services = JSON.parse(services)
    } catch (error) {
      console.error('Erro ao fazer JSON.parse de services:', error)
      return startTime // fallback
    }
  }
  // Converte cada runTime para minutos e soma
  services.forEach((service) => {
    if (!service?.runTime) return
    const [hours, minutes] = service.runTime?.split(':').map(Number)
    totalMinutes += hours * 60 + minutes
  })

  // Adiciona os minutos totais ao startTime
  const endTime = moment(startTime, 'HH:mm')
    .add(totalMinutes, 'minutes')
    .format('HH:mm')

  return endTime
}
