import React from 'react'
import './About.css'
import about_img from '../../assets/aboutimg1.jpg'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-left">
        <img
          src={about_img}
          alt="Bardiya Medical Store"
          className="about-img"
        />
      </div>

      <div className="about-right">
        <h3>A One-Stop Centre in your neighbourhood for all your healthcare needs</h3>
        <h2>WELCOME TO OUR BARDIYA MEDICAL STORE</h2>
        <p>
          Our Family Clinic provides affordable and quality healthcare to rural
          and urban areas in India. The organization implements an innovative
          family and patient-centered healthcare model delivered through a chain
          of family clinics. We strive to make Our Family Clinic a place where
          patients can always feel confident that they are receiving the best
          care in a friendly atmosphere.
        </p>
        <p>
          By understanding what is most important to you and your family, we’re
          able to deliver better quality healthcare that is also convenient. We
          offer primary care for individuals and families across all ages—from
          infancy and adolescence to adulthood and senior years—reviving the
          trusted concept of a ‘Family Doctor’ for advice, treatment, or minor
          procedures.
        </p>
      </div>
    </section>
  )
}

export default About