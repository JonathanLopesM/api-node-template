// routes.ts
import express from 'express'

import { CreateUser } from '../controllers/Users/CreateUser'
import { GetUsers } from '../controllers/Users/GetUsers'
import { GetOneUser } from '../controllers/Users/GetOneUser'
import { UpdatedOneUser } from '../controllers/Users/UpdatedOneUser'
import { DeleteOneUser } from '../controllers/Users/DeleteOneUser'
import { ValidateUserExist } from '../controllers/Users/ValidateUserExist'
import { CreateProfessional } from '../controllers/Users/CreateProfessional'

import {
  bannerImageUpload,
  profileImageUpload,
} from '../middlewares/UploadImageCloudinary'

import { GetEditProfessional } from '../controllers/Users/GetEditProfessional'
import { GetAddressByCep } from '../controllers/Shared/CepAddress'
import { TenantUpdate } from '../controllers/Tenant/TenantUpdate'
import { TenantGetConfig } from '../controllers/Tenant/TenantGetConfig'
import { CreateClient } from '../controllers/Users/Client/Create'
import { ListExists } from '../controllers/Users/Client/ListExists'

import WebhookRoutes from '../controllers/Webhook'
import AuthRoutes from '../controllers/auth'
import { VerifyUserAppointment } from '../controllers/Users/VerifyUserAppointment'
import { ListClients } from '../controllers/Users/Client/ListClients'
import { RemoveClient } from '../controllers/Users/Client/remove'
import { EditClient } from '../controllers/Users/Client/EditClient'
import { setTenantId } from '../middlewares/setTenantId'

export const router = express.Router()

router.get('/', (req, res) => {
  return res.status(200).json({
    message: 'Bem vindo a api da Atende Por Mim',
  })
})

// CRUD Users
router.get('/usersList', GetUsers) // Lógica para obter todos os usuários
router.get('/editUser/:id', GetEditProfessional) // Lógica para obter todos os usuários
router.get('/users/:id', GetOneUser) // Lógica para obter um usuário por ID

router.post('/users', CreateUser) // Lógica para criar um usuário
router.patch('/users/:id', UpdatedOneUser) // Lógica para atualizar um usuário por ID
router.delete('/users/:id', DeleteOneUser) // Lógica para excluir um usuário por ID

// CRUD professional
router.post('/user/professional', CreateProfessional) // Lógica para criar um usuário Profissonal

// Authentication
router.use('/auth', AuthRoutes)

// inscrição
router.post('/createAccount', CreateUser)

router.post('/upload-profile', profileImageUpload, (req: any, res) => {
  // Aqui, o link da imagem estará disponível em req.profileImageUrl
  res.json({
    message: 'Profile image uploaded successfully!',
    imageUrl: req?.profileImageUrl,
  })
})

router.post('/upload-banner', bannerImageUpload, (req: any, res) => {
  // Aqui, o link da imagem estará disponível em req.bannerImageUrl
  res.json({
    message: 'Banner image uploaded successfully!',
    imageUrl: req?.bannerImageUrl,
  })
})

// Appointments

router.get('/userExist/:email', ValidateUserExist)
router.get('/appointments/verifyUser', VerifyUserAppointment)

//Webhooks
router.use('/webhook', WebhookRoutes)

// brasil api
router.get('/addressByCep/:cep', GetAddressByCep)

// tenant config account
router.get('/configAccount', setTenantId, TenantGetConfig)
router.patch('/configAccount/:tenantId', TenantUpdate)

router.get('/client/list', ListExists)
router.post('/client/create', CreateClient)

router.get('/client/pagelist', ListClients)
router.delete('/client/remove/:id', RemoveClient)
router.patch('/client/edit/:id', EditClient)

export default router
