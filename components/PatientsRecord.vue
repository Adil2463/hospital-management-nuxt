
<script setup>
const {patients , fetchPatients } = usePatients()


onMounted( () => {
    fetchPatients()
})

</script>

<template>
  <div class="bg-white rounded-lg shadow-lg overflow-hidden">
    
    <div class="bg-blue-500 text-white text-center py-4">
      <h1 class="text-xl font-semibold">Patients List</h1>
    </div>

    <!-- Responsive Table -->
    <div class="overflow-x-auto md:overflow-visible">
      <table class="w-full min-w-[1000px] md:min-w-full"> <!-- ensures scroll on small screens -->
        <thead class="bg-gray-50 border-b">
          <tr>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">First Name</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Last Name</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Contact</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">DOB</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Gender</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Address</th>
            
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr
           v-for="patient in patients"
            :key="patient.id"
            class="hover:bg-gray-50"
          >
            <td class="px-2 py-2 text-sm text-gray-900">
                
              <!-- <input  class="border p-1 rounded w-full"/> -->
              <span>{{ patient.firstName }}</span>
                
            </td>
            <td class="px-2 py-2 text-sm text-gray-900">
                 <!-- <input class="border p-1 rounded w-full"/> -->
              <span>{{ patient.lastName }}</span>
                
            </td>
            
            <td class="px-2 py-2 text-sm text-gray-900">
                <!-- <input  class="border p-1 rounded w-full"/> -->
              <span>{{ patient.contactNumber }}</span>
               
            </td>
            <td class="px-2 py-2 text-sm text-gray-900">
                 <!-- <input type="date"  class="border p-1 rounded w-full"/> -->
              <span>{{  new Date(patient.dOB).toLocaleDateString() }}</span>
                
            </td>
            <td class="px-2 py-2 text-sm text-gray-900">
                <!-- <select class="border p-1 rounded w-full">
                <option value="MALE">MALE</option>
                <option value="FEMALE">FEMALE</option>
                <option value="OTHER">OTHER</option>
              </select> -->
              <span>{{ patient.gender }}</span>
                
            </td>
          
            
            <td class="px-2 py-2 text-sm text-gray-900">
                <!-- <input class="border p-1 rounded w-full"/> -->
              <span >{{ patient.address }}</span>
             
            </td>
            
            
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>


