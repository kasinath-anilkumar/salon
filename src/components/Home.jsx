import React from 'react'
import Header from './Header'
import Hero from '../pages/Hero'
import Services from '../pages/Services'
import About from '../pages/About'
import Offers from '../pages/Offers'
import OurWork from '../pages/OurWork'
import Reviews from '../pages/Reviews'
import FloatingButtons from "../pages/FloatingButtons";
import QuickBooking from '../pages/QuickBooking'
import WhyChooseUs from '../pages/WhyChooseUs'
import Footer from './Footer'

const Home = () => {
  return (
      <>
        <FloatingButtons />
          <Header />
          <Hero />
          <Services />
          <About />
          <Offers />
          <OurWork />
          <Reviews />
          <QuickBooking />
          <WhyChooseUs />
          <Footer />
      </>
  )
}

export default Home