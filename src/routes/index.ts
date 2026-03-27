// routes.ts
import express from 'express'

import {
  bannerImageUpload,
  profileImageUpload,
} from '../middlewares/UploadImageCloudinary'

import AppointmentsRoutes from '../controllers/Appointments'
import AuthRoutes from '../controllers/auth'
import ClientsRoutes from '../controllers/Clients'
import FinanceRoutes from '../controllers/Finance'
import RegisterRoutes from '../controllers/Register'
import SharedRoutes from '../controllers/Shared'
import TenantRoutes from '../controllers/Tenant'
import UsersRoutes from '../controllers/Users'
import WebhookRoutes from '../controllers/Webhook'

export const router = express.Router()

router.get('/', (req, res) => {
  return res.status(200).json({
    message: 'Bem vindo a api',
  })
})

// Authentication
router.use('/auth', AuthRoutes)

// Users
router.use('/', UsersRoutes)

// Appointments
router.use('/appointments', AppointmentsRoutes)

// Clients
router.use('/client', ClientsRoutes)

// Shared
router.use('/', SharedRoutes)

// Tenant
router.use('/', TenantRoutes)

// Webhooks
router.use('/webhook', WebhookRoutes)

// Finance
router.use('/finance', FinanceRoutes)

// Register (Cash Register)
router.use('/register', RegisterRoutes)

// inscrição
router.post('/createAccount', UsersRoutes)

// Upload routes
router.post('/upload-profile', profileImageUpload, (req: any, res) => {
  res.json({
    message: 'Profile image uploaded successfully!',
    imageUrl: req?.profileImageUrl,
  })
})

router.post('/upload-banner', bannerImageUpload, (req: any, res) => {
  res.json({
    message: 'Banner image uploaded successfully!',
    imageUrl: req?.bannerImageUrl,
  })
})

export default router
