import React from 'react'
import { MoveRight, MessageCircleMore } from 'lucide-react'
import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)

const FindRoom = () => {

  const sectionRef = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger:{
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 40%",
            // markers: true,
            toggleActions: "play none none reverse",
            scrub:2
          }
        })
        tl.from(".heading", {
          x: -200,
          opacity:0,
          duration:1.5,
          stagger:0.4,
        })
        // tl.from(".para", {
        //   x: -200,
        //   opacity:0,
        //   duration:1.5,
        //   // stagger: 0.4
        // })
        tl.from(".room-btn", {
          x: 10,
          opacity: 0,
          duration: 1.5,
          stagger: 0.4
        })
        // tl.from(".image", {
        //   x: -300,
        //   opacity:0,
        //   duration:1.5,
        //   stagger:0.4
        // })
        tl.from(".video", {
          x:200,
          opacity:0,
          duration:1
        })

    })
      return () => ctx.revert()
  },[])

  return (
    <>
    <div ref={sectionRef} className='h-screen flex flex-col  overflow-hidden '>
    <h1 className='text-6xl heading text-beige font-body mt-0  tracking-wider font-bold ml-22'>Discover <span className='text-brand'>Rooms</span></h1>
    <div className='flex flex-row gap-12' >
      <p className='max-w-3xl heading leading-6 text-gray-300 mt-4 font-heading tracking-wider ml-22'>"Explore a handpicked selection of rooms that match your lifestyle, location, and budget. From cozy single rooms to comfortable shared spaces, find the right place to call home with SHIFTTi."</p>
      <div className='text-beige button items-center mt-8  text-xl  font-heading flex gap-6 '>

      <button className='cursor-pointer room-btn flex flex-row gap-4 items-center  font-bold underline border-white custom-btn '> Explore More <MoveRight size={16} strokeWidth={2} /> </button>
      <button className='px-8 py-2 room-btn hover:scale-105 transition-all cursor-pointer border-white border-1 '>Services</button>
      <button className='px-4 py-2 room-btn hover:scale-105 flex flex-row gap-4  transition-all cursor-pointer border-white border-1'>Chat with us</button>
      </div>
      </div>
    
      <div className='grid grid-cols-2 flex-1  '>
        <div className=' p-8 grid grid-cols-3 grid-rows-[2fr_1fr] gap-4 h-full  '>
          <div className='col-span-3 relative overflow-hidden '>
            <img className='h-full heading inset-0 absolute w-full object-fill ' src="https://i.pinimg.com/736x/8b/7d/bb/8b7dbb07467254ef54edef3e4c4d50d6.jpg " alt="" />
          </div>
          <div className=''>
            <img className='object-cover heading h-full w-full ' src="https://i.pinimg.com/736x/04/56/3a/04563aa3a2126a4b71a25c7374a1473a.jpg" alt="" srcset="" />
          </div>
          <div className=''>
            <img className='object-cover heading h-full w-full  ' src="https://i.pinimg.com/736x/d5/c5/de/d5c5de221dc828b59f4c8ef59e5c4fa2.jpg" alt="" srcset="" />
          </div>
          <div className=''>
            <img className='object-cover heading h-full w-full ' src="https://i.pinimg.com/736x/46/b0/11/46b011203c9e7561915312810537a11a.jpg" alt="" srcset="" />
          </div>
        </div>
        <div className=''>
          <video className='h-full video w-full object-cover object-center-[40%]  p-14' src="/images/video.MP4" autoPlay loop muted></video>
        </div>
      </div>
    </div>
    </>
  )
}

export default FindRoom
