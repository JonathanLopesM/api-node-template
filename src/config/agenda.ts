import { Agenda } from 'agenda'
const MONGO_URL = process.env.DB_URL || ''

export const agenda = new Agenda({
  db: {
    address: MONGO_URL,
    collection: 'jobs',
  },
  processEvery: '10 seconds',
})
