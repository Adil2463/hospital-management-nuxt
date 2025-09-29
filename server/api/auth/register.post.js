import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'
import {signupSchema} from "~/validation/signUpValidation.js"
import { setCookie } from "h3";
const prisma = new PrismaClient()


export default defineEventHandler(async (event) =>{

    try {
            const body = await readBody(event)
            
        const result =  signupSchema.safeParse(body)

        if(!result.success){
            return{
                errors: result.error.flatten().fieldErrors
            }
        }
        const data = result.data
        const existingUserByemail = await prisma.user.findUnique({
            where:{
                email: data.email
            }
        })

        if(existingUserByemail){
            return{
                errors:  { email: ["This email already exists"] } 
            }
        }

        const validRole = ["ADMIN" , "PATIENT" , "DOCTOR"]

        const role = data.Role? data.Role.toUpperCase() : "PATIENT"

        if(!validRole.includes(role)){
            return{
                error: "Invalid Role Value"
            }
        }
            const saltRounds = 12
            const hashpassowrd = await bcrypt.hash(data.password , saltRounds)


        const newUser = await prisma.user.create({
            data:{
                username: data.username,
                email: data.email,
                password: hashpassowrd,
                role: role
            }
        })    
       
        const token = jwt.sign({id: newUser.id , role: newUser.role} , process.env.JWT_SECRET) 
        
        setCookie(event , "HospitalManSys" , token , { httpOnly: true, secure:  process.env.NODE_ENV === "production", sameSite: "lax" , path:'/' })
        
        return { message: "Register Successfully"}
    } catch (error) {
        console.log(error);
        
        return{
            error: "Something went wrong"
        }
    }

    
})