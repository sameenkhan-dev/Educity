import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

const About = ({setPlayState}) => {
    return (
        <div className='about'>
            <div className='about-left'>
                <img src={about_img} alt="" className='about-img' />
                <img src={play_icon} alt="" className='play-icon' onClick={() => setPlayState(true)} />
            </div>
            <div className='about-right'>
                <h3>ABOUT UNIVERSITY</h3>
                <h2>Nurturing Tomorrow's Leaders Today</h2>
                <p>
                    embark on a transformative educational journey with our
                    university comprehensive education programs. our cutting-edge
                    curriculum is designed to mpover students with the knowlege
                    skills,and experiances needed to excel in the dynamic feild of
                    education.</p>
                <p>with a focus on innovation, hands-on learning, and personalized
                    mentorship, our program prepare aspiring educators to make a
                    meaningful impact in classroom, school, and communities
                </p>
                <p>
                    weather you aspire to become a teacher, administrator,
                    counsler, or educational leader, our diverse range of programs
                    offers the perfect pathway to achive your goals and unlock your 
                    full potential in shaping the futureof education
                </p>
            </div>
        </div>
    )
}

export default About