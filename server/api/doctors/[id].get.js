import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient()

export default defineEventHandler(async (event) =>{
    try {
        const id = Number(event.context.params.id)

        const doctor = await prisma.doctors.findUnique({
            where:{
                id
            }
        })

        if(!doctor){
            return{
                error: "Doctor Not found"
            }
        }

        return { doctor }
    } catch (error) {
        console.log(error);
        
    }
})