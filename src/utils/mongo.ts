import { MongoClient } from 'mongodb'

const MONGO_URL = process.env.DB_URL || ''

let client: MongoClient

export async function getMongoClient() {
  if (!client) {
    client = new MongoClient(MONGO_URL)
    await client.connect()
  }
  return client
}
