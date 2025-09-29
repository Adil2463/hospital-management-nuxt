import { PrismaClient } from "@prisma/client";
import { availabilitySchema } from "~/validation/signUpValidation.js";
const prisma = new PrismaClient()

export default defineEventHandler(async (event) =>{
    try {

        const body = await readBody(event)

        const id = Number(event.context.params.id)

        const result = availabilitySchema.safeParse(body.availability)

        
        if(!result.success){
            return{
                errors: result.error.flatten().fieldErrors
            }
        }

        const doctorId = await prisma.doctors.findUnique({
            where:{
                id
            }
        })

        if(!doctorId){
            return {
                error: "Doctor not found"
            }
        }


        const updatedAvailability = await prisma.doctors.update({
            where:{
                id
            },
            data:{
                availability: result.data
            }
        })
        return{message:"The availability is updated Successfully  " , updatedAvailability}
        
    } catch (error) {
        console.log(error);
        
    }
})