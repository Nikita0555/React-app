import React from 'react'
import Hero from '../Hero/Hero'
import Title from '../Title/Title'
import Doctors from '../Doctors/Doctors'
import About from '../About/About'
import Services from '../Services/Services'
import Touch from '../Touch/Touch'

const Home = () => {
  return (
    <div className="home-page">
      <Hero />

      <div className="container home-container">
        <Title title="Meet Our Doctors" />
        <div id="doctors">
          <Doctors />
        </div>

        <About />

        <Title title="Our Services" />
        <Services />

        <Title title="Get in touch" />
        <Touch />
      </div>
    </div>
  )
}

export default Home