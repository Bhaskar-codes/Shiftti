import React from 'react'
import { Menu, X } from 'lucide-react'

const Navbar = () => {
  return (
    <div className='font-body px-4 md:px-10  w-full  h-[80px] fixed z-50 bg-page  flex justify-around items-center'>
      <div className=' '>
        <h1 className='text-4xl tracking-widest font-bold overflow-hidden text-brand '>SHIFTTi</h1>
      </div>
      <div className=' text-beige '>
        <nav className='hidden md:flex text-xl px-4 flex-row gap-6 '>
            <a className='hover:text-brand tracking-wider hover:scale-[1.1] transition-all hover:rotate-2 ' href="Home">Home</a>
            <a className='hover:text-brand tracking-wider hover:scale-[1.1] transition-all hover:rotate-2 ' href="">Rooms</a>
            <a className='hover:text-brand tracking-wider hover:scale-[1.1] transition-all hover:rotate-2  ' href="Home">Services</a>
            <a className='hover:text-brand tracking-wider hover:scale-[1.1] transition-all hover:rotate-2 ' href="Home">About</a>
            <a className='hover:text-brand tracking-wider hover:scale-[1.1] transition-all hover:rotate-2 ' href="Home">Contact</a>
        </nav>
      </div>
      <button className="md:hidden text-brand">
  <Menu size={30} />
</button>
      <div className='hidden  md:flex gap-4 items-center justify-center' >
        <p className='text-[16px] text-sage'>Are you a Owner</p>
        <button className='text-xl custom-btn cursor-pointer  '>List Your Property</button>
      </div>
    </div>
  )
}

export default Navbar
