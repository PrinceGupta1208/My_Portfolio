import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { IoLogoHtml5 } from "react-icons/io5";
import { FaCss3Alt } from "react-icons/fa";
import { FaJsSquare } from "react-icons/fa";
import { FaReact } from "react-icons/fa6";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiGsap } from "react-icons/si";
import { FaGitAlt } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { FaTools } from "react-icons/fa";
import { SiStyleshare } from "react-icons/si";
import { MdAnimation } from "react-icons/md";
import { TbMicrofrontends } from "react-icons/tb";
import { BsStars } from "react-icons/bs";
import { GoTools } from "react-icons/go";
import { BsClaude } from "react-icons/bs";
import { RiGeminiFill } from "react-icons/ri";
import { BsOpenai } from "react-icons/bs";
import { SiCoursera } from "react-icons/si";
import { SiVinted } from "react-icons/si";
import { SiAntdesign } from "react-icons/si";
import { IoArrowUpOutline } from "react-icons/io5";
import { ThemeContext } from '../context/ThemeContext';


const Allskills = () => {
   const {theme} = useContext(ThemeContext)
     const [showArrow, setShowArrow] = useState(false);
         
      
       useEffect(() => {
          const handleScroll = () => {
              setShowArrow(window.scrollY > 300);
          };
      
          window.addEventListener("scroll", handleScroll);
      
          return () => {
              window.removeEventListener("scroll", handleScroll);
          };
      }, []);
      
        const goToTop = () => {
          window.scrollTo({
            top: 0,
            behavior: "smooth"
          });
        };
  return (
    <div className={`cards allskills-section ${theme} w-full h-min bg-neutral-950 flex items-center justify-center flex-col py-10`} >

      <div className='w-350 h-80 flex items-start justify-center flex-col gap-10 border-b-2 border-b-gray-800'>
        <h1 className='theme-text text-5xl text-white font-semibold flex items-center justify-center gap-3'><TbMicrofrontends className='text-5xl text-red-600 object-cover' />Frontend</h1>
        <div className='flex items-center justify-start gap-5'>
          <div className='skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl  hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><IoLogoHtml5 className='text-5xl text-red-600 object-cover' />HTML</div>
          <div className='skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><FaCss3Alt className='text-5xl text-blue-600' />CSS</div>
          <div className='skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><FaJsSquare className='text-5xl text-yellow-600' />Java Script</div>
          <div className='skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><FaReact className='text-5xl text-cyan-800' />React</div>
        </div>
      </div>


      <div className='w-350 h-80 flex items-start justify-center flex-col gap-10 border-b-2 border-b-gray-800'>
        <h1 className='theme-text text-5xl text-white font-semibold flex items-center justify-center gap-3'><MdAnimation className='text-5xl text-blue-600 object-cover' />Animation</h1>
        <div className='flex items-center justify-start gap-5'>
          <div className='skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><SiGsap className='text-5xl text-violet-600' />GSAP</div>
        </div>
      </div>


      <div className='w-350 h-80 flex items-start justify-center flex-col gap-10 border-b-2 border-b-gray-800'>
        <h1 className='theme-text text-5xl text-white font-semibold flex items-center justify-center gap-5'><FaTools className='text-5xl text-gray-600 object-cover' />Tools</h1>
        <div className='flex items-center justify-start gap-5'>
          <div className='skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><FaGitAlt className='text-5xl text-orange-600' />Git</div>
          <div className='skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><FaGithub className='text-5xl text-white' />GitHub</div>
          <div className='skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><VscVscode className='text-5xl text-blue-600' />Vs Code</div>
        </div>
      </div>


      <div className='w-350 h-80 flex items-start justify-center flex-col  gap-10 border-b-2 border-b-gray-800'>
        <h1 className='theme-text text-5xl text-white font-semibold flex items-center justify-center gap-4'><SiStyleshare className='text-5xl text-indigo-600 object-cover' />Styling</h1>
        <div className='flex items-center justify-start gap-5'>
          <div className='skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><RiTailwindCssFill className='text-5xl text-cyan-600' />Tailwind CSS</div>
          <div className='skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><SiAntdesign className='text-5xl text-blue-900' />Responsive Desing</div>
        </div>
      </div>

      <div className='w-350 h-80 flex items-start justify-center flex-col gap-10 border-b-2 border-b-gray-800'>
        <h1 className='theme-text text-5xl text-white font-semibold flex items-center justify-center gap-4'><BsStars className='text-5xl text-gray-600 object-cover' />AI Tools</h1>
        <div className='flex items-center justify-start gap-5'>
          <div className='skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><SiVinted className='text-5xl text-blue-600 rotate-180' />Antigravity</div>
          <div className='skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><BsClaude className='text-5xl text-orange-500' />Claude</div>
          <div className='skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><RiGeminiFill className='text-5xl text-blue-600' />Gemini</div>
          <div className='skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><BsOpenai className='text-5xl text-white' />ChatGPT</div>
        </div>
      </div>

      <div className='w-350 h-80 flex items-start justify-center flex-col gap-10 border-b-2 border-b-gray-800'>
        <h1 className='theme-text text-5xl text-white font-semibold flex items-center justify-center gap-4'><GoTools className='text-5xl text-gray-600 object-cover' />Creative Tools</h1>
        <div className='flex items-center justify-start gap-5'>
          <div className=' skil bg-zinc-900 w-50 h-30 flex items-center justify-center flex-col text-white rounded-2xl hover:scale-110 duration-500 transition-all hover:border-purple-900 hover:shadow-[0_0_20px_rgba(200,85,247,0.3)]' to='/'><SiCoursera className='text-5xl text-blue-400' />Canva</div>
         
        </div>
      </div>

      {showArrow && (
              <Link onClick={goToTop} className='z-10 px-3 text-white font-bold py-3 rounded-full text-xl bg-violet-600 right-4 top-170 fixed duration-700 transition-all' to="/allskills"><IoArrowUpOutline /></Link>
             )}

    </div>
  )
}

export default Allskills
