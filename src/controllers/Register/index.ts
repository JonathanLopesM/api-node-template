import { Router } from 'express'
import { CloseRegister } from './services/CloseRegister'
import { GetRegisterById } from './services/GetRegisterById'
import { GetRegisters } from './services/GetRegisters'
import { GetRegisterSummary } from './services/GetRegisterSummary'
import { OpenRegister } from './services/OpenRegister'

const router = Router()

/**
 * @swagger
 * /register/open:
 *   post:
 *     summary: Open a cash register
 *     description: Opens a new cash register session (admin only)
 *     tags: [Register]
 *     security:
 *       - ApiKeyAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OpenRegisterRequest'
 *     responses:
 *       201:
 *         description: Register opened successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Caixa aberto com sucesso
 *                 register:
 *                   $ref: '#/components/schemas/Register'
 *       400:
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
router.post('/open', OpenRegister)

/**
 * @swagger
 * /register/close:
 *   post:
 *     summary: Close a cash register
 *     description: Closes the currently open cash register and calculates totals (admin only)
 *     tags: [Register]
 *     security:
 *       - ApiKeyAuth: []
 *     responses:
 *       200:
 *         description: Register closed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Caixa fechado com sucesso
 *                 register:
 *                   $ref: '#/components/schemas/Register'
 *                 summary:
 *                   $ref: '#/components/schemas/RegisterSummary'
 *       400:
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
router.post('/close', CloseRegister)

/**
 * @swagger
 * /register:
 *   get:
 *     summary: List registers
 *     description: Returns a list of registers for the authenticated tenant
 *     tags: [Register]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [open, closed]
 *         description: Filter by status
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter by start date
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter by end date
 *     responses:
 *       200:
 *         description: List of registers
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Caixas encontrados
 *                 registers:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Register'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/', GetRegisters)

/**
 * @swagger
 * /register/current:
 *   get:
 *     summary: Get current open register
 *     description: Returns the currently open register for the tenant
 *     tags: [Register]
 *     security:
 *       - ApiKeyAuth: []
 *     responses:
 *       200:
 *         description: Current register data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Caixa atual encontrado
 *                 register:
 *                   $ref: '#/components/schemas/Register'
 *       404:
 *         description: No open register found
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
router.get('/current', GetRegisterById)

/**
 * @swagger
 * /register/{id}/summary:
 *   get:
 *     summary: Get register summary
 *     description: Returns the financial summary for a specific register
 *     tags: [Register]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Register ID
 *     responses:
 *       200:
 *         description: Register summary
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Resumo do caixa
 *                 summary:
 *                   $ref: '#/components/schemas/RegisterSummary'
 *       404:
 *         description: Register not found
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
router.get('/:id/summary', GetRegisterSummary)

export default router
