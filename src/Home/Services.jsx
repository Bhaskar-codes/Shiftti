import React from 'react'
import { Warehouse } from 'lucide-react'
import Services2 from './Services2'
import gsap from 'gsap'
// import ScrollTrigger from 'gsap-trial/ScrollTrigger'
import ScrollTrigger from 'gsap/ScrollTrigger.js'
import { useLayoutEffect } from 'react'
import { useRef } from 'react'


gsap.registerPlugin(ScrollTrigger)

const Services = () => {

    const sectionRef = useRef(null)

  useLayoutEffect(() => {

    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
       
          toggleActions: "play none none reverse",
        }
      })

      tl.from(".service-heading", {
        y: 70,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      })
      .from(".service-description", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.5")
      .from(".service-button", {
        y: 25,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out"
      }, "-=0.4")

    }, sectionRef)

    return () => ctx.revert()

  }, [])
  return (
    <section ref={sectionRef} className='h-screen grid grid-rows-[1fr_2fr] mt-10 w-full overflow-hidden '>
        <div className='topContent flex flex-col items-center justify-center gap-6 font-heading  text-white '> 
            <h2 className='service-heading capitalize max-w-4xl text-shadow-brand text- text-center tracking-widest text-6xl text-wrap leading-18 '>making your space clean and move in ready</h2>
            <p className='service-description tracking-wider text-[16px]'>“Complete move-in assistance, from finding your space to settling in.”</p>
            <button className='service-button bg-brand text-2xl cursor-pointer custom-btn tracking-wider'>Discover More</button>
        </div>
       <Services2/>
    </section>
  )
}

export default Services
