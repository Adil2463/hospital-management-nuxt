

export function useAppointments() {
    const route = useRoute()
    const generalError = ref(null)
    const fieldsError = ref(null)
    const totalAppointments = ref(0)
     const doctorAppointments = ref([])

     const updateAppointmentStatus = async (id , status) =>{
        try {
            const res = await $fetch(`/api/appointments/${id}` , {
                method:'PATCH',
                body: {
                    status
                },
                credentials: 'include'
            })

            if(res?.error){
                generalError.value = res.error
                return
            }

            if (status === "CONFIRMED") {
                doctorAppointments.value = doctorAppointments.value.map((appt) =>
                appt.id === id ? { ...appt, status } : appt
                );
            }

            if (status === "REJECTED") {
                doctorAppointments.value = doctorAppointments.value.filter(
                (appt) => appt.id !== id
                );
            }
            console.log("Updating appointment", id, status)
            await fetchDoctorAppointments();
        } catch (error) {
            console.log(error);
            
        }
     }

     const fetchDoctorAppointments = async () =>{
        generalError.value = null

        try {
            const res = await $fetch('/api/appointments' , {
                method : 'GET',
                credentials: "include"
            })

            if(res?.error){
                generalError.value = res.error

                return []
            }

            doctorAppointments.value = res.appointments

            return res.appointments
        } catch (error) {
            console.log(error);
            
        }
     }

    const fetchTotalAppointments = async () =>{
        try {
            const res = await $fetch('/api/appointments/count')

            totalAppointments.value = res.totalAppointments
        } catch (error) {
            console.log(error);
            
        }
    }

    const bookAppointment =  async ({date , time} , doctorId) =>{
        generalError.value = null
        fieldsError.value = null
        try {
            const res = await $fetch(`/api/appointments/${doctorId}` ,{
                method: 'POST',
                body: { date , time},
                credentials: 'include'
            })

            if(res?.errors){
                fieldsError.value = res.errors
                return null
            }
            
            if(res?.error){
                generalError.value = res.error
                return null
            }

            return res
        } catch (error) {
            console.log(error);
            
        }
    }
    return{
        
        generalError,
        fieldsError,
        doctorAppointments,
        bookAppointment,
        totalAppointments,
        fetchTotalAppointments,
        fetchDoctorAppointments,
        updateAppointmentStatus

    }
}