import bcrypt from 'bcrypt'
import { NextFunction, Request, Response } from 'express'
import mongoose from 'mongoose'
import Tenant from '../../../models/Tenant'
import User from '../../../models/User/Professional'
import { createSubscriptionLink } from '../../Shared/modules/payment'

interface SessionWithCallbacks extends mongoose.ClientSession {
  _onCommitted: Array<() => Promise<void>>
  addOnCommitted: (fn: () => Promise<void>) => void
}

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Create a new user
 *     description: Creates a new user account with payment subscription
 *     tags: [Users]
 *     security:
 *       - ApiKeyAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUserRequest'
 *     responses:
 *       201:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Usuário João criado com sucesso, acesse a plataforma
 *                 paymentData:
 *                   $ref: '#/components/schemas/Payment'
 *       422:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
export const CreateUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
  session?: SessionWithCallbacks,
) => {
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

  await user.save({ session })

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
    },
  ).session(session || null)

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
