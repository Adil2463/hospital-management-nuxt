
<script setup>
const {registerDoctor , error ,fetchDoctorCount,fetchDoctors} = useDoctors()


const form = reactive({
  firstname: "",
  lastname: "",
  contactnumber: "",
  dOB: "",
  gender: "",
  specialization: "",
  qualification: "",
  experienceyears: 0,
  availability: "AVAILABLE",
  address: "",
  image: null,
  
})

const handleFileChange = (event) => {   
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = () => {
      form.image = reader.result
    }
    reader.readAsDataURL(file)
    console.log(reader.result);
    
  }
}

const handleSubmit = async () =>{

    try {
      
        const res = await registerDoctor(form)

    if(res){

      if (form.image) {
        localStorage.setItem(`doctorImage_${res.doctor.id}`, form.image)
      }
        alert("Doctor is registred suuucessfully ")
       await fetchDoctorCount()
       await fetchDoctors()
        // console.log(res);
        
    }
        
    } catch (error) {
        console.log(error);
        
    }
    
}  
</script>

<template>
  <div class="bg-gray-100 p-4 min-h-screen">
    <div class="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6">
      <div class="mb-4">
        <NuxtLink to="/dashboard/admin" class="text-blue-600 hover:text-blue-800 mb-4">
          ← Back
        </NuxtLink>
        <h1 class="text-2xl font-bold text-center mb-2">Register New Doctor</h1>
        
      </div>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <!-- Personal Info -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium mb-1">First Name *</label>
            <input v-model="form.firstname" type="text" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" placeholder="First name" required>
           <p v-if="error?.firstname" class="text-red-500 text-sm mt-1">
                {{ error.firstname[0] }}
            </p>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Last Name *</label>
            <input v-model="form.lastname" type="text" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" placeholder="Last name" required>
          
            <p v-if="error?.lastname" class="text-red-500 text-sm mt-1">
                {{ error.lastname[0] }}
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium mb-1">Phone *</label>
            <input v-model="form.contactnumber" type="tel" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" placeholder=" 0300 1234567" required>
                <p v-if="error?.contactnumber" class="text-red-500 text-sm mt-1">
                {{ error.contactnumber[0] }}
            </p>
          
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Date of Birth *</label>
            <input v-model="form.dOB" type="date"  class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" required>
                <p v-if="error?.dOB" class="text-red-500 text-sm mt-1">
                {{ error.dOB[0] }}
            </p>
          
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Gender *</label>
          <select v-model="form.gender" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" required>
            <option value="">Select Gender</option>
            <option value="MALE">MALE</option>
            <option value="FEMALE">FEMALE</option>
            <option value="OTHER">OTHER</option>
          </select>

          <p v-if="error?.gender" class="text-red-500 text-sm mt-1">
                {{ error.gender[0] }}
            </p>
        </div>

        <!-- Professional Info -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium mb-1">Specialization *</label>
            <select v-model="form.specialization" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" required>
              <option value="">Select Specialization</option>
              <option value="cardiology">Cardiology</option>
              <option value="neurology">Neurology</option>
              <option value="orthopedics">Orthopedics</option>
              <option value="pediatrics">Pediatrics</option>
              <option value="general">General Medicine</option>
              <option value="surgery">Surgery</option>
              <option value="psychiatry">Psychiatry</option>
              <option value="dermatology">Dermatology</option>
            </select>

            <p v-if="error?.specialization" class="text-red-500 text-sm mt-1">
                {{ error.specialization[0] }}
            </p>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Experience (Years) *</label>
            <input v-model="form.experienceyears" type="number" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" min="0" max="50" placeholder="Years" required>
                <p v-if="error?.experienceyears" class="text-red-500 text-sm mt-1">
                {{ error.experienceyears[0] }}
            </p>
          
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium mb-1">Qualification *</label>
            <input v-model="form.qualification" type="text" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" placeholder="MBBS, MD, MS" required>
          
            <p v-if="error?.qualification" class="text-red-500 text-sm mt-1">
                {{ error.qualification[0] }}
            </p>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Availability *</label>
            <select v-model="form.availability" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" required>
              <option value="">Select Availability</option>
              <option value="AVAILABLE">AVAILABLE</option>
              <option value="UNAVAILABLE">UNAVAILABLE</option>
              <option value="ON_LEAVE">ON_LEAVE</option>
            </select>
            <p v-if="error?.availability" class="text-red-500 text-sm mt-1">
                {{ error.availability[0] }}
            </p>
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Photo</label>
          <input  accept="image/*" @change="handleFileChange"   type="file"  class="w-full p-3 border rounded-lg" />
          <img v-if="form.image" :src="form.image" class="w-20 h-20 rounded-full mt-2" />
        </div>

        <div>
          <label class="block text-sm font-medium mb-1">Address</label>
          <textarea v-model="form.address" class="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" rows="2" placeholder="Enter address"></textarea>
            <p v-if="error?.address" class="text-red-500 text-sm mt-1">
                {{ error.address[0] }}
            </p>
        </div>

        <!-- Actions -->
        <div class="flex gap-3 pt-4 ">
          
          <button type="submit" class="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">
            Register Doctor
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

   