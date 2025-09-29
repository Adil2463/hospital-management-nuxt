


export function useDoctors() {
    const error = ref(null)
    const totalDoctors = useState("totalDoctors" , () => 0);
    const doctors = useState("doctors" , () => [])

    const fetchDoctorCount = async () =>{
        try {
            const res = await $fetch('/api/doctors/count')
            totalDoctors.value = res?.count ?? 0
        } catch (error) {
            console.log(error);
            
        }
    }

    const fetchDoctors = async (specialization = "") =>{
        try {
             const res = await $fetch("/api/doctors",{
                query: specialization ? { specialization } : {}
             })
            doctors.value = res.doctor.map( d => ({
                 ...d ,
                  dOB: d.dOB ? d.dOB.split("T")[0] : "",
                  editing:false,
                  image: localStorage.getItem(`doctorImage_${d.id}`) || null
                
                }))
        } catch (error) {
            console.log(error);
            
        }
       

    }

    const updateDoctor = async (id , updateData) =>{
        try {
             const { editing , image, ...cleanData } = updateData
            const res = await $fetch(`/api/doctors/${id}`, {
            method: "PUT",
            body: cleanData
        })

        if(res.error){
            error.value = res.error
            return null 
        }
          if (image) {
            localStorage.setItem(`doctorImage_${id}`, image)
            }
       
        return res.updatedoctor

        } catch (error) {
            console.log(error);
            
        }
        
        
    }


    const deleteDoctor = async (id) =>{
        try {
            const res = await $fetch(`/api/doctors/${id}`, {
                method: 'DELETE'
            })
                if(res?.error){
                    error.value = res.error
                    return null
                }

              localStorage.removeItem(`doctorImage_${id}`) 
            await fetchDoctorCount()
            await fetchDoctors()
        } catch (error) {
            console.log(error);
            
        }
    }
    const registerDoctor = async (doctordata) =>{

        error.value = null
        try {
            const res = await $fetch('/api/doctors',{
                method:"POST",
                body: doctordata
            })

            if(res?.errors){
                error.value = res.errors

                return null 
            }
        
            return res
        } catch (error) {
            console.error("Failed to register doctor", error);
            
        }
    }


    return {registerDoctor,error,totalDoctors,fetchDoctorCount,fetchDoctors , doctors ,updateDoctor ,deleteDoctor}
}