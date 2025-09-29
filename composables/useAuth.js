import { loginSchema, signupSchema } from "~/validation/signUpValidation.js";



export function useAuth() {
    const errors = ref({})
   

    const signUp = async (formData) =>{
        errors.value = {}
        

        const result = signupSchema.safeParse(formData)
        if(!result.success){
            
            errors.value = result.error.flatten().fieldErrors 
            
            return null
        }

        try {
            const res = await $fetch("/api/auth/register" , {
                method: 'POST',
                body: result.data
            })

            if (res?.errors) {
                errors.value = res.errors
                return null
            }

      
            


            return res
        } catch (error) {
            errors.value = {_form: "Something went wrong"}
            
        } 
    }

    const login = async (formData) =>{
        errors.value = {}

        const result = loginSchema.safeParse(formData)

        if(!result.success){
            errors.value = result.error.flatten().fieldErrors

            return null
        }

        try {
            const response = await $fetch("/api/auth/login" , {
                method:'POST',
                body:result.data
            })

            if(response?.errors){
                errors.value = response.errors
                return null
            }

            return response
        } catch (error) {
            return{
                error: "Somethng Went wrong"
            }
        }
    }

    const logOut = async () =>{
        try {
            const res = await $fetch('/api/auth/logout',{
                method:'POST'
            })

            return res
        } catch (error) {
            console.log(error);
            
        }
    }

    return{
        signUp,
        errors,
        login,
        logOut
    }
}