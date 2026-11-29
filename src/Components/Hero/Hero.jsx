import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero'>
      <div className='hero-text'>
        <h1>We Ensure better education for a better world</h1>
        <p>our cutting-edge curriculum is designed to empower studemts
          with the knowledge, skills, and experiances needed to excel in
          the dynamic feild of education
        </p>
        <button className='btn'>Exlpore more <img src={dark_arrow} alt="" /></button>
      </div>
    </div>
  )
}

export default Hero