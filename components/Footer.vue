

<script setup>

const footerLinks = [
    {name:'Home', id: 'home',} ,
    {name:'About Us', id: 'about'},
    {name:'Our Services', id: 'services'},
    {name:'Contact Us', id: 'contact'}
]

</script>

<template>
    <footer  class="bg-[#324754] ">
        <div class="  flex flex-col md:flex-row justify-center gap-6 md:gap-40 items-start px-6   py-8"> 
            <div class="flex items-center">
                <img src="../assets/images/logoimg.png" alt="" class="  h-30 w-30 md:h-30 md:w-30 ">
            </div>

            <div class="text-white ">
                <h2 class="uppercase lg:text-[16px] leading-normal font-semibold text-white mb-3">Quick Links</h2>
                <ul >
                    <li v-for="(link , index) in footerLinks" :key="index" class="">
                        <NuxtLink class="text-white text-md mb-2 hover:text-gray-300 transition cursor-pointer"> {{ link.name }} </NuxtLink>
                    </li>
                </ul>
            </div>
        </div>
    </footer>
</template>

