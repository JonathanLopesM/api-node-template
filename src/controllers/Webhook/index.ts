import { Router } from 'express'
import { PayStatus } from './services/PayStatus'
import { ConfirmManualPayment } from './services/ManualStatus'
import { ConnectionStatus } from './services/evolution/QrCode'

const router = Router()

router.post('/paystatus', PayStatus)
router.get('/paystatus/:chargeId', ConfirmManualPayment)

// Evolutions

router.post('/evolution/status', ConnectionStatus)

export default router
