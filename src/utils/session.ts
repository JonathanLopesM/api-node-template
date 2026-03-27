import { NextFunction, Request, Response } from 'express'
import mongoose from 'mongoose'

interface SessionWithCallbacks extends mongoose.ClientSession {
  _onCommitted: Array<() => Promise<void>>
  addOnCommitted: (fn: () => Promise<void>) => void
}

/**
 * Wraps an async API method in a database transaction and correctly catch exceptions to pass to Express
 *
 * @param method - API method to wrap (async function)
 * @returns Express middleware function
 *
 * @example
 * // Without session (3 parameters)
 * router.get('/users', asyncWrap(GetUsers))
 *
 * // With session (4 parameters)
 * router.post('/users', asyncWrap(CreateUser))
 */
export const asyncWrap = (method: Function) => {
  if (method.constructor.name !== 'AsyncFunction') {
    throw new Error('The asyncWrap() function only works with async methods')
  }

  return async (req: Request, res: Response, next: NextFunction) => {
    let isOk = true
    const nextProxy = (p?: any) => {
      isOk = !p
      if (p && p.commitTransaction) isOk = true
      next(p)
    }

    const MAX_RETRIES = 3 // Número máximo de tentativas
    let attempts = 0

    while (attempts < MAX_RETRIES) {
      let session: SessionWithCallbacks | undefined // Declaração da session
      try {
        // Caso tenha menos de 4 parâmetros, não abre session
        if (method.length < 4) {
          await method(req, res, nextProxy)
          return
        }

        session = (await mongoose.startSession()) as SessionWithCallbacks
        await session.startTransaction()

        session._onCommitted = []

        session.addOnCommitted = (fn: () => Promise<void>) => {
          if (typeof fn === 'function') session!._onCommitted.push(fn)
        }

        await method(req, res, nextProxy, session)

        if (isOk) {
          await session.commitTransaction()

          // Executa os callbacks após o commit, se existir
          for (const fn of session._onCommitted) {
            try {
              await fn()
              // eslint-disable-next-line
            } catch (error) {}
          }

          return // Sucesso, sai do loop
        } else {
          await session.abortTransaction()
        }
      } catch (e: any) {
        if (session && session.inTransaction()) {
          if (e.commitTransaction) {
            await session.commitTransaction()
          } else {
            await session.abortTransaction()
          }
        }

        if (
          e.message &&
          e.message.startsWith &&
          e.message.startsWith('WriteConflict')
        ) {
          attempts++

          if (attempts < MAX_RETRIES) {
            // Aguarda um pequeno intervalo antes de tentar novamente
            await new Promise((resolve) => setTimeout(resolve, 500))
            continue // Retry
          } else {
            // Log the error after exhausting all retries
            console.error(
              `WriteConflict error after ${MAX_RETRIES} attempts:`,
              req.originalUrl,
            )
          }
        } else {
          next(e) // Propaga outros erros
          return
        }
      } finally {
        if (session) {
          session.endSession()
        }
      }
    }

    // Se atingir o limite de tentativas, lança um erro
    next(new Error('Maximum retry attempts exceeded due to WriteConflict'))
  }
}
