import React from 'react'
import './Hero.css'
import hand_icon from '../Assets/hand_icon.png'
import arrow_icon from '../Assets/arrow.jpg'
import hero_image from '../Assets/hero_image.jpg'


const Hero = () => {
  return (
    <div className='hero'>
       <div className="hero-left">
              <h2>NEEM ARRIVAL ONLY</h2>
            <div id='handdiv'>
              <div className="hero-hand-icon">
                <p>new</p>
                <img src={hand_icon} alt="" id='img1' />
              </div>
              <p>collections</p>
              <p> for everyons</p>
            </div>
            <div className="hero-latest-btn">
              <div>Latest Collection</div>
              <img src={arrow_icon} alt="" id='img2' />
            </div>
            </div>
            <div className="hero-right">
              <img src={hero_image} alt="" id='img3' />
            </div>
    </div>
  )
}

export default Hero
