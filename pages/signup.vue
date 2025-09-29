
<script setup>

const { signUp , errors } = useAuth()

const formData = ref({
    username : '',
    email: '',
    password: '',
    confirmPassword: '',
    Role: 'PATIENT'
})

const handleSubmit = async () =>{
    const res = await signUp(formData.value)

    if(res){
        alert("successful register")
        navigateTo('/login')
    }
}

</script>

<template>
   

  <!-- Signup Form Container -->
  <div class="flex items-center justify-center min-h-screen    ">
    <div class="bg-white/90 rounded-3xl 
                custom-shadow
                w-full max-w-sm  md:max-w-4xl 
                 sm:mx-4 md:max-h-[500px]
                flex flex-col md:flex-row overflow-hidden ">
      
      <!-- Illustration -->
        <div class=" w-full  md:w-1/2 bg-gray-50 flex items-center justify-center">
           <img src="../assets/images/HospitalImg.svg" 
                alt="Hospital" 
                class="w-full h-full object-cover">
        </div>

      <!-- Form Section -->
      <div class="w-full md:w-1/2 p-2 sm:p-8 lg:p-12 flex flex-col justify-center ">
        <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 text-gray-800 text-center md:text-left">
          Sign Up
        </h1>
        
        <form @submit.prevent="handleSubmit" action="" class="space-y-2 sm:space-y-3 ">
          <!-- Name -->
            

          <div>
            <label class="block text-sm font-medium text-gray-600 mb-1">Name</label>
            <input v-model="formData.username" type="text" placeholder="Enter your name"
              class="w-full p-3 rounded-lg border border-gray-300 
                     focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            <p v-if="errors.username" class=" h-2.5 text-red-500 text-sm">{{ errors.username[0] }}</p>         
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm font-medium text-gray-600 mb-1">Email</label>
            <input v-model="formData.email" type="email" placeholder="Enter your email"
              class="w-full p-3 rounded-lg border border-gray-300 
                     focus:ring-2 focus:ring-blue-500 focus:outline-none" />

            
             <p v-if="errors.email" class=" h-2.5  text-red-500 text-sm">{{ errors.email[0] }}</p>         
          </div>

          <!-- Password -->
          <div>
            <label class="block text-sm font-medium text-gray-600 mb-1">Password</label>
            <input  v-model="formData.password" type="password" placeholder="Enter your password"
              class="w-full p-3 rounded-lg border border-gray-300 
                     focus:ring-2 focus:ring-blue-500 focus:outline-none" />

              <p v-if="errors.password" class=" h-2.5 text-red-500 text-sm">{{ errors.password[0] }}</p>        
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-600 mb-1">Confirm Password</label>
            <input  v-model="formData.confirmPassword" type="password" placeholder="Confirm the password"
              class="w-full p-3 rounded-lg border border-gray-300 
                     focus:ring-2 focus:ring-blue-500 focus:outline-none" />

              <p v-if="errors.confirmPassword" class=" h-2.5 text-red-500 text-sm">{{ errors.confirmPassword[0] }}</p>        
          </div>

          <div>
            <p class=" text-gray-500">Already have account?<NuxtLink to="/login" class="text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200 ml-1" >Login</NuxtLink> </p>
          </div>

          <!-- Button -->
          <button
            :disabled="loading"
            class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 
                   rounded-lg shadow-md transition mt-2 cursor-pointer">
            Create account
          </button>
        </form>
      </div>
    </div>
  </div>
<!-- </div> -->



</template>

<style scoped>
.custom-shadow {
    box-shadow: 0 0 25px rgba(156, 163, 175, 0.5);
}
</style>