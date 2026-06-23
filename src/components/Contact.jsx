import {
  FaGithub,
  FaLinkedin,
  FaTwitter
} from "react-icons/fa";
import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';


export default function Contact() {

const form = useRef();
const services=import.meta.env.VITE_Email_Service_Id;
const templates=import.meta.env.VITE_Email_Template_Id;
const publics=import.meta.env.VITE_Email_Public_key;
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        services,     // Replace with your Service ID
        templates,    // Replace with your Template ID
        form.current, 
        { publicKey: publics } // Replace with your Public Key
      ).then(
        () => {
          alert('Email sent successfully!');
          form.current.reset();
        },
        (error) => {
          console.error('Failed to send email:', error.text);
        }
      );
  };


  return (
    <section id="contact" className="py-24">

      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-primary mb-10">
          Contact Me
        </h2>

        <form ref={form} onSubmit={sendEmail} className="space-y-5">

          <input
            type="text"
            placeholder="Name"
            className="w-full p-4 bg-slate-900 rounded"
            name="from_name" 
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 bg-slate-900 rounded"
            name="from_email" 
            required
          />

          <textarea
            rows="5"
            placeholder="Message"
            className="w-full p-4 bg-slate-900 rounded"
            name="message" 
            required
          />

          <button type="submit" className="bg-white text-black font-medium cursor-pointer px-6 py-3 max-sm:px-2 rounded-xl">
            Send Message
          </button>
        </form>

        <div className="flex gap-6 mt-8 text-2xl">
          <FaGithub />
          <FaLinkedin />
          <FaTwitter />
        </div>

      </div>
    </section>
  );
}


