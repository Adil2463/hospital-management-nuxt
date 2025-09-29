import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient()


export default defineEventHandler(async (event) =>{
    try {
        

        const id = Number(event.context.params.id)

        const patient = await prisma.patients.findUnique({
            where:{
                id: id
            }
           
        })

        if(!patient){
            return{
                error: "Patient not found"
            }
        }

        return patient
    } catch (error) {
        console.log(error);
        
    }
})