import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient()


export default  defineEventHandler(async (event) =>{
    try {

        const query = getQuery(event)
        const patientId = Number(query.patientId)

        const patient = await prisma.patients.findUnique({
            where:{
                id: patientId
            }
        })
        if(!patient){
            return{
                error: "No patient with this id found"
            }
        }
        
        
        const body = await readBody(event)
       

        const record = await prisma.patientRecord.create({
            data:{
                ...body,
                patientId:patientId
            }
        })

        
        return{
            record
        }
        
    } catch (error) {
        console.log(error);
        
    }
})