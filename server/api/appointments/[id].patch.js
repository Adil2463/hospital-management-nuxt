import { PrismaClient } from "@prisma/client";

import  jwt  from "jsonwebtoken";

import { parseCookies } from "h3";
const prisma = new PrismaClient()


export default defineEventHandler(async (event) =>{
    try {
        const params = event.context.params
        const rawId = params?.id || params?.doctorId
        if(!rawId){
            return{
                error:"Missing appointment ID"
            }
        }
        const id = parseInt(rawId , 10)

        if(isNaN(id)){
            return{
                error: 'Invalid appointment ID'
            }
        }
        
        
        const body = await readBody(event)
        const { status } = body

        const cookies = parseCookies(event)
        const token = cookies.HospitalManSys
        if(!token){
            return{
                error: "You Must log in first"
            }
        }
        let decoded;
        try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch {
            return {
                
            error: "Invalid or expired token"
         }
        }

        if(decoded.role !== "DOCTOR"){
            return{
                error: "Access Denied"
            }
        }

        const doctor = await prisma.doctors.findUnique({
            where:{
                userId : decoded.id
            }
        })

        if(!doctor){
            return{
                error: "No Doctor Found "
            }
        }
        const appointment = await prisma.appointments.findUnique({
            where:{
                id
            }
        })

        if(!appointment){
            return{
                error: "Appointment not found"
            }
        }

        if(appointment.doctorId !== doctor.id){
            return{
                error: "You are not authorize to update this appointment "

            }
        }
        
        if(status === "CONFIRMED"){
           const conflict = await prisma.appointments.findFirst({
                where:{
                    doctorId: doctor.id,
                    time: appointment.time,
                    date: appointment.date,
                    status: "CONFIRMED",
                    NOT: {id: appointment.id}
                }
            })

            if(conflict){

                return{
                    error: "This slot is already taken"
                }
            }
            const updated = await prisma.appointments.update({
                where:{
                    id
                },
                data:{
                    status
                }
            
            })
            return {
                message:    `Appointment is ${status}`, updated
            }
        }
        

        if( status === "REJECTED"){
            await prisma.appointments.delete({
                where:{
                    id
                }
            })
            return {
                message: "Appointment rejected and removed"
            }
        }

        return { error: "Invalid status" }
    } catch (error) {
        console.log(error);
        
    }
})