import { Router } from 'express'
import { LoginAuth } from './Login'
import { RefreshToken } from './RefreshToken'

const router = Router()

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: User login
 *     description: Authenticates a user and returns access and refresh tokens
 *     tags: [Authentication]
 *     security:
 *       - ApiKeyAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *           example:
 *             email: "user@example.com"
 *             password: "password123"
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *             example:
 *               userData:
 *                 _id: "507f1f77bcf86cd799439011"
 *                 email: "user@example.com"
 *                 name: "John Doe"
 *                 active: true
 *                 block: false
 *                 tenantId: "tenant_123"
 *                 scope: "professional"
 *                 profileImage: "https://res.cloudinary.com/..."
 *                 isAdmin: false
 *                 isFirstLogin:
 *                   step: 1
 *                 hasPaid: true
 *                 payment:
 *                   payment_url: "https://..."
 *                   status: "paid"
 *                   expire_at: "2024-12-31"
 *                   created_at: "2024-01-01T00:00:00.000Z"
 *                   custom_id: "tenant_123_plan_456_user_789"
 *                   charge:
 *                     id: 12345
 *                     status: "paid"
 *                     total: 9990
 *                     parcel: 1
 *               token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *               refreshToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *       404:
 *         description: User not found or invalid credentials
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: "Usuário não encontrado, verifique email/Senha"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               msg: "Aconteceu um erro no servidor, tente novamente mais tarde!"
 */
router.post('/login', LoginAuth)

/**
 * @swagger
 * /auth/refresh-token:
 *   post:
 *     summary: Refresh access token
 *     description: Generates new access and refresh tokens using a valid refresh token
 *     tags: [Authentication]
 *     security:
 *       - ApiKeyAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RefreshTokenRequest'
 *           example:
 *             refreshToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *     responses:
 *       200:
 *         description: Tokens refreshed successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RefreshTokenResponse'
 *             example:
 *               accessToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *               refreshToken: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
 *       401:
 *         description: Refresh token not provided
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: "Refresh token não fornecido"
 *       403:
 *         description: Invalid refresh token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             example:
 *               message: "Refresh token inválido"
 */
router.post('/refresh-token', RefreshToken)

export default router
