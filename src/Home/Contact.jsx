import { ArrowUpRight } from 'lucide-react'
import React, { useRef } from 'react'
import gsap from 'gsap'
import { useLayoutEffect } from 'react'
import ScrollTrigger from 'gsap/ScrollTrigger.js'

gsap.registerPlugin(ScrollTrigger)

const Contact = () => {

    const sectionReference = useRef()

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo (".contact-card", {
            y:250,
             scale:1.07,
        },
        {
             y:0,
           scale:1,
            ease: "none",


              scrollTrigger: {
          trigger: ".contact-card",
          start: "top 90%",
          end: "top 40%",
          scrub: 2,
          
        //   markers: true,
        }
      }
    )

  }, sectionReference)

  return () => ctx.revert()

}, [])
   

  return (
    <section ref={sectionReference} className='w-full h-screen grid grid-rows-[3fr_1fr]  '>
        <div className='relative p-12 pb-0  contact-stack '>
            <div className='h-[35rem] w-[88rem]  grid bg-black contact-card rounded-[5em] text-white grid-cols-[2.5fr_1fr]  '>
                <div className='flex flex-col items-center justify-center gap-20 '>
                    <h1 className='font-heading capitalize  tracking-[0.1em]  text-8xl  top-30 left-20 font-semibold  '>  Let`s talk about <br /> your project! </h1>
                    <button className='  flex items-center self-start ml-34 justify-center  custom-btn  text-black px-8 py-4 text-4xl tracking-wider  gap-6   font-[font1]    '>Contact Us <span><ArrowUpRight className='size-12 upDown'/></span> </button>
                </div>
              

            </div>
        </div>
         <div className=' flex items-center justify-center  '>
             <h1 className='font-heading tracking-[0.4em] text-brand font-bold leading-0 uppercase text-[10em] '>shiftti</h1> 
        </div>
    </section>
  )
}

export default Contact