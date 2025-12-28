import { Router } from 'express'
import { LoginAuth } from './Login'
import { RefreshToken } from './RefreshToken'

const router = Router()

router.post('/login', LoginAuth)
router.post('/refresh-token', RefreshToken)

export default router
