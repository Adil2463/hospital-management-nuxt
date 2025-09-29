import { PrismaClient } from "@prisma/client";

import jwt from 'jsonwebtoken'
import { parseCookies } from "h3";
import { patintSchema } from "~/validation/signUpValidation.js";
const prisma = new PrismaClient()


export default defineEventHandler(async (event) =>{

    try {
        const body = await readBody(event)

        const result = patintSchema.safeParse(body)
        

        if(!result.success){
            return{
                errors:result.error.flatten().fieldErrors
            }
            
        }

        const cookies = parseCookies(event)
        const token = cookies.HospitalManSys

        if(!token){
            return {
                error: "You Must login first"
            }
        }

        let decoded;

        try {
            decoded = jwt.verify(token , process.env.JWT_SECRET)
        } catch (error) {
            console.log(error);

            return{
                error:"Invalid or expired token, please log in again" 
            }
            
        }
       
        const userId = decoded.id

        const userRole = decoded.role

        if(userRole !== "PATIENT"){
            return{
                error: "Only patients can register as patients"
            }
        }


        const existingPatient = await prisma.patients.findUnique({
            where:{
                userId
            }
        })

        if(existingPatient){
            return{
                error:"Already Registred "
            }
        }

        const { firstname , lastname, contactnumber,address, gender, dOB} = result.data
        const validGender =["MALE" , "FEMALE" ,"OTHER"] 
        const genders = gender.toUpperCase()

        if(!validGender.includes(genders)){
            return{
                error: "invalid gender "
            }
        }


        const patient = await prisma.patients.create({
            data:{
                firstName:firstname,
                lastName:lastname,
                contactNumber:contactnumber,
                address,
                gender:genders,
                dOB,
                userId
            }
        })
        return{ patient }
    } catch (error) {
        console.log(error);
        return{
            error:"something went wrong"
        }
        
    }
    
})