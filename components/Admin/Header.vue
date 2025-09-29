
<script setup>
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
</script>

<template>
    <div>
        <div class="  ">
            <div class="bg-[#4A90E2] flex justify-between items-center p-4 md:p-6 rounded-sm w-full">
                <h1 class=" text-base md:text-2xl font-semibold text-white uppercase ">Momorial-Hos</h1>
                <button @click="handleLogOut" class="text-white bg-red-500 text-base md:text-lg px-3 py-1.5 md:px-4 md:py-2 rounded-lg font-semibold cursor-pointer">Logout</button>
            </div>

            
        </div>

        
    </div>
</template>

