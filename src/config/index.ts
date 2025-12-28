import path from 'path'
import plans from './plans.json'
import features from './features.json'
import { pathToFileURL } from 'url' // só se realmente precisar da URL

const certPath =
  process.env.SANDBOX === 'true'
    ? pathToFileURL(path.resolve(__dirname, './certs/homolog.p12')).href
    : pathToFileURL(path.resolve(__dirname, './certs/efipay.p12')).href

export const config = {
  EVOLUTION_API: {
    urlApi: process.env.EVOLUTION_API_URL,
    apiKey: process.env.EVOLUTION_API_APIKEY,
    webhookConfig: {
      enabled: true,
      url: process.env.EVOLUTION_WEBHOOK_N8N,
      headers: {},
      events: [
        'APPLICATION_STARTUP',
        'QRCODE_UPDATED',
        'CONNECTION_UPDATE',
        'MESSAGES_UPSERT',
      ],
      base64: true,
    },
    proxyEvoConfig: {
      evoProxyHost: process.env.PROXY_HOST,
      evoProxyPort: process.env.PROXY_PORT,
      evoProxyProtocol: process.env.PROXY_PROTOCOL,
      evoProxyUsername: process.env.PROXY_USERNAME,
      evoProxyPassword: process.env.PROXY_PASSWORD,
    },
  },
  EFI_CONFIG: {
    sandbox: process.env.SANDBOX === 'true',
    client_id: process.env.CLIENT_ID!,
    client_secret: process.env.CLIENT_SECRET!,
    certificate: certPath,
    cert_base64: false,
  },
  efiWebhookNotification: process.env.EFI_WEBHOOK,
  PLANS_CONFIG: plans,
  FEATURES: features,
}
