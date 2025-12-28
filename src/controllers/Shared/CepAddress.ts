import { Request, Response } from 'express'
import axios from 'axios'

export async function GetAddressByCep(req: Request, res: Response) {
  const {
    params: { cep },
  } = req || {}
  try {
    const cepformat = cep.replace(/\D/g, '')

    const addressComplet = (
      await axios.get(`https://brasilapi.com.br/api/cep/v1/${cepformat}`)
    ).data

    res.status(200).json({
      message: 'Endereço encontrado',
      address: addressComplet,
    })
  } catch (error) {
    res.status(400).json({
      message: 'Ocorreu um erro ao buscar dados da brasil api',
    })
  }
}
