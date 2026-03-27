import { Router } from 'express'
import { asyncWrap } from '../../utils/session'
import { CreateProfessional } from './services/CreateProfessional'
import { CreateUser } from './services/CreateUser'
import { DeleteOneUser } from './services/DeleteOneUser'
import { GetEditProfessional } from './services/GetEditProfessional'
import { GetOneUser } from './services/GetOneUser'
import { GetUsers } from './services/GetUsers'
import { UpdatedOneUser } from './services/UpdatedOneUser'
import { ValidateUserExist } from './services/ValidateUserExist'

const router = Router()

router.get('/usersList', asyncWrap(GetUsers))

router.get('/editUser/:id', asyncWrap(GetEditProfessional))

router.get('/users/:id', asyncWrap(GetOneUser))

router.post('/users', asyncWrap(CreateUser))

router.patch('/users/:id', asyncWrap(UpdatedOneUser))

router.delete('/users/:id', asyncWrap(DeleteOneUser))

router.post('/user/professional', asyncWrap(CreateProfessional))

router.get('/userExist/:email', asyncWrap(ValidateUserExist))

export default router
