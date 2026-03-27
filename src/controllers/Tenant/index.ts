import { Router } from 'express'
import { setTenantId } from '../../middlewares/setTenantId'
import { TenantGetConfig } from './services/TenantGetConfig'
import { TenantUpdate } from './services/TenantUpdate'

const router = Router()

router.get('/configAccount', setTenantId, TenantGetConfig)
router.patch('/configAccount/:tenantId', TenantUpdate)

export default router
