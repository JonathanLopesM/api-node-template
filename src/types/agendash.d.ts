declare module 'agendash' {
  import { Agenda } from 'agenda'
  import { RequestHandler } from 'express'

  function Agendash(
    agenda: Agenda,
    options?: {
      middleware?: RequestHandler
    }
  ): RequestHandler

  export default Agendash
}
