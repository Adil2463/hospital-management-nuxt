
<script setup>

</script>


<template>
    <div class="flex min-h-screen  ">
       <AdminSidebar class="max-w-[200px] md:w-[400px]" />
       
       <div class="flex flex-col flex-1">

        <AdminHeader class="" />
        <div class="flex-1 bg-white  overflow-auto">
             <NuxtPage />
        </div>
       
       </div>
    </div>
</template>

    