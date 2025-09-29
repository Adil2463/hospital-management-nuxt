
<script setup>


</script>

<template>
    
    <div id="about" class="px-8 md:px-12 py-12 md:py-16 lg:py-20 overflow-hidden ">
        <div class="flex flex-col md:flex-row items-center justify-between gap-6">

            
            <div data-aos="fade-right"  class=" max-w-[450px] md:max-w-[500px] flex justify-start shrink-0">
                <img src="../assets/images/about.jpg" alt="About Image" class="h-auto w-full md:w-[400px] lg:w-[550px] rounded-xl  shadow-md">
            </div>
            
            
            <div data-aos="fade-left" class="max-w-xl flex flex-col gap-4 md:gap-6 text-center md:text-left">
                <div class="text-teal-600 font-medium text-base md:text-lg uppercase">
                    25+ Years Of Experience
                </div>

                <h1 class="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                    We're Always Ensure Medical Treatment
                </h1>
                
                <p class="text-gray-600 font-light leading-relaxed text-[14px] md:text-[16px] lg:text-[18px]">
                    Our team of experienced doctors and specialists are committed to offering personalized care tailored to your unique needs. We believe in creating a compassionate and trusted environment for our patients to receive the best possible treatment. Join us on your health journey, where every step is guided by care, expertise, and a passion for better living.
                </p>

                <div>

                    <NuxtLink :to="'/patient/register'" class="cursor-pointer rounded-full font-semibold leading-normal px-10 py-3 text-[16px] bg-teal-600 hover:bg-teal-700 text-white transition-all duration-300 transform hover:scale-105 shadow-md">
                        Register 
                    </NuxtLink>
                </div>
            </div>
 

        </div>
    </div>

</template>

