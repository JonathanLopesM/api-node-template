import { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import jwt, { Secret } from 'jsonwebtoken'
import Users from '../../models/User/Professional'
import Tenant from '../../models/Tenant'

interface ReqBody {
  email: string
  password: string
}
export const LoginAuth = async (req: Request, res: Response) => {
  const { email, password } = req.body as ReqBody
  const secret = process.env.SECRET as Secret

  if (!email) {
    return res.status(404).json({ message: 'O email é obrigatório' })
  }
  if (!password) {
    return res.status(404).json({ message: 'A Senha é obrigatória' })
  }

  const user = await Users.findOne({ email: email }, null, {
    lean: true,
  })
  if (!user) {
    return res
      .status(404)
      .json({ message: 'Usuário não encontrado, verifique email/Senha' })
  }

  const checkPassword = user?.password
    ? await bcrypt.compare(password, user?.password)
    : false
  if (!checkPassword) {
    return res.status(404).json({ message: 'Senha Inválida' })
  }
  const tenantConfig = await Tenant.findOne(
    { tenantId: user.tenantId },
    {
      hasPaid: true,
      payment: true,
    },
    {
      autopopulate: false,
      lean: true,
    }
  )

  var userData = {
    ...tenantConfig,
    _id: user._id,
    email: user.email,
    name: user.name,
    active: user.active,
    block: user.block,
    tenantId: user.tenantId,
    scope: user.scope,
    profileImage: user?.profileImage,
    isAdmin: user?.isAdmin,
    isFirstLogin: user?.isFirstLogin,
  }

  try {
    const token = jwt.sign(
      {
        id: user._id,
      },
      secret,
      { expiresIn: '2h' }
    )

    const refreshToken = jwt.sign(
      { id: user._id },
      process.env.REFRESH_SECRET as Secret,
      { expiresIn: '7d' } // expira em 7 dias
    )

    res.status(200).json({ userData, token, refreshToken })
  } catch (error) {
    res.status(500).json({
      msg: 'Aconteceu um erro no servidor, tente novamente mais tarde!',
    })
  }
}
