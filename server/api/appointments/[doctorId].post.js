import { PrismaClient } from "@prisma/client";

import  jwt  from "jsonwebtoken";
import { parseCookies } from "h3";

import { appointmentSchema } from "~/validation/signUpValidation.js";
const prisma = new PrismaClient()
export default defineEventHandler(async (event) =>
{
    try {
        const doctorId = Number(event.context.params.doctorId)


        const body = await readBody(event)
        const result = appointmentSchema.safeParse(body)

        if(!result.success){
            return{
                errors: result.error.flatten().fieldErrors
            }
        }

        const cookies = parseCookies(event)
        const token = cookies.HospitalManSys


        if (!token) {
            return { error: "You must log in first" };
        }

        let decoded;
        try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (err) {
        console.log(err);
        return { error: "Invalid or expired token, please log in again" };
        }

        const userId = decoded.id


        const patient = await prisma.patients.findUnique({
            where:{
                userId
            }
        })
        if(!patient){
            return{
                error: "Patient not found"
            }
        }

        const doctor = await prisma.doctors.findUnique({
            where:{
                id:doctorId
            }
        })
        if(!doctor){
            return{
                error: "Doctor not found"
            }
        }

        if(doctor.availability !== "AVAILABLE"){
            return{
                error: "Doctor not available"
            }
        }

        const conflict = await prisma.appointments.findFirst({
            where:{
                doctorId,
                date: new Date(result.data.date),
                time:result.data.time,
                status: { in: ["PENDING" , "CONFIRMED"]}
            }
        })

        if(conflict){
            return{
                error: "This slot is already taken"
            }
        }

        const appointment = await prisma.appointments.create({
            data:{
                time: result.data.time,
                date: new Date(result.data.date),
                status: "PENDING",
                patientId:patient.id,
                doctorId

            }
        })

        return { message: "Appointment request sent (pending doctor approval)", appointment }
    } catch (error) {
        console.log(error);
        
    }
})