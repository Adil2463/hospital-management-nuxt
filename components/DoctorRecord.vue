
<script setup>
const {fetchDoctors , doctors ,  deleteDoctor ,updateDoctor  } = useDoctors()
onMounted( () => {
    fetchDoctors()
})

const saveDoctor = async (doctor) => {
   const updated = await updateDoctor(doctor.id , doctor)
   if(updated){
    await fetchDoctors()
   }
    doctor.editing = false
    

}

</script>

<template>
  <div class="bg-white rounded-lg shadow-lg overflow-hidden">
    <!-- Header -->
    <div class="bg-blue-500 text-white text-center py-4">
      <h1 class="text-xl font-semibold">Doctors List</h1>
    </div>

    <!-- Responsive Table -->
    <div class="overflow-x-auto md:overflow-visible">
      <table class="w-full min-w-[1000px] md:min-w-full"> <!-- ensures scroll on small screens -->
        <thead class="bg-gray-50 border-b">
          <tr>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">First Name</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Last Name</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Image</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Contact</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">DOB</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Gender</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Specialization</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Qualification</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Experience (Years)</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Availability</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Address</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Update</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Delete</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr
            v-for="doctor in doctors"
            :key="doctor.id"
            class="hover:bg-gray-50"
          >
            <td class="px-2 py-2 text-sm text-gray-900">
                
              <input v-if="doctor.editing" v-model="doctor.firstname" class="border p-1 rounded w-full"/>
              <span v-else>{{ doctor.firstname }}</span>
                
            </td>
            <td class="px-2 py-2 text-sm text-gray-900">
                 <input v-if="doctor.editing" v-model="doctor.lastname" class="border p-1 rounded w-full"/>
              <span v-else>{{ doctor.lastname }}</span>
                
            </td>
            <td class="px-2 py-2 text-sm text-gray-900">
              <img v-if="doctor.image" :src="doctor.image" alt="Doctor" class="w-12 h-12 rounded-full object-cover" />
              <span v-else>No Image</span>
            </td>
            <td class="px-2 py-2 text-sm text-gray-900">
                <input v-if="doctor.editing" v-model="doctor.contactnumber" class="border p-1 rounded w-full"/>
              <span v-else>{{ doctor.contactnumber }}</span>
               
            </td>
            <td class="px-2 py-2 text-sm text-gray-900">
                 <input type="date" v-if="doctor.editing" v-model="doctor.dOB" class="border p-1 rounded w-full"/>
              <span v-else>{{ new Date(doctor.dOB).toLocaleDateString()  }}</span>
                
            </td>
            <td class="px-2 py-2 text-sm text-gray-900">
                <select v-if="doctor.editing" v-model="doctor.gender" class="border p-1 rounded w-full">
                <option value="MALE">MALE</option>
                <option value="FEMALE">FEMALE</option>
                <option value="OTHER">OTHER</option>
              </select>
              <span v-else>{{ doctor.gender }}</span>
                
            </td>
            <td class="px-2 py-2 text-sm text-gray-900">
                <input v-if="doctor.editing" v-model="doctor.specialization" class="border p-1 rounded w-full"/>
              <span v-else>{{ doctor.specialization }}</span>
               
            </td>
            <td class="px-2 py-2 text-sm text-gray-900">
                 <input v-if="doctor.editing" v-model="doctor.qualification" class="border p-1 rounded w-full"/>
              <span v-else>{{ doctor.qualification }}</span>
                
            </td>
            <td class="px-2 py-2 text-sm text-gray-900">
                <input type="number" v-if="doctor.editing" v-model.number="doctor.experienceyears" class="border p-1 rounded w-full"/>
              <span v-else>{{ doctor.experienceyears }}</span>
               
            </td>
            <td class="px-2 py-2 text-sm text-gray-900">
               <select v-if="doctor.editing" v-model="doctor.availability" class="border p-1 rounded w-full">
                <option value="AVAILABLE">AVAILABLE</option>
                <option value="UNAVAILABLE">UNAVAILABLE</option>
                <option value="ON_LEAVE">ON_LEAVE</option>
              </select>
              <span v-else>{{ doctor.availability }}</span>
               
            </td>
            <td class="px-2 py-2 text-sm text-gray-900">
                <input v-if="doctor.editing" v-model="doctor.address" class="border p-1 rounded w-full"/>
              <span v-else>{{ doctor.address }}</span>
             
            </td>
            <td class="px-2 py-2">
              <button  v-if="!doctor.editing" 
                @click="doctor.editing = true"
                class="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded cursor-pointer">
                Update
              </button>
              <button 
                v-else 
                @click="saveDoctor(doctor)" 
                class="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded cursor-pointer"
              >
                Save
              </button>
            </td>
            <td class="px-6 py-4">
              <button @click="deleteDoctor(doctor.id)" class="bg-red-500 hover:bg-red-600 text-white p-2 rounded cursor-pointer">
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>


