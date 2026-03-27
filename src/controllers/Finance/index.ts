import { Router } from 'express'
import { CreateFinance } from './services/CreateFinance'
import { GetFinanceById } from './services/GetFinanceById'
import { GetFinances } from './services/GetFinances'
import { UpdateFinanceStatus } from './services/UpdateFinanceStatus'

const router = Router()

/**
 * @swagger
 * /finance:
 *   post:
 *     summary: Create a finance record
 *     description: Creates a new finance record for an appointment
 *     tags: [Finance]
 *     security:
 *       - ApiKeyAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateFinanceRequest'
 *     responses:
 *       201:
 *         description: Finance record created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Registro financeiro criado com sucesso
 *                 finance:
 *                   $ref: '#/components/schemas/Finance'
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
router.post('/', CreateFinance)

/**
 * @swagger
 * /finance:
 *   get:
 *     summary: List finance records
 *     description: Returns a list of finance records for the authenticated tenant
 *     tags: [Finance]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: query
 *         name: registerId
 *         schema:
 *           type: string
 *         description: Filter by register ID
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, paid, cancelled]
 *         description: Filter by status
 *       - in: query
 *         name: professionalId
 *         schema:
 *           type: string
 *         description: Filter by professional ID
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
 *         description: List of finance records
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Registros financeiros encontrados
 *                 finances:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Finance'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/', GetFinances)

/**
 * @swagger
 * /finance/{id}:
 *   get:
 *     summary: Get finance record by ID
 *     description: Returns a single finance record by ID
 *     tags: [Finance]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Finance record ID
 *     responses:
 *       200:
 *         description: Finance record data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Registro financeiro encontrado
 *                 finance:
 *                   $ref: '#/components/schemas/Finance'
 *       404:
 *         description: Finance record not found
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
router.get('/:id', GetFinanceById)

/**
 * @swagger
 * /finance/{id}/status:
 *   patch:
 *     summary: Update finance status
 *     description: Updates the status of a finance record (e.g., mark as paid)
 *     tags: [Finance]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Finance record ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateFinanceStatusRequest'
 *     responses:
 *       200:
 *         description: Finance status updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Status atualizado com sucesso
 *                 finance:
 *                   $ref: '#/components/schemas/Finance'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Finance record not found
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
router.patch('/:id/status', UpdateFinanceStatus)

export default router
