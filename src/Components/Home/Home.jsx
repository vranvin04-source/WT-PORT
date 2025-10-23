import React from 'react'
import { BsLinkedin } from 'react-icons/bs'
import { BsGithub } from 'react-icons/bs'
import { BsMedium } from 'react-icons/bs'
import ME from '/Images/me.jpg'
import './Home.css'

const Home = () => {
  return (
    <header id='home'>
        <div className="container home_container">
            <h5>Hello, I'm</h5>
            <h1>Sophiya P</h1>
            <h5 className='text-light'>Passionate Full-stack Software Developer</h5>
           
            <div className="home_social">
                <a href="">
                    <BsLinkedin/>
                </a>
                <a href="">
                    <BsGithub/>
                </a>
                <a href="">
                    <BsMedium/>
                </a>
            </div>

            <div className="side">
            <h2>Sophiya P</h2>
            <p>
                Full-stack Software Developer specializing in building modern web applications 
                using React, Node.js, and scalable technologies.
            </p>
            </div>


            <div className="me">
                <img src={ME} alt="Sophiya" />
            </div>
            
             <div className='cta'>
                <a href="" download className='btn'>
                    Dowload Curriculum Vitae or CV
                </a>
                 <a href="#contact" className='btn btn-primary'>
                    Contact Me
                </a>
            </div>

             {/* New side text */}
            <div className="side_text">
            <h2>Crafting beautiful & functional apps</h2>
                <p>
                    With a passion for clean code and design, I build scalable web applications
                    that users love to interact with.
                </p>
            </div>

            <a href="#contact" className='scroll_down'>
                Scroll Page Down
            </a>
        </div>
    </header>
  )
}

export default Home