<script setup>
const { generalError, doctorAppointments , fetchDoctorAppointments, updateAppointmentStatus} = useAppointments()


onMounted (async ()=> {
await fetchDoctorAppointments()
})

const Confirm = (id) => updateAppointmentStatus(id , "CONFIRMED")
const reject = (id) => updateAppointmentStatus(id , "REJECTED")
</script>




<template>
  <div class="bg-white rounded-lg shadow-lg overflow-hidden">
    
    <div class="bg-blue-500 text-white text-center py-4">
      <h1 class="text-xl font-semibold"> Appointments</h1>
    </div>

    <div v-if="generalError" class="text-red-500 mb-4">
      {{ generalError }}
    </div>

    <!-- Responsive Table -->
    <div v-else  class="overflow-x-auto md:overflow-visible">
      <table class="w-full min-w-[1000px] md:min-w-full"> 
        <thead class="bg-gray-50 border-b">
          <tr>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Date</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Time</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Status</th>
            <th class="px-3 py-1 text-left text-sm font-medium text-gray-700">Actions</th>
           
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr
          v-for="appt in doctorAppointments"
          :key="appt.id"
           
            class="hover:bg-gray-50"
          >
            <td class="px-2 py-2 text-sm text-gray-900">
                
            
              <span> {{ new Date(appt.date).toLocaleDateString() }}</span>
                
            </td>
            <td class="px-2 py-2 text-sm text-gray-900">
                
              <span>{{ appt.time }}</span>
                
            </td>
            
            <td class="px-2 py-2 text-sm">
               
              <span  
              class="px-2 py-1 rounded-full text-xs font-medium"
              :class="{
                'bg-yellow-100 text-yellow-800': appt.status === 'PENDING',
                'bg-green-100 text-green-800': appt.status === 'CONFIRMED',
               }"

              
              >{{ appt.status }}
              </span>
               
            </td>

            <td class="px-2 py-2 space-x-2">
             <button
               v-if="appt.status === 'PENDING'"
               class="px-3 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600 cursor-pointer"
               @click="Confirm(appt.id)"
             >
               Confirm
             </button>
             <button
               v-if="appt.status === 'PENDING'"
               class="px-3 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 cursor-pointer"
               @click="reject(appt.id)"
             >
               Reject
             </button>
           </td>
            
          </tr>
        </tbody>
      </table>

      <div v-if="doctorAppointments.length === 0" class="mt-4 text-gray-500 text-center">
        No appointments found.
      </div>
    </div>
  </div>
</template>

