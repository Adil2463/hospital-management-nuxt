import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient()

export default defineEventHandler(async (event) =>{
    try {
         const patient = await prisma.patients.findMany()
         return {patient}
    } catch (error) {
        console.log(error);
        
    }
} )