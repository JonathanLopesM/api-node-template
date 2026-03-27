/**
 * @swagger
 * /addressByCep/{cep}:
 *   get:
 *     summary: Get address by CEP
 *     description: Returns address information for a Brazilian ZIP code (CEP)
 *     tags: [Shared]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: path
 *         name: cep
 *         required: true
 *         schema:
 *           type: string
 *         description: Brazilian ZIP code (CEP)
 *         example: "01310100"
 *     responses:
 *       200:
 *         description: Address found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Endereço encontrado
 *                 address:
 *                   $ref: '#/components/schemas/AddressByCepResponse'
 *       400:
 *         description: Error fetching address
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
import axios from 'axios'
import { Request, Response } from 'express'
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
