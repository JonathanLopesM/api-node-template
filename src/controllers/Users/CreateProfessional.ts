import bcrypt from 'bcrypt'
import User from '../../models/User/Professional'
import { Request, Response } from 'express'

export const CreateProfessional = async (req: Request, res: Response) => {
  const {
    name,
    email,
    description,
    password,
    confirmpassword,
    cellphone,
    scope,
    bio,
    profileImage,
    events,
    isAdmin = false,
    onboardingWizard = false,
    units,
  } = req?.body || {}

  if (!email) {
    return res.status(422).json({ message: 'O email é obrigatório' })
  }
  if (!name) {
    return res.status(422).json({ message: 'O nome é obrigatório' })
  }
  if (!onboardingWizard && !password) {
    return res.status(422).json({ message: 'A Senha é obrigatória' })
  }
  if (!onboardingWizard && !cellphone) {
    return res
      .status(422)
      .json({ message: 'O Número de telefone é obrigatório' })
  }
  if (!onboardingWizard && password !== confirmpassword) {
    return res.status(422).json({
      message: 'As senhas não conferem!, Necessário confirmação de senha',
    })
  }

  // check if User exists
  const userExists = await User.findOne(
    { email: email },
    { email: true },
    { autopopulate: false, lean: true }
  )
  if (userExists) {
    return res.status(422).json({ message: 'Email já vinculado a uma conta!' })
  }
  // create password
  const salt = await bcrypt.genSalt(12)
  const passwordHash = await bcrypt.hash(password, salt)

  //create User
  const user = new User({
    bio,
    name,
    email,
    description,
    confirmpassword,
    cellphone,
    scope,
    profileImage,
    password: passwordHash,
    tenantId: req.tenantId,
    notAccessBeta: false,
    events,
    isAdmin,
    isFirstLogin: { step: 1 },
    units,
  })
  await user.save()

  res.status(201).json({
    message: `O Usuário ${name} criado com sucesso`,
  })
}
