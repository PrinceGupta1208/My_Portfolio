import React, { useContext } from 'react'
import { FaLinkedinIn } from "react-icons/fa6";
import { IoLogoGithub } from "react-icons/io";
import { IoLogoYoutube } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';

const Footers = () => {
   const {theme} = useContext(ThemeContext)
  return (
    <div className={`port ${theme} w-full h-90 bg-mist-950 flex items-center justify-center flex-col border-t-2 border-gray-800 `}>
      <div  className='w-full h-full px-10'>
        <div className='w-full h-75  flex items-center justify-center flex-col gap-3 border-b-2 border-gray-800'>

          <h1 className='theme-text text-9xl font-bold text-white tracking-tight'>MY PORTFOLIO</h1>
          <div className='flex items-center justify-center gap-4'>
            <Link to="/" className='font-semibold uppercase text-violet-500 '>Home</Link>
            <Link to="/about" className='font-semibold uppercase text-violet-500'>About</Link>
            <Link to="/skill" className='font-semibold uppercase text-violet-500'>Skill</Link>
            <Link to="/project" className='font-semibold uppercase text-violet-500'>Project</Link>
            <Link to="/experience" className='font-semibold uppercase text-violet-500'>Experience</Link>
            <Link to="/contact" className='font-semibold uppercase text-violet-500'>Contact</Link>
          </div>
          <div className='foot foot-screen flex items-center justify-center w-86 h-14 rounded-full gap-2'>
            
            <Link to="https://www.linkedin.com/in/prince-gupta-329b46308/"><button className='foot-btn blu bg-neutral-900 text-2xl border-2 border-gray-800 rounded-full px-10 py-2 text-blue-600 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] shadow-amber-400 duration-500'><FaLinkedinIn /></button></Link>
            <Link to="https://github.com/PrinceGupta1208"><button className='foot-btn bg-neutral-900 border-2 border-gray-800 text-2xl rounded-full px-10 py-2 text-white  hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] shadow-amber-400 duration-500'><IoLogoGithub /></button></Link>
            <Link to="https://www.youtube.com/@ThePrincegupta-12"><button className='foot-btn redd bg-neutral-900 text-2xl border-2 border-gray-800 rounded-full px-10 py-2 text-red-600  hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] shadow-amber-400 duration-500'><IoLogoYoutube /></button></Link>
          </div>
        </div>
        <div className='w-full h-15  flex items-center justify-between '>
          <div className='theme-text flex items-center justify-center gap-2 text-gray-400'>

            <h1>© 2026 Prince Gupta</h1>
            <h1>|</h1>
            <h1>All Rights Reserved</h1>
          </div>

          <div>
            <h1 className='theme-text text-gray-400'>Designed & Developed with ❤️</h1>
          </div>

          <div>
            <h1 className='theme-text text-gray-400'>Contact me: 9201224958</h1>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footers
