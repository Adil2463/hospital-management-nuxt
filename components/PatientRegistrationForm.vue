
<script setup>

const { 
    registerPatient ,  
    error
} = usePatients()

const form = reactive({
  firstname: "",
  lastname: "",
  contactnumber: "",
  address: "",
  gender: "",
  dOB: "",
})

const handleSubmit = async () =>{

    try {
        const res = await registerPatient(form)

        // if(error.value){
        //     alert(error.value)
        //     return
        // }


        if(res) {
            alert("Patient is register Successfully ")
        }
    } catch (error) {
        console.log(error);
        
    }
    
}
</script>



<template>
    <section class="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div class="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-8">
            <!-- Heading -->
            <h1 class="text-3xl font-bold text-center text-teal-600 mb-8">
                Patient Registration
            </h1>

            <!-- Registration Form -->
            <form @submit.prevent="handleSubmit" class="space-y-4">
                <div v-if="error && typeof error === 'string'" class="text-red-600 text-center font-medium">
                    {{ error }}
                </div>
                <!-- First/Last Name -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label class="block font-medium text-gray-700 mb-2">First Name</label>
                    <input
                    v-model="form.firstname"
                    type="text"
                    placeholder="Enter first name"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                    
                    />
                    <p v-if="error?.firstname" class="text-red-500 text-sm mt-1">
                        {{ error.firstname[0] }}
                    </p>
                </div>
                

                <div>
                    <label class="block font-medium text-gray-700 mb-2">Last Name</label>
                    <input
                    v-model="form.lastname"
                    type="text"
                    placeholder="Enter last name"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                    
                    />
                    <p v-if="error?.lastname" class="text-red-500 text-sm mt-1">
                        {{ error.lastname[0] }}
                    </p>
                </div>
                
                </div>

                <!-- Contact Number + Gender -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label class="block font-medium text-gray-700 mb-2">Contact Number</label>
                    <input
                    v-model="form.contactnumber"
                    type="text"
                    placeholder=" 03001234567"
                    maxlength="11"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                    
                    />

                    <p v-if="error?.contactnumber" class="text-red-500 text-sm mt-1">
                        {{ error.contactnumber[0] }}
                    </p>
                </div>
                

                <div>
                    <label class="block font-medium text-gray-700 mb-2">Gender</label>
                    <select
                    v-model="form.gender"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                    
                    >
                    <option value="">Select Gender</option>
                    <option value="male">MALE</option>
                    <option value="female">FEMALE</option>
                    <option value="other">OTHER</option>
                    </select>

                    <p v-if="error?.gender" class="text-red-500 text-sm mt-1">
                        {{ error.gender[0] }}
                    </p>
                </div>
                
                </div>

                <!-- Address + DOB -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label class="block font-medium text-gray-700 mb-2">Address</label>
                    <input
                    v-model="form.address"
                    type="text"
                    placeholder="Enter your address"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                    
                    />

                    <p v-if="error?.address" class="text-red-500 text-sm mt-1">
                        {{ error.address[0] }}
                    </p>
                </div>
                

                <div>
                    <label class="block font-medium text-gray-700 mb-2">Date of Birth</label>
                    <input
                    v-model="form.dOB"
                    type="date"
                    class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500"
                    
                    />

                    <p v-if="error?.dOB" class="text-red-500 text-sm mt-1">
                        {{ error.dOB[0] }}
                    </p>
                </div>
                
                </div>

                <!-- Submit Button -->
                <button
                type="submit"
                class="w-full bg-teal-600 text-white py-3 rounded-lg font-medium hover:bg-teal-700 transition duration-200 cursor-pointer"
                >
                Register
                </button>

            
                
            </form>
        </div>
  </section>
</template>

