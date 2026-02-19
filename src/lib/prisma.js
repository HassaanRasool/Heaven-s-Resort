import { PrismaClient } from '@prisma/client'
import { PrismaLibSql } from '@prisma/adapter-libsql' // <--- Note the spelling here
import { createClient } from '@libsql/client'

const globalForPrisma = global

const url = process.env.TURSO_DATABASE_URL
const authToken = process.env.TURSO_AUTH_TOKEN

const libsql = createClient({
  url: url || "file:./dev.db",
  authToken: authToken,
})

const adapter = new PrismaLibSql(libsql) // <--- Note the spelling here too

let prismaInstance

if (process.env.NODE_ENV === 'production') {
  prismaInstance = new PrismaClient({ adapter })
} else {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient({ adapter })
  }
  prismaInstance = globalForPrisma.prisma
}

export const prisma = prismaInstance