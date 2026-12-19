
import React from 'react'
import Navbar from './navigation/Navbar'
import Homemain from './Home/Homemain'
import Services from './Home/Services'
import Working from './Home/Working'
import FindRoom from './Home/FindRoom'
import Whyshiftti from './Home/Whyshiftti'
import Customerex from './Home/Customerex'
import Contact from './Home/Contact'
import Footer from './Home/Footer'

const App = () => {
  return (
    <div className="w-full min-h-screen bg-page">
      <Navbar />

      <main className="pt-[72px]">
        <Homemain />
        <Services/>
        <Working/>
        <FindRoom/>
        <Whyshiftti/>
        <Customerex/>
        <Contact/>
        <Footer/>
      </main>
    </div>
  )
}

export default App
