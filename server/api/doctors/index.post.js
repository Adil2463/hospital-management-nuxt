import { PrismaClient } from "@prisma/client";

import { doctorSchema } from "~/validation/signUpValidation.js";

import bcrypt from "bcryptjs";

const prisma = new PrismaClient()


export default defineEventHandler(async (event) =>{
    try {
        const body = await readBody(event)

        const result = doctorSchema.safeParse(body)

        if(!result.success){
            return{
                errors: result.error.flatten().fieldErrors
            }
        }
        const { image ,...data}   = result.data
        
        const email = `${data.contactnumber}@hospital.com`

        const defaultPassword = "doctor123"

        const hashpassowrd = await bcrypt.hash(defaultPassword , 12)
       
        const newUser = await prisma.user.create({
            data:{
                username: `${data.firstname} ${data.lastname}`,
                email,
                password: hashpassowrd,
                role: "DOCTOR"

            }
        })
        

        const doctor = await prisma.doctors.create({
            data:{
                ...data, 
                userId: newUser.id
            }
            
        })
        

        return { doctor  }
    } catch (error) {
        console.log(error);

        return  {
            errors: {
                contactnumber: ["Doctor with this contact number already exists"]
            }
        }
        
    }
})