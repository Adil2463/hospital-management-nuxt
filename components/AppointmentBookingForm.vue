<script setup>
const { bookAppointment, generalError,fieldsError} = useAppointments()
const route = useRoute()
const form = reactive({
    date: '',
    time: ''
})

const submit = async () =>{
    try {
       const res =  await bookAppointment(form ,route.params.id)

       if(res){
        alert('book the appoinmtnet successfully')
       }
        
    } catch (error) {
        alert(error.message)
        
    }
}

</script>



<template>

    <section class=" flex  justify-center bg-gray-100 px-4 mt-14 ">
        <div class="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-8 ">
            <!-- Heading -->
            <h1 class="text-3xl font-bold text-center text-teal-600 mb-8">
            Appointment Booking
            </h1>

            <!-- Registration Form -->
            <form @submit.prevent="submit"  class="space-y-4">

                <p v-if="generalError" class="text-red-500 text-sm mb-4">
                    {{ generalError }}
                </p>
            
                <!-- First/Last Name -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label class="block font-medium text-gray-700 mb-2">Time</label>
                    <input
                    v-model="form.time"
                    type="text"
                    placeholder="Enter the time"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                    
                    />
                    <p v-if="fieldsError?.time" class="text-red-500 text-sm mt-1">
                        {{ fieldsError.time[0] }}
                    </p>
                    
                </div>
                

                <div>
                    <label class="block font-medium text-gray-700 mb-2">Date</label>
                    <input
                    v-model="form.date"
                    type="date"
                    placeholder="Enter The date"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                    
                    />
                <p v-if="fieldsError?.date" class="text-red-500 text-sm mt-1">
                        {{ fieldsError.date[0] }}
                    </p>
                </div>
                
                </div>

                <!-- Submit Button -->
                <div class="flex justify-center">
                     <button
                type="submit"
                class="  bg-teal-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-teal-700 transition duration-200 cursor-pointer"
                >
                     Make Appointment
                </button>
                </div>
               

            
                
            </form>
        </div>
    </section>
    
</template>

