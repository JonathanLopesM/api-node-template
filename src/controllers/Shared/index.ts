import { Router } from 'express'
import { GetAddressByCep } from './services/CepAddress'

const router = Router()

router.get('/addressByCep/:cep', GetAddressByCep)

export default router
