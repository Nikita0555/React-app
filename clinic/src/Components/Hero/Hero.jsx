import React from 'react'
import './Hero.css'
import { HashLink } from 'react-router-hash-link'

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-text">
        <h1>A perfect family clinic for both kids and adults!</h1>
        <p>
          We provide you with the best care options tailored to your health
          needs. Undergo treatment with our highly qualified doctors and consult
          with us to find the service that best suits your health.
        </p>

        <HashLink smooth to="#about" className="btn btn-primary hero-btn">
          Explore more
        </HashLink>
      </div>
    </section>
  )
}

export default Hero