
import React, { useContext, useEffect, useRef } from 'react'
import { IoIosArrowRoundForward } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { FaTools } from "react-icons/fa";
import { SiStyleshare } from "react-icons/si";
import { MdAnimation } from "react-icons/md";
import { TbMicrofrontends } from "react-icons/tb";
import { BsStars } from "react-icons/bs";
import { GoTools } from "react-icons/go";
import { ThemeContext } from '../context/ThemeContext';

const Skill = () => {

  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const skillRef = useRef(null);

  // Scroll Reveal Animation
  useEffect(() => {

    const elements = skillRef.current.querySelectorAll('.skill-reveal');

    const observer = new IntersectionObserver((entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {
          entry.target.classList.add('skill-visible');
          observer.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.15
    });

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };

  }, []);

  return (
    <div
      ref={skillRef}
      className={`cards ${theme} w-full h-full bg-neutral-950`}
    >

      <div className='w-full h-full flex items-center justify-end flex-col gap-20 px-10 py-30 '>
       <div className='upper-card flex items-center gap-4 justify-center flex-col px-1  w-full h-45'>
        <div className='flex items-center justify-center gap-2 text-white skill-reveal '>
         
          <h1 className='theme-text font-semibold text-7xl text-white'>
            <span className='span-skill font-semibold text-7xl text-red-700'>MY</span> Skill's
          </h1>

        </div>

        <h1 className='theme-text font-bold text-3xl text-white skill-reveal'>
          Technologies I Use
        </h1>

        <p className='theme-secondary font-bold text-white leading-6 skill-reveal'>
          Modern tools to build amazing products.
        </p>

        <div
          className='bor-btn theme-card-extra bg-zinc-900 px-10 py-3 border-2 border-gray-500 rounded-2xl flex items-center justify-center gap-2 cursor-pointer font-semibold text-white group skill-reveal'
          onClick={() => navigate('/allskills')}
        >

          <h1 className='flex items-center justify-center gap-2'>

            <div>
              <h1>Explore More</h1>
            </div>

            <div className='flex items-center justify-center gap-4 relative h-5 w-5 overflow-hidden group'>

              <IoIosArrowRoundForward className='arrow text-2xl font-bold text-white absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-full' />

              <IoIosArrowRoundForward className='arrow text-2xl font-bold text-white absolute inset-0 flex -translate-x-full items-center justify-center transition-transform duration-500 group-hover:translate-x-0' />

            </div>

          </h1>

        </div>
       </div>

        <div className='theme-card-extra w-365 h-80 flex items-center justify-center flex-col gap-3 bg-gray-900 rounded-2xl border-2 border-gray-600'>

          <div className='w-345 h-80 flex items-center justify-center gap-4'>

            <div className='skill-reveal theme-card-extra w-65 h-60 bg-black flex items-center justify-center px-5 gap-5 flex-col text-white rounded-2xl border-2 border-gray-600 hover:-translate-y-2 hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] duration-500'>
              <TbMicrofrontends className='skill-floating-icon text-5xl text-red-600 object-cover' />
              Frontend
            </div>

            <div className='skill-reveal theme-card-extra w-65 h-60 bg-black flex items-center justify-center px-5 gap-5 flex-col text-white rounded-2xl border-2 border-gray-600 hover:-translate-y-2 hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] duration-300'>
              <MdAnimation className='skill-floating-icon text-5xl text-blue-600 object-cover' />
              Animation
            </div>

            <div className='skill-reveal theme-card-extra w-65 h-60 bg-black flex items-center justify-center px-5 gap-5 flex-col text-white rounded-2xl border-2 border-gray-600 hover:-translate-y-2 hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] duration-500'>
              <FaTools className='skill-floating-icon text-5xl text-gray-600 object-cover' />
              Tools
            </div>

            <div className='skill-reveal theme-card-extra w-65 h-60 bg-black flex items-center justify-center px-5 gap-5 flex-col text-white rounded-2xl border-2 border-gray-600 hover:-translate-y-2 hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] duration-500'>
              <SiStyleshare className='skill-floating-icon text-5xl text-indigo-300 object-cover' />
              UI/UX & Styling
            </div>

            <div className='skill-reveal theme-card-extra w-65 h-60 bg-black flex items-center justify-center px-5 gap-5 flex-col text-white rounded-2xl border-2 border-gray-600 hover:-translate-y-2 hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] duration-500'>
              <BsStars className='skill-floating-icon text-5xl text-violet-500 object-cover' />
              AI Tools
            </div>

            <div className='skill-reveal theme-card-extra w-65 h-60 bg-black flex items-center justify-center px-5 gap-5 flex-col text-white rounded-2xl border-2 border-gray-600 hover:-translate-y-2 hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] duration-500'>
              <GoTools className='skill-floating-icon text-5xl text-cyan-600 object-cover' />
              Creative Tools
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Skill
