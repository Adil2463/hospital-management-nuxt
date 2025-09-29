import { deleteCookie } from "h3";

export default defineEventHandler(async (event) =>{
    try {
       

        deleteCookie(event, "HospitalManSys" )
        deleteCookie(event, "HospitalManSysRole" )

        return{
            message: "Logout Successfully"
        }
    } catch (error) {
        console.error(error)
        throw createError({ statusCode: 500, statusMessage: "Logout failed" })
    }
})