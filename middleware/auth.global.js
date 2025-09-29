

// export default defineNuxtRouteMiddleware((to , from) =>{

    
//     const token = useCookie("HospitalManSys").value

//     const role = useCookie("HospitalManSysRole").value

//     if(!token){
//         if(to.path.startsWith("/dashboard") ||  to.path === "/patient/register" ){

//             return navigateTo("/login")
//         }
//         return
//     }

//     if(role === "PATIENT"){
//         if(to.path.startsWith("/dashboard/admin") || to.path.startsWith("/dashboard/doctor") ){
//             return navigateTo("/")

//         }
//     }
    

//      if(role === "DOCTOR"){
//         if( to.path.startsWith("/dashboard/admin")){
//             return navigateTo("/")

//         }
//     }
        
  
    
// })




export default defineNuxtRouteMiddleware((to, from) => {
  if (import.meta.server) {
    const token = useCookie("HospitalManSys").value
    const role = useCookie("HospitalManSysRole").value

   
    if (!token) {
      if (
        to.path.startsWith("/dashboard") ||
        to.path === "/patient/register" 
      
      ) {
        return navigateTo("/login")
      }
      return
    }

   
    if (role === "PATIENT") {
      if (to.path.startsWith("/dashboard/admin") || to.path.startsWith("/dashboard/doctor")) {
        return navigateTo("/")
      }
    }

    if (role === "DOCTOR") {
      if (to.path.startsWith("/dashboard/admin") ||  to.path === "/patient/register") {
        return navigateTo("/")
      }
    }
    if (role === "ADMIN") {
            if (to.path === "/patient/register") {
            return navigateTo("/")
            }
    }
   
  }
})
