import { PrismaClient } from "@prisma/client"
import validator from "validator"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { setCookie } from "h3";
import { loginSchema } from "~/validation/signUpValidation.js";
const prisma = new PrismaClient()





export default defineEventHandler(async (event) =>{
    try {
        const body = await readBody(event)

        const result = loginSchema.safeParse(body)

       

        const {email , password} = result.data
        const existingUser = await prisma.user.findUnique({
            where:{
                email: email
            },
            
        })
        

        if(!existingUser){
            return{
                errors: { email: ["invalid email address"]}
            }
            
            
        }

        const validPassword = await bcrypt.compare( password , existingUser.password)

        if(!validPassword){
            return{
                errors: { password: ["invalid password"]}
            }
        }

        const token = jwt.sign({id: existingUser.id , role: existingUser.role} ,  process.env.JWT_SECRET)
        setCookie(event,"HospitalManSys" , token , { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" , path:'/' })
        setCookie(event,"HospitalManSysRole" , existingUser.role , { httpOnly: false, secure: process.env.NODE_ENV === "production", sameSite: "lax" , path:'/' })
        
        

        return { message: "Login Successfully ", role: existingUser.role}
    } catch (error) {
        console.log(error);

        return{
            error:"Something Went wrong"
        }
        
    }
})