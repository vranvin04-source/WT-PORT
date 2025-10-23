import React, { useState } from 'react';
import { MdOutlineEmail } from 'react-icons/md';
import { BsGithub } from 'react-icons/bs';
import './Contact.css';

const Contact = () => {
  const [messageSent, setMessageSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulate form submission success
    setMessageSent(true);

    // Reset the form
    e.target.reset();

    // Hide success message after 5 seconds
    setTimeout(() => {
      setMessageSent(false);
    }, 5000);
  };

  return (
    <section id='contact'>
      <h5>Get in Touch</h5>
      <h2>Contact Me</h2>

      <div className="container contact_container">
        <form onSubmit={handleSubmit}>
          <input type="text" name='name' placeholder='Your Name' required />
          <input type="email" name='email' placeholder='Your Email' required />
          <textarea name="message" rows="7" placeholder='Your Message' required></textarea>
          <button type='submit' className='btn btn-primary'>Send Message</button>

          {/* ✅ Show success message */}
          {messageSent && <p className="success_message">Message sent successfully!</p>}
        </form>

        <div className="contact_options">
          <article className='contact_option'>
            <MdOutlineEmail className='contact_option_icon' />
            <h4>Email</h4>
            <h5>youremail@gmail.com</h5>
            <a href="mailto:youremail@gmail.com">Send Message</a>
          </article>

          <article className='contact_option'>
            <BsGithub className='contact_option_icon' />
            <h4>GitHub</h4>
            <h5>github.com/yousafkhan1</h5>
            <a
              href="github.com/yousafkhan1"
            >
              Open
            </a>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Contact;
