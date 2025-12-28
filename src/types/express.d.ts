import { IUser } from '../models/User/Base' // Substitua pelo tipo correto do seu modelo

declare global {
  namespace Express {
    export interface Request {
      user?: IUser // Adicione o tipo correto aqui
      tenantId?: String
    }
  }
}
