import React, { useContext, useEffect, useState } from 'react'
import { IoIosArrowRoundForward } from "react-icons/io";
import { GoArrowUpRight } from "react-icons/go";
import { Link, useNavigate } from 'react-router-dom';
import Allprojects from './Allprojects';
import { IoArrowUpOutline } from "react-icons/io5";
import { ThemeContext } from '../context/ThemeContext';

const Projects = () => {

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


  const projectCode = [
    {
      image: "src/assets/Clean Personal Data HTML Form.png",
      head: "Creating Form",
      paragraph: "A simple and user-friendly Personal Data Form built using HTML.",
      buttons: [
        { name: "HTML" },
      ]
    }, {
      image: "src/assets/image.png",
      head: "Creative Agency Website",
      paragraph: "Modern, clean and responsive agency website showcasing services and recent work.",
      buttons: [
        { name: "HTML" },
        { name: "CSS" }
      ]
    }, {
      image: "src/assets/the obisidian.png",
      head: "The Obsidian Assembly",
      paragraph: "An elegant and immersive website featuring modern design, creative, and stunning visual elements.",
      buttons: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "JS" },
      ]
    }, {
      image: "src/assets/tailwind.png",
      head: "UI Desing",
      paragraph: "A simple and responsive web development website showcasing modern technology cards.",
      buttons: [
        { name: "HTML" },
        { name: "GitHub" },
        { name: "Code" }]
    }, {
      image: "src/assets/Ouiz.png",
      head: "Quiz Test Website",
      paragraph: "Features include a countdown timer, score tracking, progress bar, and next/previous question navigation.",
      buttons: [
        { name: "HTML" },
        { name: "GitHub" },
        { name: "Code" }]
    }, {
      image: "src/assets/stodio.png",
      head: "Stodio website",
      paragraph: "Designed to showcase brand identity, creative services, and professional digital experiences.",
      buttons: [
        { name: "HTML" },
        { name: "GitHub" },
        { name: "Code" }]
    },

  ]

  const navigate = useNavigate();
    const {theme} = useContext(ThemeContext)
  


  return (
    <div className={`cards project-section ${theme} w-full h-fit bg-neutral-950 px-10 flex items-center justify-center py-12 flex-col gap-5 `} >
      <div className='flex items-center  justify-start w-full h-40 '>
        <div className=' w-193 h-full flex items-start justify-center flex-col gap-3 px-10'>
          <div className='flex items-center justify-center gap-2'>
            <h1 className='theme-text font-semibold text-4xl text-white'><span className='span-my font-semibold text-4xl text-red-700 '>MY</span> All Projects</h1>
          </div>
          <h1 className='font-bold text-2xl uppercase text-gray-400'>Some of My Works</h1>
          <p className=' text-bit text-white leading-6 uppercase'>A collection of my creative and real-world projects.</p>
          {/* <div className='theme-extra-btn bg-white px-5 py-2 rounded-xl flex items-center justify-center cursor-pointer gap-2 font-semibold text-black group border-2 border-gray-500  hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] shadow-blue-300 duration-500' onClick={() => navigate('/allprojects')}>
            <h1 className='flex items-center justify-center gap-2 '>
              <div><h1>View All Projects</h1></div>
              <div className='flex items-center justify-center gap-4 relative h-5 w-5 overflow-hidden'>
                <IoIosArrowRoundForward className='text-2xl font-bold text-black absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-full' />
                <IoIosArrowRoundForward className='text-2xl font-bold text-black absolute inset-0 flex -translate-x-full items-center justify-center  transition-transform duration-500 group-hover:translate-x-0' />

              </div>
            </h1>
          </div> */}
        </div>

      </div>
      {showArrow && (
        <Link onClick={goToTop} className='z-10 px-3 text-white font-bold py-3 rounded-full text-xl bg-violet-600 right-4 top-170 fixed duration-700 transition-all' to="/project"><IoArrowUpOutline /></Link>
      )}
      <div className='w-full h-min flex items-center justify-start gap-10 px-10 flex-wrap '>


        <div className='theme-card-extras w-105 h-125 bg-mist-900 rounded-xl px-5 py-5 border-2 border-zinc-700 group '>
          <div className='w-full h-50 object-cover'>
            <img className='w-full h-50 object-cover border-2 border-gray-200  object-top rounded-xl group-hover:scale-105 transition-all duration-700' src="src/assets/Clean Personal Data HTML Form.png" alt="Dexino" />
          </div>
          <div className='w-full h-60 flex items-start justify-start flex-col gap-5 py-5'>
            <h1 className='theme-text text-white text-3xl font-semibold'>Creating Form</h1>
            <p className='theme-secondary text-white '>A simple and user-friendly Personal Data Form built using HTML.</p>
            <div className='flex items-center justify-center gap-3'>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>HTML</button>

            </div>

            <div className='flex items-center justify-center gap-3'>
              <Link className='text-red-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://github.com/PrinceGupta1208/Table-Tag..git">GitHub<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>
              <Link className='text-violet-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://princegupta1208.github.io/Table-Tag./">Live<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>

            </div>

          </div>
        </div>


        <div className='theme-card-extras w-105 h-125 bg-mist-900 rounded-xl px-5 py-5 border-2 border-zinc-700 group '>
          <div className='w-full h-50 object-cover'>
            <img className='w-full h-50 object-cover border-2 border-gray-200 object-top rounded-xl group-hover:scale-105 transition-all duration-700' src="src/assets/image.png" alt="Dexino" />
          </div>
          <div className='w-full h-60 flex items-start justify-start flex-col gap-5 py-5'>
            <h1 className='theme-text text-white text-3xl font-semibold'>Creative Agency Website</h1>
            <p className='theme-secondary text-white'>Modern, clean and responsive agency website showcasing services and recent work.</p>
            <div className='flex items-center justify-center gap-3'>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>HTML</button>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>CSS</button>


            </div>

            <div className='flex items-center justify-center gap-3'>
              <Link className='text-red-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://github.com/PrinceGupta1208/Swiper.git">GitHub<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>
              <Link className='text-violet-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://princegupta1208.github.io/Swiper/">Live<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>

            </div>

          </div>
        </div>

        <div className='theme-card-extras w-105 h-125 bg-mist-900 rounded-xl px-5 py-5 border-2 border-zinc-700 group '>
          <div className='w-full h-50 object-cover'>
            <img className='w-full h-50 object-cover object-top rounded-xl group-hover:scale-105 transition-all duration-700' src="src/assets/the obisidian.png" alt="Dexino" />
          </div>
          <div className='w-full h-60 flex items-start justify-start flex-col gap-5 py-5'>
            <h1 className='theme-text text-white text-3xl font-semibold'>The Obsidian Assembly</h1>
            <p className='theme-secondary text-white'>An elegant and immersive website featuring modern design, creative, and stunning visual elements.</p>
            <div className='flex items-center justify-center gap-3'>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>HTML</button>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>CSS</button>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>JS</button>

            </div>

            <div className='flex items-center justify-center gap-3'>
              <Link className='text-red-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://github.com/PrinceGupta1208/Swiper.git">GitHub<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>
              <Link className='text-violet-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://princegupta1208.github.io/Swiper/">Live<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>

            </div>

          </div>
        </div>

        <div className='theme-card-extras w-105 h-125 bg-mist-900 rounded-xl px-5 py-5 border-2 border-zinc-700 group '>
          <div className='w-full h-50 object-cover'>
            <img className='w-full h-50 object-cover object-top rounded-xl group-hover:scale-105 transition-all duration-700' src="src/assets/tailwind.png" alt="Dexino" />
          </div>
          <div className='w-full h-60 flex items-start justify-start flex-col gap-5 py-5'>
            <h1 className='theme-text text-white text-3xl font-semibold'>UI Desing</h1>
            <p className='theme-secondary text-white'>A simple and responsive web development website showcasing modern technology cards.</p>
            <div className='flex items-center justify-center gap-3'>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>HTML</button>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>CSS</button>

            </div>

            <div className='flex items-center justify-center gap-3'>
              <Link className='text-red-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://github.com/PrinceGupta1208/Swiper.git">GitHub<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>
              <Link className='text-violet-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://princegupta1208.github.io/Swiper/">Live<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>

            </div>

          </div>
        </div>

        <div className='theme-card-extras w-105 h-125 bg-mist-900 rounded-xl px-5 py-5 border-2 border-zinc-700 group '>
          <div className='w-full h-50 object-cover'>
            <img className='w-full h-50 object-cover border-2 border-gray-200 object-top rounded-xl group-hover:scale-105 transition-all duration-700' src="src/assets/Ouiz.png" alt="Dexino" />
          </div>
          <div className='w-full h-60 flex items-start justify-start flex-col gap-5 py-5'>
            <h1 className='theme-text text-white text-3xl font-semibold'>Quiz Test Website</h1>
            <p className='theme-secondary text-white'>Features include a countdown timer, score tracking, progress bar, and next/previous question navigation.</p>
            <div className='flex items-center justify-center gap-3'>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>React JS</button>

            </div>

            <div className='flex items-center justify-center gap-3'>
              <Link className='text-red-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://github.com/PrinceGupta1208/Swiper.git">GitHub<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>
              <Link className='text-violet-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://princegupta1208.github.io/Swiper/">Live<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>

            </div>

          </div>
        </div>

        <div className='theme-card-extras w-105 h-125 bg-mist-900 rounded-xl px-5 py-5 border-2 border-zinc-700 group '>
          <div className='w-full h-50 object-cover'>
            <img className='w-full h-50 object-cover object-top rounded-xl group-hover:scale-105 transition-all duration-700' src="src/assets/stodio.png" alt="Dexino" />
          </div>
          <div className='w-full h-60 flex items-start justify-start flex-col gap-5 py-5'>
            <h1 className='theme-text text-white text-3xl font-semibold'>Stodio website</h1>
            <p className='theme-secondary text-white'>Designed to showcase brand identity, creative services, and professional digital experiences.</p>
            <div className='flex items-center justify-center gap-3'>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>HTML</button>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>CSS</button>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>JS</button>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>GSAP</button>

            </div>

            <div className='flex items-center justify-center gap-3'>
              <Link className='text-red-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://github.com/PrinceGupta1208/Stodio_Website.git">GitHub<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>
              <Link className='text-violet-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://princegupta1208.github.io/Stodio_Website/">Live<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>

            </div>

          </div>
        </div>

        <div className='theme-card-extras w-105 h-125 bg-mist-900 rounded-xl px-5 py-5 border-2 border-zinc-700 group '>
          <div className='w-full h-50 object-cover'>
            <img className='w-full h-50 object-cover object-top rounded-xl group-hover:scale-105 transition-all duration-700' src="src/assets/couter.png" alt="Dexino" />
          </div>
          <div className='w-full h-60 flex items-start justify-start flex-col gap-5 py-5'>
            <h1 className='theme-text text-white text-3xl font-semibold'>Counter</h1>
            <p className='theme-secondary text-white'>Designed to showcase brand identity, creative services, and professional digital experiences.</p>
            <div className='flex items-center justify-center gap-3'>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>HTML</button>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>CSS</button>
              <button className='theme-extra-btn px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'>JS</button>
              {/* <button className='px-7 py-1 bg-gray-500 rounded-xl text-black border-none hover:bg-red-500 transition-all duration-600'></button> */}

            </div>

            <div className='flex items-center justify-center gap-3'>
              <Link className='text-red-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://github.com/PrinceGupta1208/Count_Number.git">GitHub<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>
              <Link className='text-violet-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://princegupta1208.github.io/Count_Number/">Live<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>

            </div>

          </div>
        </div>



        {/* {projectCode.map((project, index) => (
          <div  key={index} className='w-105 h-70 bg-black rounded-2xl border-2 border-zinc-600 group'>
            <div className='w-full h-32 object-cover'>
              <img className='w-full h-32 object-cover object-top rounded-2xl group-hover:scale-105 transition-all duration-700' src={project.image} alt="Dexino" />
            </div>
            <div className='w-full h-38  flex items-start justify-center flex-col gap-2 px-2'>
              <h1 className='text-white text-3xl font-semibold'>{project.head}</h1>
              <p className='text-white '>{project.paragraph}</p>
              <div className='flex items-center justify-center gap-10 bg-amber-400'>
                <div className='flex items-center justify-center gap-1'>
                  <button key={detail} className='px-7 py-1 bg-white rounded-xl text-black border-none hover:bg-red-600 transition-all duration-600'>{btn.name}</button>
                 
            {project.buttons.map((btn, detail) => (
              <button
                key={detail}
                className={`px-4 py-1 bg-white rounded-xl border-none transition-all duration-300 ${
                  btn.name === "HTML"
                    ? ""
                    : btn.name === "GitHub"
                    ? ""
                    : ""
                }`}
              >
                {btn.name}
              </button>
            ))}
                 
                </div>

                <div className='flex items-center justify-center gap-2'>
                  <Link className='text-red-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://github.com/PrinceGupta1208/Form-Tag..git">GitHub<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>
                  <Link className='text-violet-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="/">Code<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>
                </div>

              </div>

            </div>
          </div>
        ))} */}

      </div>

    </div>
  )
}

export default Projects
