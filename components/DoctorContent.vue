<script setup>

</script>


<template>
    <div class="">

        <div class="flex flex-wrap gap-6 m-5">
            <NuxtLink to="/dashboard/admin/registerDoctor" >
            <div class="w-[300px]  cursor-pointer">
                    <div class="bg-[#477fbe] py-6 px-4 rounded-md">
                        <p class="text-lg font-semibold text-white mb-6">Register Doctor</p>
                        <Icon name="mdi:account-plus" size="30" class="text-white" />
                    </div>
            </div>
            </NuxtLink>
            <NuxtLink to="/dashboard/admin/doctorRecord">
                <div class="w-[300px]  cursor-pointer">
                        <div class="bg-teal-400 py-6 px-4 rounded-md">
                            <p class="text-lg font-semibold text-white mb-6"> Doctor Record</p>
                            <Icon name="mdi:clipboard-plus" size="30" class="text-white" />
                        </div>
                </div>
            
            </NuxtLink>
            
            
        </div>
        
    </div>
</template>