

<script setup>

const {scrollToId} = useAnimation()

const { logOut } = useAuth()

    const handleLogOut = async () =>{
        try {
            const res = await logOut()

            if(res){
                alert(res.message)
            }
        } catch (error) {
            console.log(error);
            
        }
        
    }

const navLinks = [
    {name:'Home', id: 'home',} ,
    {name:'About Us', id: 'about'},
    {name:'Our Services', id: 'services'},
    {name:'Doctors', id: 'doctors'},
    
]
</script>

<template>
    <header class="w-full shadow-md px-3 py-2 md:px-6 md:py-3 lg:px-12 lg:py-4  bg-white">
        <div class=" w-full flex justify-between items-center">
            <div class="flex items-center">
                <img src="../assets/images/logoimg.png" alt="" class=" h-14 w-18 md:h-16 md:w-25 rounded-full">
            </div>
            <nav class=" hidden md:flex  md:gap-4 lg:gap-12  ">
                <button v-for="link  in navLinks" :key="link.id" @click="scrollToId(link.id)" class=" font-medium text-emerald-700  transition-all duration-300 ease-in-out hover:text-emerald-600     cursor-pointer  ">
                    {{ link.name }}
                </button>
            
            </nav>

            <div class=" hidden  md:flex flex-nowrap  gap-1  md:gap-2 lg:gap-3">
                <NuxtLink :to="'/login'" >
                     <button class=" px-3 py-1.5  md:px-4 md:py-2 text-base md:text-lg bg-blue-500 hover:bg-blue-400 text-white rounded-full cursor-pointer  ">Login</button>

                </NuxtLink>
                <NuxtLink @click="handleLogOut" >
                <button  class="px-3 py-1.5   md:px-4 md:py-2 text-base md:text-lg bg-red-500 hover:bg-red-400 text-white rounded-full cursor-pointer">Log out</button>

                </NuxtLink>
            </div>
            
        </div>
        
    </header>
    
</template>

