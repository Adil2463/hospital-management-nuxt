import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient()

export default defineEventHandler(async (event) =>{
    try {
        const id = Number(event.context.params.id)

        const body = await readBody(event)

        const patient = await prisma.patients.findUnique({
            where:{
                id
            },
            
        })
        if(!patient){
            return{
                error: "Patient not found"
            }
        }

        const updatepatient = await prisma.patients.update({
            where:{
                id
            },
            data:{
                 
            firstName: body.firstname,
            lastName: body.lastname,
            contactNumber: body.contactnumber,
            address: body.address,
            gender: body.gender.toUpperCase(),
            dOB: new Date(body.dOB),
        
            }
            
        })
       return { updatepatient }
    } catch (error) {
        console.log(error);
        
    }
})