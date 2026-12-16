import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <p>&copy; 2026 Medical. All rights reserved.</p>
      <ul>
        <li>
          <a href="#terms">Terms of Services</a>
        </li>
        <li>
          <a href="#privacy">Privacy Policy</a>
        </li>
      </ul>
    </footer>
  )
}

export default Footer