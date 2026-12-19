import React from 'react'
import { MoveRight } from 'lucide-react'

const SlideTwo = () => {
  return (
   
       <section className="relative isolate h-full w-full  grid grid-cols-1 lg:grid-cols-[1.8fr_1fr]">

      {/* Background image
      <div className="absolute inset-0 -z-10 homeimage bg-[url('/images/room.jpg')] bg-cover bg-center bg-no-repeat opacity-45">
      </div> */}

      {/* Left content */}
      <div className="flex flex-col hero-title  pl-16">
        <h4 className='text-5xl flex gap-6 text-white mt-34 overflow-hidden font-bold  '>
          <span className='text-white hero-title overflow-hidden'>FIND YOUR SPACE WITH <span className='text-brand font-bold capitalize'>SHIFTTi </span>  </span> 
          </h4>
        <h1 className="font-body overflow-hidden  text-[84px] text-white text-wrap mt-6 leading-24  uppercase ">
         Your Next Room Is Just Around the Corner. 
        </h1>
        <p className='text-[16px] hero-description capitalize overflow-hidden text-justify w-3xl leading-8 text-beige text-wrap mt-10 '>Looking for a room in Indore? Tell us your preferred location, budget and requirements. We'll help you find a room that fits your needs.</p>
        <button className='custom-btn bg-brand text-white w-2xs text-2xl text-nowrap flex items-center justify-center gap-6  relative left-20 cursor-pointer top-20  '>Find My Room <MoveRight size={46} strokeWidth={1} /> </button>
      </div>

      {/* Right content */}
      <div className='flex justify-center relative  items-end right-5 bottom-4'>
        <div className=' bg-page hero-button grid grid-cols-2 rounded-xl  '>
          <div className='flex  flex-col  '>
            <div className='  h-12 w-12 flex items-center justify-center relative top-5 left-6 outline-none  rounded-full bg-amber-600'><span className='flex  text-[30px] text-white text-body  '>2</span></div>
            <h1 className='flex items-center text-3xl overflow-hidden relative text-white text-body  w-50 leading-10 mt-10 left-10 text-wrap   '>Luxury Rooms For You</h1>
            <span className='flex items-center left-12 text-sage relative '><MoveRight size={110} strokeWidth={0.5} /></span>
          </div>
          <div className='h-full w-full'>
            <img className='h-full w-full p-1 object-cover  ' src="/images/room.jpg" alt="" srcset="" />
          </div>
        </div>
      </div>

    </section>
  
  )
}

export default SlideTwo
