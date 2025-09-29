
<script setup>
const { fetchDoctorCount , totalDoctors} = useDoctors()

const { fetchPatients , totalPatients} = usePatients()

const { fetchTotalAppointments , totalAppointments} = useAppointments()

 
onMounted( () =>{
    fetchDoctorCount()
    fetchPatients()
    fetchTotalAppointments()
})
</script>


<template>
    <div>
        <div class="flex  flex-wrap gap-6 md:gap-10 m-4 md:m-7">
            <div class=" max-w-[250px] md:max-w-[350px]  cursor-pointer ">
                    <div class= " flex justify-start gap-14 items-center  py-12 px-8  bg-red-600  rounded-md text-white">
                        <div>
                            <p class="text-2xl font-medium mb-6">{{ totalDoctors }}</p>
                            <p class="text-lg"> Total Doctors</p>
                        </div>
                        <div class="bg-white rounded-full inline-block p-2">
                            <Icon name="mdi:doctor" size="40" class="text-orange-500" />
                        </div>
                    </div>
             </div>
             <div class=" max-w-[250px] md:max-w-[350px]  cursor-pointer ">
                    <div class= " flex justify-start gap-14 items-center  py-12 px-8  bg-orange-600  rounded-md text-white">
                        <div>
                            <p class="text-2xl font-medium mb-6">{{ totalPatients }}</p>
                            <p class="text-lg"> Total Patients</p>
                        </div>
                        <div class="bg-white rounded-full inline-block p-2">
                            <Icon name="mdi:doctor" size="40" class="text-green-500" />
                        </div>
                    </div>
             </div>
             <div class=" max-w-[250px] md:max-w-[350px]  cursor-pointer ">
                    <div class= " flex justify-start gap-14 items-center  py-12 px-8  bg-blue-600  rounded-md text-white">
                        <div>
                            <p class="text-2xl font-medium mb-6">{{ totalAppointments }}</p>
                            <p class="text-lg"> Total Appointments</p>
                        </div>
                        <div class="bg-white rounded-full inline-block p-2">
                            <Icon name="mdi:calendar" size="40" class="text-blue-500" />
                        </div>
                    </div>
             </div>
               

        </div>
       
         
    </div>
</template>

