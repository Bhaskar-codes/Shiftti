import React from 'react'
import { Warehouse, Truck, Sparkles, Wrench} from 'lucide-react'
import { useRef } from 'react'
import gsap from 'gsap'
// import ScrollTrigger from 'gsap-trial/ScrollTrigger'
import ScrollTrigger from 'gsap/ScrollTrigger.js'
import { useLayoutEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)

const Services2 = () => {

    const services = [
        {
            title: "Rooms",
            image: "/images/room.jpg",
            icon: Warehouse
        },
        {
            title: "Shifting",
            image: "/images/A Practical Interstate Removalist in Melbourne Guide for Moving Across States.jpg",
            icon: Truck
        },
        {
            title: "CLeaning",
            image: "/images/AMAZING TOOL FOR CLEANING HOME.jpg",
            icon: Sparkles
        },
        {
            title: "Other Services",
            image: "/images/download (20).jpg",
            icon: Wrench
        },
    ]


    const servicesRef = useRef(null)

useLayoutEffect(() => {

  const ctx = gsap.context(() => {

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: servicesRef.current,
        start: "top 85%",
        toggleActions: "play none none reverse",
      }
    })

    tl.from(".service-card", {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.18,
      ease: "power3.out"
    })

    .from(".service-image", {
      scale: 1.05,
      duration: 0.8,
      stagger: 0.05,
      ease: "power2.out"
    }, "-=0.8")

  }, servicesRef)

  return () => ctx.revert()

}, [])
  return (
    <>
    <div ref={servicesRef} className='w-full overflow-hidden'>
         <div className='flex servicemove  w-max  scrollbar-none '>

     <div className='grid grid-cols-4 gap-4 mt-8 shrink-0 w-[1500px]  '>
             
           
        {services.map((service, index) => {
            const Icon = service.icon
       

        return (
            <div  key={index} className='service-card p-6'>
                <div className='border-2 grid overflow-hidden cursor-pointer hover:scale-105 p-0.5 grid-rows-[0.3fr_2fr] gap-2 border-white bg-white rounded-2xl  h-100 w-full '>
                  <div className='flex items-center justify-center'>
                    <button className='bg-brand flex items-center justify-center gap-4 cursor-pointer w-full py-2 rounded-full text-2xl text-white '>
                        <Icon className='text-black'/>
                        {service.title}
                    </button>
                  </div>
                  <img className='h-full service-image w-full object-cover ' src={service.image} alt={service.title}  />
                </div>
              </div>
        )
                 })}
              </div>

     <div className='grid grid-cols-4 w-[1500px] shrink-0 gap-4 mt-8 '>
             
           
        {services.map((service, index) => {
            const Icon = service.icon
       

        return (
            <div  key={index} className='service-card p-6'>
                <div className='border-2 hover:scale-105 cursor-pointer grid overflow-hidden p-0.5 grid-rows-[0.3fr_2fr] gap-2 border-white bg-white rounded-2xl  h-100 w-full '>
                  <div className='flex items-center justify-center'>
                    <button className='bg-brand flex items-center justify-center gap-4 cursor-pointer w-full py-2 rounded-full text-2xl text-white '>
                        <Icon className='text-black'/>
                        {service.title}
                    </button>
                  </div>
                  <img className='h-full service-image w-full object-cover ' src={service.image} alt={service.title}  />
                </div>
              </div>
        )
                 })}
              </div>
              </div>
              </div>
</>
  )
}
export default Services2
