
import { PrismaClient } from "@prisma/client"
const prisma = new PrismaClient()

export default defineEventHandler(async () => {
  try {
    
    const count = await prisma.doctors.count()
    return { count }
  } catch (err) {
    console.error('Failed to get doctors count', err)
    
  }
})