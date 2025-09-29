
<script setup>
const route = useRoute()


const doctorId = route.params.id
const doctor = ref(null)
const error = ref(null)

try {
    const res = await $fetch(`/api/doctors/${doctorId}`)

    if(res?.error){
        error.value  = res.error
    }else{
        doctor.value = res.doctor
    }
} catch (error) {
    console.log(error);
    
}
</script>


<template>
    <div class="px-6 md:px-12 lg:px-20 py-16 bg-white">

        <div  class="max-w-2xl mx-auto">
            <h1 class="text-xl font-bold text-teal-600 mb-4">
                {{ doctor.firstname }} {{ doctor.lastname }}
            </h1>
             <p class="text-gray-700 mb-2">
                <strong>Specialization:</strong> {{ doctor.specialization }}
            </p>

            <p class="text-gray-700 mb-2">
                <strong>Qualification:</strong> {{ doctor.qualification }}
            </p>

            <p class="text-gray-700">
                <strong>Date of Birth:</strong> {{ doctor.dOB?.split('T')[0] }}
            </p>
            <p class="text-gray-700 mb-2">
                <strong>Contact Number:</strong> {{ doctor.contactnumber }}
            </p>
            <p class="text-gray-700 mb-2">
                <strong>Address:</strong> {{ doctor.address }}
            </p>
             <p class="text-gray-700 mb-2">
                <strong>Gender:</strong> {{ doctor.gender }}
            </p>
             <p class="text-gray-700 mb-2">
                <strong>Experience (years):</strong> {{ doctor.experienceyears }}
            </p>
             <p class="text-gray-700 mb-2">
                <strong>Availability:</strong> {{ doctor.availability }}
            </p>

            <div class="mt-6">
                <NuxtLink :to="`/doctors/${route.params.id}/book`" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-full transition  shadow-lg hover:shadow-xl cursor-pointer">
                     Book An Appointment
                </NuxtLink>
                           
             </div>
            
        </div>    
    </div>

</template>

