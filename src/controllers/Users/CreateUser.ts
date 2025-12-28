import { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import User from '../../models/User/Professional'
import { createSubscriptionLink } from '../Shared/modules/payment'
import Tenant from '../../models/Tenant'
import Unit from '../../models/Unit'

export const CreateUser = async (req: Request, res: Response) => {
  let {
    email,
    name,
    phone,
    password,
    confirmpassword,
    scope,
    admin,
    events,
    planId,
  } = req.body

  if (!email) {
    return res.status(422).json({ message: 'O email é obrigatório' })
  }
  if (!name) {
    return res.status(422).json({ message: 'O nome é obrigatório' })
  }
  if (!password) {
    return res.status(422).json({ message: 'A Senha é obrigatória' })
  }
  if (!phone) {
    return res
      .status(422)
      .json({ message: 'O Número de telefone é obrigatório' })
  }

  if (!planId) {
    planId = process.env.PLAN_ID
  }

  // check if User exists
  const userExists = await User.findOne({ email: email }, null, { lean: true })
  if (userExists) {
    return res.status(422).json({ message: 'Email já vinculado a uma conta!' })
  }
  // create password
  const salt = await bcrypt.genSalt(12)
  const passwordHash = await bcrypt.hash(password, salt)

  // limpar o number de espçaos
  const cellphone = phone.replace(/\D/g, '')

  //create User
  const user = new User({
    email,
    name,
    cellphone,
    password: passwordHash,
    events,
    isFirstLogin: { step: 1 },
    units: [],
  })

  await user.save()
  const tenantUser = `${user.tenantId}_${planId}_${user._id}`
  const data = await createSubscriptionLink(planId, tenantUser, user.email)
  const { payment_url, status, expire_at, created_at, custom_id, charge } = data
  await Tenant.updateOne(
    { tenantId: user.tenantId },
    {
      $set: {
        payment: {
          payment_url,
          status,
          expire_at,
          created_at,
          custom_id,
          charge,
        },
        planIdActive: planId,
      },
    }
  )

  res.status(201).json({
    message: `Usuário ${name} criado com sucesso, acesse a plataforma`,
    paymentData: {
      payment_url,
      status,
      expire_at,
      created_at,
      custom_id,
      charge,
    },
  })
}
