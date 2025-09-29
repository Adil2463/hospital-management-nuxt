import { PrismaClient } from "@prisma/client";
import { doctorSchema } from "~/validation/signUpValidation.js";
const prisma = new PrismaClient()

export default defineEventHandler(async (event) =>{
    try {
        const id = Number(event.context.params.id)

        const body = await readBody(event)
        const result = doctorSchema.safeParse(body)

        if(!result.success){
            return{
                error: result.error.flatten().fieldErrors
            }
        }

        const data = result.data

        const doctor = await prisma.doctors.findUnique({
            where:{
                id
            },
            
        })
        if(!doctor){
            return{
                error: "Doctor not found"
            }
        }

        const updatedoctor = await prisma.doctors.update({
            where:{
                id
            },
            data:{
                 
                    ...data,

                    
        
            }
            
        })
       return {  updatedoctor }
    } catch (error) {
        console.log(error);
        
    }
})