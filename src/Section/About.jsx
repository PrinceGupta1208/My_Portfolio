import React, { useContext, useRef, useState } from 'react';
import { BiCodeAlt } from "react-icons/bi";
import { BsBullseye } from "react-icons/bs";
import { ThemeContext } from '../context/ThemeContext';


const About = () => {
   const {theme} = useContext(ThemeContext)

  return (
    <div className={`cards about-section ${theme} w-full h-min bg-neutral-950 flex items-center justify-center flex-col`}>


      {/* second */}
      <div className='w-full h-210  flex items-center justify-center px-10'>
        <div className='w-120 h-full flex items-center justify-start py-18 flex-col gap-2'>
          <img className='circle w-80 h-80 object-cover rounded-full border-15 border-zinc-800 object-top' src="src/assets/about me.png" alt="" />
          <h1 className='font-semibold uppercase text-violet-600 text-3xl'>Frontend Developer</h1>
        </div>
        <div className='w-250 h-full flex items-start justify-end flex-col px-10  gap-2 py-28'>
          <h1 className='theme-text font-semibold text-4xl text-white'><span className='span-a font-semibold text-4xl text-red-700'>A</span>BOUT ME</h1>

          <h1 className='theme-text text-white text-[18px]  font-body'>
            <span className='font-body text-red-600 text-xl'>Hello! I am a passionate Frontend Developer</span> and a 3rd-year B.Tech Computer Science student at Gyan Ganga Institute of Technology and Sciences, Jabalpur, with a CGPA of <span className='text-indigo-400 font-bold text-xl '>8.33</span>.
            I have a strong interest in Frontend Development, UI/UX Design, and Web Animations. I work with HTML, CSS, JavaScript, React.js, Tailwind CSS, and GSAP to create modern, responsive, and interactive websites.
            I enjoy learning new technologies, exploring creative designs, and turning ideas into real-world projects. My goal is to become a skilled Frontend Developer, build amazing digital experiences, and continuously grow in the tech industry.
          </h1>

          <div className='w-full h-105  flex items-center justify-centerb flex-col gap-2'>
            <div className='theme-card-extra w-full h-45 bg-slate-950 border-2 border-gray-700 rounded-xl flex items-start justify-center flex-col gap-1 px-5'>
              <h1 className='font-bold text-violet-600 text-2xl uppercase'>Education</h1>
              <h1 className='theme-text font-semibold text-white '>College Name : Gyan Ganga Institute of Technology & Sciences, Jabalpur</h1>
              <h1 className='theme-text font-semibold text-white '>Course Name : B.Tech (Bachelor of Technology)</h1>
              <h1 className='theme-text font-semibold text-white '>Branch Name : CSE (Computer Science Engineering)</h1>
              <h1 className='theme-text font-semibold text-white '>Year/Semester: 3<sup>rd</sup> Year / 5<sup>th</sup> Sem </h1>
            </div>

            <div className='theme-card-extra w-full h-30 bg-slate-950 border-2 border-gray-700 px-5 rounded-xl flex items-start justify-center flex-col gap-1'>
              <h1 className='font-bold text-violet-600 text-2xl uppercase'>My Goal</h1>
              <h1 className='theme-text font-semibold text-white '>My goal is to become a skilled Frontend Developer, build creative and user-friendly websites, continuously improve my coding skills, and establish a successful career in web development.</h1>

            </div>

            <div className='theme-card-extra w-full h-30 bg-slate-950 border-2 border-gray-700 px-5 rounded-xl  flex items-start justify-center flex-col gap-1'>
              <h1 className='font-bold text-violet-600 text-2xl uppercase'>MY INTEREST</h1>
              <h1 className='theme-text font-semibold text-white '>I love creating modern, responsive, and visually appealing websites. I enjoy exploring new frontend technologies, designing clean user interfaces, and bringing creative ideas to life through code.</h1>

            </div>



          </div>
        </div>
      </div>


    </div>
  )
}

export default About
