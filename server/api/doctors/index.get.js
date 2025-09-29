import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient()

export default defineEventHandler(async (event) =>{
    try {

        const query = getQuery(event)

         const doctor = await prisma.doctors.findMany({
            where:query.specialization
            ? { specialization: { equals: query.specialization}} : {},
            
         })

         if (query.specialization && doctor.length === 0){
            return{
                error: "No doctor found with this query"
            }
         }
         return {doctor}
    } catch (error) {
        console.log(error);
        
    }
} )