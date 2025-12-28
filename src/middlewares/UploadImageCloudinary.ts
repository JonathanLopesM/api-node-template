import { Request, Response, NextFunction } from 'express'
import { v2 as cloudinary } from 'cloudinary'
import multer from 'multer'
import path from 'path'
import fs from 'fs'

import Tenant from '../models/Tenant'

declare module 'express-serve-static-core' {
  interface Request {
    profileImageUrl?: string
    bannerImageUrl?: string
    tenantId?: string // se você também usa req.tenantId
  }
}

// Configuração do Cloudinary
const configCloudinary = {
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
}
cloudinary.config(configCloudinary)

// Configuração do multer para upload temporário
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.resolve(__dirname, '../assets/temp')

    // Cria a pasta caso não exista
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true })
    }

    cb(null, uploadPath)
  },
  filename: (req, file, cb) =>
    cb(null, Date.now() + '.' + file.originalname.split('.').pop()),
})

const upload = multer({ storage })

export const profileImageUpload = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  upload.single('image')(req as any, res as any, async (err: any) => {
    if (err) return res.status(400).json({ error: err.message })

    if (!req.file) return res.status(400).json({ error: 'No file uploaded' })
    try {
      // Verifica se a imagem enviada é para perfil
      const { type } = req.body // 'type' deve ser enviado no corpo da requisição
      if (!['profile', 'portfolio'].includes(type)) {
        return res.status(400).json({ error: 'Invalid image type' })
      }
      const dataTransform = {
        width: 200,
        height: 200,
        crop: 'fill',
        gravity: 'face',
      }

      if (type == 'portfolio') {
        dataTransform.width = 500
        dataTransform.height = 500
      }
      // Faz o upload e redimensiona a imagem no Cloudinary
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: process.env.FOLDER_SAVE_PROFILE,
        transformation: [dataTransform],
      })

      // Limpa o arquivo temporário
      const fs = require('fs')
      fs.unlinkSync(req.file.path)

      // Adiciona o link da imagem ao objeto de requisição
      req.profileImageUrl = result.secure_url

      // Segue para a próxima middleware/rota
      next()
    } catch (erro) {}
  })
}

export const bannerImageUpload = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  upload.single('single')(req as any, res as any, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message })
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' })
    }

    try {
      // Verifica se a imagem enviada é para perfil
      const { type } = req.body // 'type' deve ser enviado no corpo da requisição
      if (type !== 'banner') {
        return res.status(400).json({ error: 'Invalid image type' })
      }

      // Faz o upload e redimensiona a imagem no Cloudinary
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: process.env.FOLDER_SAVE_PROFILE,
        transformation: [
          { width: 1940, height: 520, crop: 'fill', gravity: 'auto' }, // Redimensiona para 1940x520 cobrindo como um banner
        ],
      })

      // Limpa o arquivo temporário
      const fs = require('fs')
      fs.unlinkSync(req.file.path)

      // Adiciona o link da imagem ao objeto de requisição
      req.bannerImageUrl = result.secure_url

      await Tenant.updateOne(
        { tenantId: req.tenantId },
        {
          bannerImageUrl: result.secure_url,
        }
      )

      // Segue para a próxima middleware/rota
      next()
    } catch (error) {
      console.error('Error uploading image:', error)
      return res.status(500).json({ error: 'Failed to process image' })
    }
  })
}
