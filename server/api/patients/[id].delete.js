import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient()


export default defineEventHandler(async (event) =>{
    try {
        const id = Number(event.context.params.id)

        const patientId = await prisma.patients.findUnique({
            where:{
                id
            }
        })

        if(!patientId){
            return{
                error: "Patient not found"
            }
        }

        const patient = await prisma.patients.delete({
            where:{
                id
            }
        })

        return{message: "Patient deleted successfully"}
    } catch (error) {
        console.log(error);
        
    }
})