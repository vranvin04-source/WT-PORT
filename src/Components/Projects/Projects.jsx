import React from 'react'
import Contact from '/Images/contact.jpg'
import Blog from '/Images/blog.jpg'
import Books from '/Images/books.jpg'
import Hospital from '/Images/hospital.jpg'
import Task from '/Images/Task.jpg'
import Inven from '/Images/Inven.jpg'
import './Projects.css'

const Projects = () => {
  return (
    <section id='projects'>
      <h5>My Recent Works</h5>
      <h2>Projects</h2>

      <div className="container project_container">
        <article className='project_item'>
            <div className="project_item_image">
                <img src={Contact} alt="" />
            </div>
            <h3>Contact Management System</h3>
            <small className='text-light'>MERN stack</small>
            <div className="project_item_btn">
                <a href="" className='btn'>GitHub</a>
            </div>
        </article>

        <article className='project_item'>
            <div className="project_item_image">
                <img src={Blog} alt="" />
            </div>
            <h3>Blog Management System</h3>
            <small className='text-light'>MERN stack</small>
            <div className="project_item_btn">
                <a href="" className='btn'>GitHub</a>
            </div>
        </article>

        <article className='project_item'>
            <div className="project_item_image">
                <img src={Books} alt="" />
            </div>
            <h3>Books Management System</h3>
            <small className='text-light'>MERN stack</small>
            <div className="project_item_btn">
                <a href="" className='btn'>GitHub</a>
            </div>
        </article>

        <article className='project_item'>
            <div className="project_item_image">
                <img src={Hospital} alt="" />
            </div>
            <h3>Hospital Management System</h3>
            <small className='text-light'>MERN stack</small>
            <div className="project_item_btn">
                <a href="" className='btn'>GitHub</a>
            </div>
        </article>

        <article className='project_item'>
            <div className="project_item_image">
                <img src={Task} alt="" />
            </div>
            <h3>Task Management System</h3>
            <small className='text-light'>MERN stack</small>
            <div className="project_item_btn">
                <a href="" className='btn'>GitHub</a>
            </div>
        </article>

        <article className='project_item'>
            <div className="project_item_image">
                <img src={Inven} alt="" />
            </div>
            <h3>Inventory Management System</h3>
            <small className='text-light'>MERN stack</small>
            <div className="project_item_btn">
                <a href="" className='btn'>GitHub</a>
            </div>
        </article>

      </div>
    </section>
  )
}

export default Projects
