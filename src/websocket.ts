import { Server, Socket } from 'socket.io'

interface ClientData {
  userId: string
  tenantId: string
}

export const EVENTS = Object.freeze({
  INTANCE_UPDATED: 'INTANCE-UPDATED',
})

const openSocketsClients = new Map<
  string,
  { socket: Socket; tenantId: string }
>()

export const setupSocket = (io: Server) => {
  io.on('connection', (socket: Socket) => {
    // debug: veja o que chegou no handshake
    console.log('[DEBUG] novo connect:', socket.id)
    console.log('[DEBUG] handshake.auth:', socket.handshake.auth)

    const { userId, tenantId } = socket.handshake.auth as {
      userId?: string
      tenantId?: string
    }

    if (!userId || !tenantId) {
      console.log('❌ Conexão sem auth — desconectando', socket.id)
      socket.disconnect()
      return
    }

    openSocketsClients.set(userId, { socket, tenantId })
    console.log(`✅ Usuário ${userId} do tenant ${tenantId} registrado.`)

    socket.on('disconnect', () => {
      openSocketsClients.delete(userId)
      console.log(`🗑️ Usuário ${userId} desconectado e removido do Map`)
    })
  })
}

export const emitToTenant = (tenantId: string, event: string, payload: any) => {
  for (const { socket, tenantId: tId } of openSocketsClients.values()) {
    if (tId === tenantId) {
      socket.emit(event, payload)
    }
  }
}
