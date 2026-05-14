import { PrismaClient } from "@prisma/client"

declare global {
  // Allow global `var` declarations.
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined
}

// Reuse the same Prisma Client in development to prevent exhausting database connections during HMR.
export const db = globalThis.prisma || new PrismaClient()

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = db
}
