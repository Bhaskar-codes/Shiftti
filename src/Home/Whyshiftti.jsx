import React from 'react'
import { MapPinCheckInside, HeartHandshake, ClockFading, House, ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { useLayoutEffect } from 'react'
import ScrollTrigger from 'gsap/ScrollTrigger.js'
import { useRef } from 'react'

gsap.registerPlugin(ScrollTrigger)


const Whyshiftti = () => {
    const sectionRef = useRef(null)
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger:{
                    trigger: sectionRef.current,
                    start: "top 60%",
                    // markers:true,
                    toggleActions: "play none none reverse",
                }
            })
            tl.from(".heading2", {
                x:300,
                duration:0.8,
                stagger:0.4,
                opacity:0
            })
        })
        return() => ctx.revert()
    },[])

    const Points = [
        {
            count: 1,
            heading:"Location Focused" ,
            icon: MapPinCheckInside,
            para:"Find rooms that fit your preferred location and daily needs."  ,

        },
        {
            count: 2,
            heading:"Trusted Assistance" ,
            icon:  HeartHandshake ,
            para: "Get personal support throughout your moving journey." ,

        },
        {
            count: 3,
            heading: "Save Your Time" ,
            icon: ClockFading  ,
            para: "Simplify room hunting, cleaning, and shifting in one place." ,

        },
        {
            count: 4,
            heading: "Complete Move-In Support" ,
            icon: House ,
            para: "Get help beyond finding a room, right up to settling in." ,

        },
    ]

  return (
    <>
      <div ref={sectionRef} className='h-[calc(100vh-80px)] flex flex-col overflow-hidden  '>
        <div className='text-white mt-2 font-heading flex flex-col items-center'>
            <h1 className='text-6xl uppercase heading2 tracking-widest font-bold '>Why Choose <span className='text-brand'>SHIFTTi</span></h1>
            <p className='max-w-3xl heading2 font-serif leading-7  text-xl mt-6 text-center tracking-wider capitalize '>"Moving to a new place should feel exciting, not stressful. From finding the right room to cleaning and shifting, SHIFTTi brings everything together to make your move simple, smooth, and hassle-free."</p>

        </div>
       <div className='grid grid-cols-[1fr_2fr] flex-1 min-h-0'>

  <div className=' flex items-center justify-center  ml-4'>
    <img className='routine2 h-[350px] w-[350px] ' src="/images/3d Glass.png" alt="" srcset="" />
  </div>


        <div  className='min-h-0 grid grid-cols-2 grid-rows-3 gap-8 p-8 place-items-center'>
    {Points.map((point, index) => {
        const Icon = point.icon
        return (
    <div key={index} className='w-full h-full max-h-40 heading2  rounded-2xl bg-dark '>
        <div className='flex flex-col p-4 gap-3 '>
            <div className='flex justify-between'>

            <div className='flex  gap-4  text-beige font-heading'>
                <span className='h-10 text-2xl w-10 bg-brand rounded-full flex items-center justify-center'>{point.count}</span>
                <h1 className='tracking-wider text-2xl'>{point.heading}</h1>
            </div>
            <span className='text-brand '><Icon size={34}/></span>
            </div>
            <div >
                <p className='text-[16px] text-start  max-w-[40vh] ml-15 text-gray-300 capitalize font-body '>{point.para} </p>
            </div>
        </div>
    </div>
        )
})}
    <div className='col-span-2 capitalize flex flex-col text-beige heading2 items-center w-2/3 rounded-2xl h-33 gap-2 bg-brand translate-y-4'>
    <div className='flex flex-col leading-7  p-2 items-center '>

    <h3 className='text-2xl tracking-wider font-heading font-bold'>Ready to make your move</h3>
    <p>let <span className='uppercase'>shiftti </span> make your next move easier.</p>
    </div>
    <button className='border-gray-300 border-1 flex items-center gap-4  cursor-pointer  px-6 capitalize hover:border-2 transition-all  hover:scale-102 hover:font-body  tracking-wider rounded-3xl text-2xl  py-1'>get started <ArrowRight size={34} strokeWidth={1}/> </button>
    </div>

  </div>
</div>
<div>
    <div>

    <div></div>
    <span></span>
    </div>
    <div>
        <p></p>
    </div>
</div>
      </div>
    </>
  )
}

export default Whyshiftti
