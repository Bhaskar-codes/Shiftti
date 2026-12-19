
import React, { useState, useEffect, useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'

import SlideOne from './SlideOne'
import SlideTwo from './SlideTwo'
import SlideThree from './SlideThree'

const Homemain = () => {
  const [activeSlide, setActiveSlide] = useState(0)

  const sliderRef = useRef(null)
  const contentRef = useRef(null)
  const imageRefs = useRef([])
  const previousSlide = useRef(null)

  const slides = [SlideOne, SlideTwo, SlideThree]

  // Automatic slide change
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  // Background image animation
  useLayoutEffect(() => {
    const current = imageRefs.current[activeSlide]

    if (previousSlide.current === null) {
      gsap.set(imageRefs.current, { xPercent: 100 })
      gsap.set(current, { xPercent: 0 })
      previousSlide.current = activeSlide
      return
    }

    const previous = imageRefs.current[previousSlide.current]

    const tl = gsap.timeline()

    tl.to(previous, {
      xPercent: -100,
      duration: 1.2,
      ease: "power3.inOut"
    }, 0)

    .fromTo(current,
      { xPercent: 100 },
      {
        xPercent: 0,
        duration: 1.2,
        ease: "power3.inOut"
      },
      0
    )

    previousSlide.current = activeSlide

    return () => tl.kill()
  }, [activeSlide])

  // Your previous text animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      tl.from(".hero-title", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      })
      .from(".hero-description", {
        y: 25,
        opacity: 0,
        duration: 0.6
      }, "-=0.4")
      .from(".hero-button", {
        y: 20,
        opacity: 0,
        duration: 0.5
      }, "-=0.3")

    }, contentRef)

    return () => ctx.revert()
  }, [activeSlide])

  const CurrentSlide = slides[activeSlide]

  return (
    <div
      ref={sliderRef}
      className="relative isolate w-full min-h-[calc(100svh-80px)] h-auto  overflow-hidden"
    >
      {/* Background images */}
      <div className="absolute inset-0  z-0 overflow-hidden">
        {[
          "/images/room2.jpg",
          "/images/room.jpg",
          "https://i.pinimg.com/1200x/94/6c/60/946c605891308bde64bb2771d3dd4709.jpg"
        ].map((image, index) => (
          <div
            key={index}
            ref={el => imageRefs.current[index] = el}
            className="absolute inset-0 z-0  bg-cover bg-center bg-no-repeat opacity-45"
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}
      </div>

      {/* Current slide content */}
      <div  ref={contentRef} className='relative z-10 h-full '>
        <CurrentSlide />
      </div>
    </div>
  )
}

export default Homemain
