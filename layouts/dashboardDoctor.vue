
<script setup>

</script>


<template>
    <div class="flex min-h-screen  ">
       <DoctorSidebar class="max-w-[200px] md:w-[400px]" />
       
       <div class="flex flex-col flex-1">

        <DoctorHeader class="" />
        <div class="flex-1 bg-white  overflow-auto">
             <NuxtPage />
        </div>
       
       </div>
    </div>
</template>

    