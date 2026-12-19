import { ArrowUpRight } from 'lucide-react'
import React, { useRef } from 'react'
import gsap from 'gsap'
import { useLayoutEffect } from 'react'
import ScrollTrigger from 'gsap/ScrollTrigger.js'
import circle2 from "/images/circle2.png" 
import Shipping from "/images/Shipping.png"
gsap.registerPlugin(ScrollTrigger)

const Customerex = () => {

    const customerref = useRef()
   useLayoutEffect(() => {

  const ctx = gsap.context(() => {

    // Counter animation
    const counters = gsap.utils.toArray(".counter");

    counters.forEach((counter) => {

      const target = Number(counter.dataset.target);
      const suffix = counter.dataset.suffix;
      const obj = { value: 0 };

      gsap.to(obj, {
        value: target,
        duration: 2,
        ease: "power2.out",

        scrollTrigger: {
          trigger: counter,
          start: "top 80%",
          toggleActions: "play none none none",
          once: true,
        },

        onUpdate: () => {
          counter.textContent = Math.floor(obj.value) + suffix;
        },
      });

    });


    // First row animation
    gsap.fromTo(".servicebox",
      { scale: 1.07 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".servicebox",
          start: "top 85%",
          end: "top 35%",
          scrub: 2,
          // markers: true,
        }
      }
    );


    // Second row animation
    gsap.fromTo(".servicebox2",
      { scale: 1.07 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".servicebox2",
          start: "top 85%",
          end: "top 35%",
          scrub: 3,
          // markers: true,
        }
      }
    );

  }, customerref);

  return () => ctx.revert();

}, []);
  return (
    <section ref={customerref} className='w-full px-12 py-20 overflow-hidden '>
        <div className='servicebox grid grid-cols-[1fr_1.4fr]  gap-6'>

            {/* box1 */}
            <div className='h-[400px]  rounded-[30px] font-bold bg-brand p-6 pl-0'>
                  <div className='grid h-full grid-cols-[1.5fr_1fr] '>
                      <div>
                        <img className='pl-0  pt-0 object-cover ' src={circle2} alt="" srcset="" />
                      </div>
                    <div className='flex flex-col items-center justify-between font-[font1] text-[var(--text)]'>
                        <div className='flex flex-col items-center justify-center gap-3 '>
                        <h1 className='text-7xl text-body  font-heading counter '
                          data-target="100"
  data-suffix="+"
                        >0+</h1>
                        <h1 className='text-4xl text-center pl-8 text-beige  '>Rooms Successful Found</h1>
                        <p className='max-w-55 font-body text-beige  '>Helping people find a place that feels like home</p>

                        </div>
                        <button className='text-beige flex items-center gap-4 px-4 py-4 text-4xl text-nowrap !border-1 !border-gray-300 cursor-pointer  custom-btn '>Explore Now <span><ArrowUpRight className='size-12 upDown'/></span> </button>
                    </div>
                  </div>
            </div>

            {/* box2 */}
            <div className='h-[400px] bg-white rounded-[30px]  overflow-hidden'>
                <div className='grid grid-cols-[2fr_1fr] h-full'>
                    <div className=''>
                        <img className='h-full object-cover  brightness-90' src="https://i.pinimg.com/736x/26/66/33/26663385cf4068a85a48b815934d2251.jpg" alt="" srcset="" />
                    </div>
                    <div className='flex flex-col items-center justify-between'>
                        <div></div>
                        <div className='font-[font1]  mb-32 flex flex-col gap-8  items-center  '>
                            <h2 className='counter text-brand text-8xl font-bold'
                              data-target="80"
  data-suffix="%"
                            >0%</h2>
                            <h1 className='text-4xl flex  font-heading font-bold  pl-8 text-dark'>Happy Customers</h1>
                            <p className='max-w-[15rem] text-gray-600 text-2xl'>Making every move a smoother experience.</p>
                        </div>
                    </div>
                </div>
                

            </div>

        </div>

        <div className='servicebox2 grid grid-cols-[1.4fr_1fr] gap-6 mt-6'>

            {/* box3 */}
            <div className='h-[400px] rounded-[30px]  bg-gray-400 overflow-hidden  '>
                <div className='grid grid-cols-[1.5fr_2fr] h-full'>
                    <div className='flex flex-col items-center justify-between  pb-4 pl-0'>
                        <div className='font-[font11] p-12 flex flex-col h-full items-center gap-4'>
                           <h1 className='text-7xl text-body font-bold font-heading counter '
                          data-target="100"
  data-suffix="+"
                        >0+</h1>
                        <h2 className='text-5xl text-white text-nowrap '>Moves Made Easier</h2>
                        <p className='text-xl  font-body text-beige '>Supporting hassle-free shifting experiences.</p>

                        </div>
                        <button className='  custom-btn pl-0  text-white border-2 font-[font1] border-white px-4 py-4 cursor-pointer text-4xl flex text-nowrap items-center gap-4  '>Shift Now <span><ArrowUpRight className='size-12 upDown'/></span></button>
                    </div>
                    <div>
                        <img className='h-full object-cover ' src={Shipping} alt="" srcset="" />
                    </div>

                </div>
            </div>

            {/* box4 */}
            <div className='h-[400px] rounded-[30px] p-6'>
                <div className='grid grid-cols-[1.5fr_1fr] gap-4 '>
                    <div className='flex flex-col justify-between gap-28'>
                        <div className=' text-beige leading-20  font-[font1]  '>
                    <h1 className='text-7xl text-body font-bold font-heading counter '
                          data-target="50"
                    data-suffix="+"
                        >0+</h1>
                        <h1 className='text-4xl m-4 ml-0  text-beige '>Spaces Cleaned</h1>
                        <p className='leading-5  font-heading'>Getting new spaces ready for a fresh start.</p>
                        </div>
                        <button className=' !font=[font1] custom-btn cursor-pointer border-white px-8 py-4 text-4xl flex text-nowrap items-center gap-4  '>Our Process <span><ArrowUpRight className='size-12 upDown'/></span></button>
                    </div>
                    <div>
                        <img className='h-full w-full object-cover' src="/images/CleaningStaff.jpg" alt="" />
                    </div>
                </div>
            </div>
        </div>

    </section>
  )
}

export default Customerex