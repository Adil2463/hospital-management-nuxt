

<script setup>

const router = useRouter()

function goBack() {
    router.back()
}

</script>

<template>
    <header class="w-full shadow-md px-3 py-2 md:px-6 md:py-3 lg:px-12 lg:py-4  bg-white">
        <div class=" w-full flex justify-between items-center">
            <div class="flex items-center">
                <img src="../assets/images/logoimg.png" alt="" class=" h-14 w-18 md:h-16 md:w-25 rounded-full">
            </div>
            

            <div class=" hidden  md:flex flex-nowrap  gap-1  md:gap-2 lg:gap-3">
                <button @click="goBack" class=" px-3 py-1.5  md:px-4 md:py-2 text-base md:text-lg bg-blue-500 hover:bg-blue-400 text-white rounded-full cursor-pointer  ">Go Back</button>
            </div>
        </div>
        
    </header>
    
</template>

