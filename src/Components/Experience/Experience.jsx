import React from 'react'
import { BsFillPatchCheckFill } from 'react-icons/bs'
import './Experience.css'

const Experience = () => {
  return (
    <section id='experience'>
      <h5>The Skills Or the Quality I Have</h5>
      <h2>My Experience</h2>

      <div className='container experience_container'>
        <div className="experience_frontend">
          <h3>FrontEnd Development</h3>
          <div className="experience_content">
            <article className='experience_detail'> 
              <BsFillPatchCheckFill className='experience_icon' />
              <div>
                <h4> HTML</h4>
                <small className='text-light'>  Experienced </small>
             </div>
            </article>
            <article className='experience_detail'> 
              <BsFillPatchCheckFill className='experience_icon' />
              <div>
                <h4> CSS</h4>
                <small className='text-light'>  Experienced </small>
             </div>
            </article>
            <article className='experience_detail'> 
              <BsFillPatchCheckFill className='experience_icon' />
              <div>
                <h4> JavaScript</h4>
                <small className='text-light'>  Experienced </small>
             </div>
            </article>
            <article className='experience_detail'> 
              <BsFillPatchCheckFill className='experience_icon' />
              <div>
                <h4> Boostrap</h4>
                <small className='text-light'>  Intermediat </small>
             </div>
            </article>
            <article className='experience_detail'> 
              <BsFillPatchCheckFill className='experience_icon' />
              <div>
                <h4> React.Js</h4>
                <small className='text-light'>  Experienced </small>
             </div>
            </article>
          </div>
        </div>

        <div className="experience_frontend">
          <h3>Back-End Development</h3>
          <div className="experience_content">
            <article className='experience_detail'> 
              <BsFillPatchCheckFill className='experience_icon' />
              <div>
                <h4> Node.JS</h4>
                <small className='text-light'>  Experienced </small>
             </div>
            </article>
            <article className='experience_detail'> 
              <BsFillPatchCheckFill className='experience_icon' />
              <div>
                <h4> MySQL</h4>
                <small className='text-light'>  Experienced </small>
             </div>
            </article>
            <article className='experience_detail'> 
              <BsFillPatchCheckFill className='experience_icon' />
              <div>
                <h4> Express.JS</h4>
                <small className='text-light'>  Experienced </small>
             </div>
            </article>
            <article className='experience_detail'> 
              <BsFillPatchCheckFill className='experience_icon' />
              <div>
                <h4> ArangoDB</h4>
                <small className='text-light'>  Intermediat </small>
             </div>
            </article>
          </div>
          </div>
          <div className="experience_frontend">
            <h3>Full-Stack Development</h3>
              <div className="experience_content">
                <article className='experience_detail'>
                  <BsFillPatchCheckFill className='experience_icon' />
                  <div>
                    <h4>MERN Stack</h4>
                    <small className='text-light'>Experienced</small>
                  </div>
                </article>
                <article className='experience_detail'>
                  <BsFillPatchCheckFill className='experience_icon' />
                  <div>
                    <h4>REST APIs</h4>
                    <small className='text-light'>Experienced</small>
                  </div>
                </article>
                <article className='experience_detail'>
                  <BsFillPatchCheckFill className='experience_icon' />
                  <div>
                    <h4>Authentication (JWT, OAuth)</h4>
                    <small className='text-light'>Intermediate</small>
                  </div>
                </article>
                <article className='experience_detail'>
                  <BsFillPatchCheckFill className='experience_icon' />
                  <div>
                    <h4>Deployment (Netlify, Vercel, Heroku)</h4>
                    <small className='text-light'>Intermediate</small>
                  </div>
              </article>
            </div>
          </div>

          <div className="experience_frontend">
  <h3>DevOps & Deployment</h3>
  <div className="experience_content">
    <article className='experience_detail'>
      <BsFillPatchCheckFill className='experience_icon' />
      <div>
        <h4>Docker</h4>
        <small className='text-light'>Intermediate</small>
      </div>
    </article>
    <article className='experience_detail'>
      <BsFillPatchCheckFill className='experience_icon' />
      <div>
        <h4>Netlify / Vercel</h4>
        <small className='text-light'>Experienced</small>
      </div>
    </article>
  </div>
</div>

      </div>
    </section>
  )
}

export default Experience
