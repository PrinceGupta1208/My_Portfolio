import React, { useContext, useState } from 'react'
import { AiOutlineMail } from "react-icons/ai";
import { CiLocationOn } from "react-icons/ci";
import { IoIosArrowRoundForward } from "react-icons/io";
import { FaLinkedinIn } from "react-icons/fa6";
import { IoLogoGithub } from "react-icons/io";
import { IoLogoYoutube } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { BiLogoGmail } from "react-icons/bi";
import { FaLocationDot } from "react-icons/fa6";
import { FaLocationArrow } from "react-icons/fa6";
import { RiContactsFill } from "react-icons/ri";
import { ThemeContext } from '../context/ThemeContext';

const Contact = () => {

  const { theme } = useContext(ThemeContext)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  // YAHAN handleSubmit function add karna hai

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.text();

      if (response.ok) {
        alert(result);

        setFormData({
          name: "",
          email: "",
          subject: "",
          message: ""
        });
      } else {
        alert(result);
      }

    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className={`cards ${theme} w-full h-min bg-neutral-950 flex items-center justify-center `}>

      <div className='w-full h-194 flex items-center justify-center'>
        <div className='w-200 h-full flex items-start justify-center flex-col px-15 gap-7'>
          <h1 className='text-2xl text-violet-500'>___Get in Touch</h1>
          <h1 className='theme-text text-5xl font-semibold text-white'>Let's Work Together</h1>
          <h1 className='theme-text text-white font-semibold w-120'>Let's turn ideas into reality! I'm always excited to connect, explore new opportunities, and build creative digital experiences.</h1>

          <div className='flex items-start gap-3 justify-center flex-col'>
            <div className='flex items-center justify-center gap-2'>
              <BiLogoGmail className='px-2 rounded-xl w-10 h-10 bg-mist-900 text-orange-600' />
              <div className='flex items-start justify-center flex-col leading-5 text-white'>
                <h1 className='text-violet-500'>Email</h1>
                <h1 className='theme-text'>prince177614@gmail.com</h1>
              </div>
            </div>
            <div className='flex items-center justify-center gap-2'>
              <FaLocationDot className='px-2 py-2 rounded-xl w-10 h-10 bg-mist-900 text-cyan-800 ' />
              <div className='flex items-start justify-center flex-col leading-5 text-white'>
                <h1 className='text-violet-500'>Location</h1>
                <h1 className='theme-text'>Lameta Ghat, Tilwara road, Jabalpur</h1>
              </div>
            </div>
            <div className='flex items-center justify-center gap-2'>
              <RiContactsFill className='px-2 py-2 rounded-xl w-10 h-10 bg-mist-900 text-green-600' />
              <div className='flex items-start justify-center flex-col leading-5 text-white'>
                <h1 className='text-violet-500'>Contact</h1>
                <h1 className='theme-text'>9201224958</h1>
              </div>
            </div>
          </div>

          <div className='flex items-start justify-center gap-3 flex-col'>
            <h1 className='text-violet-500 text-xl font-semibold'>Follow me__</h1>
            <div className='flex items-center justify-center gap-1'>
              <Link to="https://www.linkedin.com/in/prince-gupta-329b46308/"><button className='bg-mist-900 text-2xl rounded-xl border-2 border-gray-700 px-4 py-2 text-blue-600 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] shadow-amber-400 duration-500'><FaLinkedinIn /></button></Link>
              <Link to="https://github.com/PrinceGupta1208"><button className='bg-mist-900 text-2xl rounded-xl px-4 py-2 border-2 border-gray-700 text-white  hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] shadow-amber-400 duration-500'><IoLogoGithub /></button></Link>
              <Link to="https://www.youtube.com/@ThePrincegupta-12"><button className='bg-mist-900 text-2xl rounded-xl border-2 border-gray-700 px-4 py-2 text-red-600  hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] shadow-amber-400 duration-500'><IoLogoYoutube /></button></Link>

            </div>
          </div>
        </div>

        <div className='w-200 h-full py-25 flex items-end px-10 justify-center'>
          <div className='cont w-full h-130 bg-gray-800 border-2 border-gray-500 rounded-xl px-5 flex items-start justify-center flex-col gap-2'>
            <form onSubmit={handleSubmit} className="w-full flex flex-col gap-2">
              <h1 className='text-3xl font-semibold text-violet-500'>Send a Message</h1>
              <div className='flex items-center justify-center gap-8'>
                <div className='w-81 h-20 flex items-start justify-center flex-col gap-1'>
                  <h1 className='theme-text font-semibold text-gray-400'>Your Name</h1>
                  <h1 className='cont-card w-81 h-10  bg-mist-900 rounded-xl  flex items-center justify-start focus:outline-none'><input
                    className='theme-text focus:outline-none px-2 w-full text-white'
                    type="text"
                    placeholder='Enter your name'
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  /></h1>
                </div>

                <div className='w-81 h-20 flex items-start justify-center flex-col gap-1'>
                  <h1 className='theme-text font-semibold text-gray-400'>Email Address</h1>
                  <h1 className='cont-card w-81 h-10  bg-mist-900 rounded-xl flex items-center justify-start focus:outline-none'><input
                    className='theme-text focus:outline-none px-2 w-full text-white'
                    type="email"
                    placeholder='Enter your Email'
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  /></h1>
                </div>
              </div>

              <div className='w-full h-20  flex items-start justify-center flex-col gap-1'>
                <h1 className='theme-text font-semibold text-gray-400'>Subject</h1>
                <h1 className='cont-card w-full h-10  bg-mist-900 rounded-xl  flex items-center justify-start focus:outline-none'><input
                  className='theme-text focus:outline-none px-2 w-full text-white'
                  type="text"
                  placeholder='Enter your subject'
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                /></h1>
              </div>

              <div className='w-full h-50  flex items-start justify-center flex-col gap-1'>
                <h1 className='theme-text font-semibold text-gray-400'>Your Message</h1>
                <h1 className='cont-card w-full h-50 bg-mist-900 rounded-xl  flex items-start py-2 justify-start focus:outline-none'><textarea
                  className='theme-text focus:outline-none px-2 w-full text-white resize-none whitespace-pre-wrap overflow-y-auto'
                  placeholder='Write your message...'
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                /></h1>
              </div>
              <div className='w-full h-20 flex items-center justify-center '>
                <button
                  type="submit"
                  className='w-full h-10 bg-mist-900 rounded-xl flex items-center justify-center gap-1 text-white cursor-pointer'
                >
                  Send me message
                  <FaLocationArrow className='text-cyan-700 font-bold' />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
