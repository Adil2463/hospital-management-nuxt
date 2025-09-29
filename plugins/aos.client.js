


import AOS from 'aos'
import 'aos/dist/aos.css'

export default defineNuxtPlugin(() => {
  AOS.init({
    duration: 800,     
    once: true           
  })
   if (process.client) {
    window.addEventListener('load', () => AOS.refresh()) 
  }
})
