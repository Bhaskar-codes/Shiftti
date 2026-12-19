import React from 'react'

const Working2 = () => {

    const Steps = [
        {
            count: 1,
            heading: "Share Your Requirements",
            para: "Tell us where you want to move, your budget, room preferences and the services you need.",
            img:"/images/circle.png"
        },
        {
            count: 2,
            heading: "Find Your Perfect Spaces",
            para: "We help you discover suitable rooms based on your location, budget and preferences.",
            img:"/images/circle.png"
        },
        {
            count: 3,
            heading: "Get Ready to Move",
            para: "Arrange cleaning for your new room and shifting assistance for your belongings.",
            img:"/images/circle.png"
        },
        {
            count: 4,
            heading: "Settle In Comfortably",
            para: "Your room is ready, your belongings are in place, and you're ready to start a new chapter.",
            img:"/images/circle.png"
        },
    ]

  return (
    <>

        {Steps.map((step, index) => {

          return(  
            <div key={index} className='work-step text-beige font-heading h-[calc(100vh-128px)] flex flex-col justify-center  items-center tracking-wider  px-8 py-4  gap-4  shrink-0'>
            <h4 className='text-4xl tracking-widest text-brand '>STEP <span>{step.count}</span></h4>
            <h1 className='text-4xl flex uppercase  flex-nowrap '>{step.heading} </h1>
            <p className='text-2xl tracking-widest text-gray-400'>{step.para}</p>
            <img className='h-[150px] w-[150px] mt-3.5 routine' src={step.img} alt="" />
        </div>
          )
    })}
   
    </>
  )
}

export default Working2
