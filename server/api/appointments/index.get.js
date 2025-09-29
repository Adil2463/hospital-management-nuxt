import { PrismaClient } from "@prisma/client";
import { parseCookies } from "h3";
import jwt from 'jsonwebtoken'
const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  try {


    const cookies = parseCookies(event)
    const token  = cookies.HospitalManSys

    if(!token){

      return{
        error: "You Must log in First"
      }
    }

    let decoded
    try {
      decoded = jwt.verify(token , process.env.JWT_SECRET)
    } catch (error) {
      return{
        error: "Invalid or expired token, please log in again"
      }
    }

    if(decoded.role !== "DOCTOR" && decoded.role !== "ADMIN"){
      return{
        error: "Access denied – only doctors and admin  can view this"
      }
    }

    const doctor = await prisma.doctors.findUnique({
      where: {
        userId: decoded.id
      }
    })

    if(!doctor){
      return{
        error: "Doctor Not Found"
      }
    }
   

    const appointments = await prisma.appointments.findMany({
      where: {
        
        doctorId: doctor.id 
      },
      select:{
        id: true,
        date: true,
        time: true,
        status: true
      },
      orderBy: {
        date: 'asc'
      }
    });

    return { appointments };
  } catch (error) {
    console.error(error);
    return { error: "Something went wrong" };
  }
});
