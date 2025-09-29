import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()

export default defineEventHandler(async () =>{
    try {
        const totalAppointments = await prisma.appointments.count()

        return {totalAppointments}
    } catch (error) {
        console.log(error);
        
    }
})