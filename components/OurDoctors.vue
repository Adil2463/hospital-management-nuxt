
<script setup>




const { doctors , fetchDoctors } = useDoctors()

const specialization = ref("")

onMounted( () => {
    fetchDoctors()
})

const searchDoctors = () =>{
    fetchDoctors(specialization.value.trim())
}
</script>

<template>
    
    <div id="doctors" class="px-6 md:px-12 lg:px-20 py-16 bg-white">
            
            <div class="text-center mb-12">
                <p class="text-teal-600 font-medium text-2xl">Our Doctors</p>

               <div class="mt-6 flex justify-center">
                        <div class="flex w-full max-w-xl"> 
                            <input
                            
                            type="text"
                            v-model="specialization"
                            @keyup.enter="searchDoctors"
                            placeholder="Search doctors by specialization..."
                            class="w-full px-5 py-3 rounded-l-lg border border-gray-300
                                    focus:outline-none focus:ring-2 focus:ring-teal-500
                                    text-gray-700 placeholder-gray-400"
                            />
                            <button
                            @click="searchDoctors"
                            class="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3
                                    rounded-r-lg font-medium transition-colors cursor-pointer"
                            >
                            Search
                            </button>
                        </div>
                </div>
                
            </div>

             
            
           

            <div class="overflow-hidden relative">
                <div class="marquee flex">
                    
                    <template v-for="i in 2">
                    <NuxtLink
                        v-for="(doctor , index) in doctors"
                        :key="`${i}-${index}`"
                        :to="`/doctors/${doctor.id}`"
                        class="w-64 mx-4 shrink-0 cursor-pointer bg-white shadow-md
                            rounded-xl p-6 flex flex-col items-center text-center
                            transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl"
                    >
                        <img :src="doctor.image" alt="" class="w-32 h-32 object-cover rounded-full mb-4" />
                        <h3 class="text-xl font-semibold text-gray-900 mb-2">
                        {{ doctor.firstname }} {{ doctor.lastname }}
                        </h3>
                        <p class="text-gray-600 mb-4">{{ doctor.specialization }}</p>
                        <p class="text-gray-600 mb-4">{{ doctor.qualification }}</p>
                    </NuxtLink>
                    </template>
                </div>
            </div> 
            
    
    </div>


</template>

<style scoped>
.marquee {
  width: max-content; 
  display: flex;
  animation: scroll-left 15s linear infinite; 
}

.marquee:hover {
  animation-play-state: paused; 
}

@keyframes scroll-left {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); } 
}
</style>
