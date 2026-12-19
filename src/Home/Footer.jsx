import { ArrowRight, ArrowUpRight, Copyright, PhoneOutgoing, Send } from 'lucide-react'
import React, { useRef } from 'react'
import gsap from 'gsap'
import { useLayoutEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'


gsap.registerPlugin(ScrollTrigger)

const Footer = () => {

    const contref = useRef()
useLayoutEffect(() => {
  const ctx = gsap.context(() => {
    const boxes = gsap.utils.toArray(".footer-main > div")

    const tl = gsap.timeline({
      paused: true,
    })

    boxes.forEach((box, index) => {
      const items = box.querySelectorAll(".footer-item")

      tl.from(
        box,
        {
          y: 500,
          duration: 2,
          ease: "power3.out",
        },
        index === 0 ? 0 : "-=1.85"
      )

      tl.from(
        items,
        {
          y: 15,
          opacity: 0,
          duration: 0.4,
          stagger: 0.04,
          ease: "power2.out",
        },
        "-=1.4"
      )
    })

    ScrollTrigger.create({
      trigger: contref.current,
      start: "top 80%",
    //   markers: true,

      onEnter: () => {
        tl.play()
      },

      onLeaveBack: () => {
        tl.reverse()
      },
    })

  }, contref)

  return () => ctx.revert()
}, [])

  return (
    <section ref={contref} className='h-[90vh] mt-10 w-full overflow-hidden  '>
        <div className='footer-main grid grid-cols-3 text-beige  gap-8 h-full pb-10 pl-10 pr-10'>
            {/* box1 */}
            <div className=' rounded-4xl bg-dark h-full gap-5 grid  grid-rows-[2fr_0.2fr]'>
                {/* box1 */}
                    <div className=' pt-12  p-12 text-5xl gap-8 font-[font1] font-semibold flex flex-col '>
                        <span className='footer-item'>Home</span>
                        <span className='footer-item'>About us</span>
                        <span className='footer-item'>Rooms</span>
                        <span className='footer-item'>Services</span>
                        {/* <span className='footer-item'>Insights</span> */}
                        <span className='footer-item'>Contact</span>
                    </div>
                    <div className='flex justify-around mb-20  '>
                        <span className='flex footer-item items-center justify-center gap-6 text-gray-400 font-[font1]'>Privacy Policy <span><ArrowRight/></span> </span>
                        <span className='flex footer-item items-center justify-center gap-6 text-gray-400 font-[font1]'>Terms $ Conditions <span><ArrowRight/></span> </span>
                    </div>
                
            </div >

            {/* box2 */}
            <div className='grid grid-rows-[1fr_1fr_3fr] p-6 gap-8 '>
                <div className='flex items-center justify-center bg-dark rounded-4xl text-beige text-3xl '>
                      <h3 className='footer-item  flex justify-around  w-full flex-row items-center'>7067000100187 <PhoneOutgoing className='text-brand size-7' /> </h3>
                  
                </div>
                <div className='flex  items-center  bg-dark rounded-4xl text-beige text-3xl '>
                    <h3 className='footer-item flex justify-around text-2xl   w-full   flex-row items-center'>official.shiftti@gmail.com <Send className='text-brand size-7' /></h3>
                </div>
                <div className='flex   items-center justify-center gap-6 flex-col  bg-dark rounded-4xl text-beige '>
                    <h3 className='font-[font1] footer-item text-4xl max-w-[80%] font-bold leading-12'>Lets Make Your Move Easier</h3>
                    <p className='max-w-[70%] flex self-center text-brand capitalize'>Looking for a room or planning to move? Get in touch with SHIFTTi.</p>

                    <div>

                     <div className="flex items-center gap-4">
    <input
      type="email"
      placeholder="Your Email"
      className="footer-item flex-1 bg-transparent text-[26px] text-beige  outline-none"
      />

    <ArrowUpRight className='footer-item' size={32} strokeWidth={1.5} />
  </div>
   <div className="mt-5 footer-item h-[2px] w-[22vw] bg-black"></div>
      </div>
                </div>
            </div>

            {/* box3 */}
            <div className=' rounded-4xl bg-dark h-full gap-5 grid p-12  grid-rows-[2fr_0.2fr] '>

                <div className='flex flex-col gap-8 font-[font1]'>

                <h1 className=' footer-item text-5xl font-bold '>Connect With Us</h1>
                <div className='flex flex-col gap-8 font-[font1] text-3xl text-beige'>

                <span className='footer-item flex gap-8 items-center justify-start '>Instagram <ArrowUpRight className='size-9 text-brand upDown'/></span>
                <span className='footer-item flex gap-8 items-center justify-start '>Facebook <ArrowUpRight className='size-9 text-brand '/></span>
                <span className='footer-item flex gap-8 items-center justify-start '>Whatsapp <ArrowUpRight className='size-9 text-brand '/></span>
                <span className='footer-item flex gap-8 items-center justify-start '>LinkedIn&nbsp; <ArrowUpRight className='size-9 text-brand '/></span>
                </div>
                </div>
                <div className='font-[font1] text-gray-400' >
                    <span className='flex footer-item items-center'>@SHIFTTi 2026. <span>  <Copyright className='size-4' /></span>&nbsp; All Rights Reserved</span>
                </div>
            </div>

        </div>

    </section>
  )
}

export default Footer