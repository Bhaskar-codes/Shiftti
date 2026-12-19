import React from 'react'

import { MoveRight } from 'lucide-react'

const SlideOne = () => {
  return (
    <section className="relative isolate w-full overflow-hidden  h-full  grid grid-cols-1 lg:grid-cols-[1.8fr_1fr]">

      {/* Background image
      <div className="absolute inset-0 -z-10 homeimage bg-[url('/images/room2.jpg')] bg-cover bg-center bg-no-repeat opacity-45">
      </div> */}

      {/* Left content */}
      <div className="flex hero-title flex-col  pl-16">
        <h4 className='text-5xl flex gap-6 text-white mt-34 overflow-hidden font-bold  '>
          <span className='text-brand overflow-hidden'>Find.</span> 
          <span className='overflow-hidden '>Clean. </span>
          <span className='text-brand overflow-hidden'>Shift.</span> 
          <span className='overflow-hidden '>Settle.</span>
          </h4>
        <h1 className="font-body overflow-hidden  text-[84px] text-white text-wrap mt-6 leading-24  uppercase ">
          Planning To Move Let <span className='text-brand font-bold capitalize'>SHIFTTi </span> Make It Easy
        </h1>
        <p className='text-[16px] hero-description capitalize overflow-hidden text-justify w-3xl leading-8 text-beige text-wrap mt-10 '>Finding a room and moving into a new place shouldn't be stressful. SHIFTTi helps you discover rooms, arrange professional cleaning, and shift your belongings with ease. Everything you need for a smoother move, all in one place.</p>
        <button className='bg-brand text-white w-2xs text-2xl text-nowrap relative flex items-center justify-center gap-6 cursor-pointer custom-btn left-20 top-20  '>Check Out <MoveRight size={46} strokeWidth={1} /> </button>
      </div>

      {/* Right content */}
      <div className='flex justify-center relative  items-end right-5 bottom-4'>
        <div className=' bg-page hero-button grid grid-cols-2 rounded-xl '>
          <div className='flex  flex-col  '>
            <div className='  h-12 w-12 flex items-center justify-center relative top-5 left-6 outline-none  rounded-full bg-amber-600'><span className='flex  text-[30px] text-white text-body  '>1</span></div>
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


export default SlideOne
