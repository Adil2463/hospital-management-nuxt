


export function usePatients() {
    
    const error = ref(null)
    const patients = ref([])

    const totalPatients = computed (() => patients.value.length)


    const deletePatient = async (id) =>{
        try {
            const res = await $fetch(`/api/patients/${id}`,{
                method: "DELETE"
            })

            if(res?.errors){
                error.value = res.error
                return null
            }

            await fetchPatients()
            
        } catch (error) {
            console.log(error);
            
        }
    }

    const fetchPatients = async () =>{
        try {
            const res = await $fetch('/api/patients')

            patients.value = res.patient || []
            
        } catch (error) {
            console.log(error);
            error.value = "Failed to fetch patients"
               
        }
    }

    const registerPatient = async (form) =>{
        try {

            error.value = null


            const res = await $fetch("/api/patients" ,{
                method: 'POST',
                body: form,
                credentials:"include"
            })

            if(res?.errors){
                error.value = res.errors

                return null
            }
             if(res?.error){
                error.value = res.error

                return null
            }

            return res 
            
        } catch (error) {
            console.log(error);
            
        }
    }

    return {registerPatient, patients ,error ,totalPatients , fetchPatients,deletePatient}
}