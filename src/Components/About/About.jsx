import React from 'react'
import { GiGraduateCap } from 'react-icons/gi'
import { BsTelephoneForward } from 'react-icons/bs'
import { TfiWorld } from 'react-icons/tfi'
import myImage from '/Images/me2.jpg'
import './About.css'

const About = () => {
  return (
    <section id='about'>
      <h5>Get To Know</h5>
      <h2>About Me</h2>
      <div className='container about_container'>
        <div className="about_me">
          <div className="about_me_image">
            <img src={myImage} alt="Sophiya" />
          </div>
        </div>

        <div className="about_content">
          <div className="about_cards">
            <article className="about_card">
              <GiGraduateCap className='about_icon' />
              <h5>Degree</h5>
              <small>
                B.Sc Computer Science <br />
                <i>MG University</i>
              </small>
            </article>

            <article className="about_card">
              <TfiWorld className='about_icon' />
              <h5>Location</h5>
              <small>
                Address:Sophiya Home, Alberta, Canada
              </small>
            </article>

            <article className="about_card">
              <BsTelephoneForward className='about_icon' />
              <h5>Contact</h5>
              <small>
                <ul>
                  <li>Phone:9234156421</li>
                  <li>Email:sophiya@gmail.com</li>
                </ul>
              </small>
            </article>
          </div>

          <p>
            I'm Sophiya P, a Full-stack Software Developer with a strong passion for building clean,
            scalable, and efficient web applications. I specialize in technologies like React, Node.js,
            MongoDB, and RESTful APIs. With a solid understanding of both front-end and back-end
            development, I aim to bridge the gap between design and functionality.
          </p>
        </div>

      </div>
    </section>
  )
}

export default About
