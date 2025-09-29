import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient()


export default defineEventHandler(async (event) =>{
    try {
        const id = Number(event.context.params.id)

        const doctorId = await prisma.doctors.findUnique({
            where:{
                id
            }
        })

        if(!doctorId){
            return{
                error: "Patient not found"
            }
        }

        const doctor = await prisma.doctors.delete({
            where:{
                id
            }
        })

        return{ message: "Patient deleted successfully"}
    } catch (error) {
        console.log(error);
        
    }
})