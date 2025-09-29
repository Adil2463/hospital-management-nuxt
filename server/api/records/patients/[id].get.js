import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient()

export default defineEventHandler(async (event) =>{
    try {
        const patientId = Number(event.context.params.id)

        const record = await prisma.patientRecord.findMany({
            where:{
                patientId: patientId
            }
        })

        if(record.length === 0){
            return{
                error: "Record of Patient with this id is not found "
            }
        }

        return{
            record
        }

    } catch (error) {
        console.log(error);
        
    }
})