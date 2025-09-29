
<script setup>

</script>


<template>
    <div>
        <div class=" bg-[#52C4A0] h-screen" >
            <div class="pt-3">
                <div class="flex flex-col items-center gap-5">
                    <img src="../../assets/images/adminicon.svg" alt="" class=" w-20 h-20 md:w-25 md:h-25">
                   <p class="text-gray-100 text-sm font-medium">Doctor</p>
                   <p class=" text-gray-200 text-xl font-bold"></p>

                </div>
                <div class="px-5 py-14">
                    <div class="leading-none  hover:bg-[#2aba8c] p-2 rounded-md cursor-pointer ">
                        <NuxtLink to="/dashboard/doctor/appointments" class="flex gap-1">
                            <Icon name="i-mdi-calendar-check-outline" size = "25" class="text-white shrink-0" />
                             <p class=" text-sm md:text-base text-white font-medium ">Appointments</p>
                        </NuxtLink>
                        
                       
                    </div>
                   

                   
                </div>
                
            </div>
        </div>

        
    </div>
</template>

