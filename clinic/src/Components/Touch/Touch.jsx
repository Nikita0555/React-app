import React from 'react'
import './Touch.css'
import msg_icon from '../../assets/msg-icon.png'
import touch from '../../assets/touch.avif'
import { Link } from 'react-router-dom'

function Touch() {
  return (
    <section className="touch">
      <div className="touch-col1">
        <h3>
          Send us a message <img src={msg_icon} alt="Message icon" />
        </h3>
        <p>
          Feel free to reach out through our contact form or find our contact
          information below. Your feedback, questions, and suggestions are
          important to us as we strive to provide exceptional services to our
          community.
        </p>
        <ul>
          <li>
            &#9993;{' '}
            <a href="mailto:bardiyamedical@gmail.com">
              bardiyamedical@gmail.com
            </a>
          </li>
          <li>
            &#9742; <a href="tel:+1123456789">+1 123-456-789</a>
          </li>
          <li>
            &#9881; Patna Bujurg near Bus stand, Rehli, Sagar, Madhya Pradesh
          </li>
        </ul>
      </div>

      <div className="touch-col2">
        <img src={touch} alt="Get in touch with Bardiya Medical Store" className="touch-img" />
        <Link to="/contact" className="touch-btn-link">
          <button type="button" className="touch-btn">
            Get in Touch
          </button>
        </Link>
      </div>
    </section>
  )
}

export default Touch