import React, { useLayoutEffect, useRef } from 'react'
import Working2 from './Working2'
import { ScrollTrigger } from 'gsap/all'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger)
gsap.registerPlugin(SplitText)


const Working = () => {

    const sectionRef = useRef(null)
    const stepsRef = useRef(null)
    const headingRef = useRef(null)

  
useLayoutEffect(() => {

    const ctx = gsap.context(() => {

         gsap.from(".heartimg", {
            x:-100,
            opacity:0,
            // duration:2,
            scrollTrigger:{
                trigger:".heartimg",
                start: "top 50%",
                // end: "top 70%",
                // markers:true,
                scrub:2,
            }
        })
        const steps = gsap.utils.toArray('.work-step')

        const stepHeight = stepsRef.current.parentElement.clientHeight

        gsap.to(stepsRef.current, {
            y: -(stepHeight * (steps.length - 1)),
            ease: 'none',

            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: `+=${stepHeight * (steps.length - 1)}`,
                pin: true,
                scrub: 1,
                anticipatePin: 1,
            }
        })

    const split = SplitText.create(headingRef.current, {
    type: "words, chars",
    wordsClass: "split-word",
    charsClass: "split-char"
})
        gsap.from(split.chars, {
            y:80,
            opacity: 0,
            duration:0.8,
            stagger:0.05,
            ease: "power3.out",

            scrollTrigger: {
    trigger: sectionRef.current,
    start: "top 30%",
    // markers:true,
    toggleActions: "play none none reverse"
}
        })
       


    }, sectionRef)

    return () => ctx.revert()

}, [])



  return (
    <>
    <section ref={sectionRef} className='h-screen overflow-hidden '>
        <div className='grid p-4 h-full pb-0  grid-cols-2   gap-4'>
            <div className='relative flex justify-center items-center  '>

            <div className="absolute heartimg  h-[600px] w-[600px]   rounded-3xl bg-[url('/images/heart.png')] opacity-50 bg-contain bg-center bg-no-repeat  "/>
             
  
  <div className="relative z-10 flex max-w-0.5  items-center justify-center text-white">
    <h1 ref={headingRef} className="text-7xl text-wrap leading-24 uppercase text-center font-body tracking-wider font-bold">How <span className='uppercase text-8xl  text-brand '>shiftti</span> Works</h1>
  </div>
 </div>
            
    <div className='flex h-full overflow-hidden flex-col flex-nowrap gap-4 p-16 scrollbar-none   '>
     <div ref={stepsRef}>
          <Working2/>
     </div>
    </div>
</div>

        

    </section>
    </>
  )
}

export default Working
