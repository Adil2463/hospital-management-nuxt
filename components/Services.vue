

<script setup>


const cards = [
    {title:'General Consultation',
    description: 'Get expert medical advice for all your health concerns with our experienced doctors.',
    btn: 'Schedule Now',
    icon: 'mdi:account-tie',
    alt: 'Consultation'
    },
    {title:'Diagnostic Services',
    description: 'Comprehensive lab tests and imaging services to diagnose and monitor your health effectively.',
    btn: 'Schedule Now',
    icon: 'mdi:chart-line',
    alt: 'Diagnostic'
    },
    {title:'Diet and Nutrition',
    description: 'Get expert advice on balanced nutrition and tailored diet plans for a healthier lifestyle.',
    btn: 'Schedule Now',
    icon: 'mdi:food-apple-outline',
    alt: 'Diet'
    },
    {title:'Skin Care',
    description: 'Specialized treatments and expert care to maintain healthy, glowing skin for all ages.',
    btn: 'Schedule Now',
    icon: 'mdi:face-woman-outline',
    alt: 'Skin'
    },
    {title:'Surgical Care',
    description: 'Advanced surgical procedures performed by skilled surgeons with a focus on safety and recovery.',
    btn: 'Schedule Now',
    icon: 'mdi:doctor',
    alt: 'Surgical'
    },
    {title:'Prevention Care',
    description: 'Proactive healthcare services designed to prevent illnesses and promote long-term wellness.',
    btn: 'Schedule Now',
    icon: 'mdi:medical-bag',
    alt: 'Prevention'
    },
    
    ]
</script>

<template>
    
    <div id="services" class="px-6 md:px-12 lg:px-20 py-16 bg-white">
            <!-- Section Header -->
            <div class="text-center mb-12">
                <p class="text-teal-600 font-medium text-lg">Our Services</p>
                <h2 class="text-3xl md:text-4xl font-bold text-gray-900">
                     What We Offer At Medicare
                </h2>
            </div>

            <!-- Services Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                <!-- Card 1 -->
                <div v-for="(card , index) in cards" :key="index"  data-aos="fade-up" :data-aos-delay="index % 3 * 100" >
                    <div class=" cursor-pointer bg-white shadow-md rounded-xl p-6 flex flex-col items-center text-center transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
                        <Icon :name="card.icon" size="100" class=" mb-4 text-teal-600" />
                   
                        <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ card.title }}</h3>
                        <p class="text-gray-600 mb-4">
                            {{ card.description }}
                        </p>
                        <button class="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-md font-medium cursor-pointer">
                            {{ card.btn }}
                        </button>
                    </div>
                    
                </div>
            </div>
    </div>


</template>

