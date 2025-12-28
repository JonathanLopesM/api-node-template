// middleware/tenant.ts
import { Request, Response, NextFunction } from 'express'

export const setTenantId = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const tenantId = req.headers['x-tenant-id']
  if (tenantId && typeof tenantId === 'string') {
    req.tenantId = tenantId
  }
  next()
}
