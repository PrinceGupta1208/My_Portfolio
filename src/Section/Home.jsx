import React, { useContext, useEffect, useState } from 'react'
import { MdDownload } from "react-icons/md";
import { IoIosArrowRoundForward } from "react-icons/io";
import { Link, useNavigate } from 'react-router-dom';
import { FaLinkedinIn } from "react-icons/fa6";
import { IoLogoGithub } from "react-icons/io";
import { IoLogoYoutube } from "react-icons/io5";
import Allprojects from './Allprojects';
import { BiCodeAlt } from "react-icons/bi";
import { BsBullseye } from "react-icons/bs";
import { FaTools } from "react-icons/fa";
import { SiStyleshare } from "react-icons/si";
import { MdAnimation } from "react-icons/md";
import { TbMicrofrontends } from "react-icons/tb";
import { BsStars } from "react-icons/bs";
import { GoTools } from "react-icons/go";
import { GoArrowUpRight } from "react-icons/go";
import { ImTrophy } from "react-icons/im";
import { PiMedalBold } from "react-icons/pi";
import { FaGraduationCap } from "react-icons/fa";
import { HiMiniTrophy } from "react-icons/hi2";
import { GrTechnology } from "react-icons/gr";
import { GrTime } from "react-icons/gr";
import { IoArrowUpOutline } from "react-icons/io5";
import { ThemeContext } from '../context/ThemeContext';
// import { motion } from "motion/react"

const Home = () => {
  const navigate = useNavigate();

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



  const cards = [
    {
      icon: TbMicrofrontends,
      iconColor: "text-red-600",
      head: "FRONTEND",
      paragraph: "Creating responsive, interactive, and user-friendly websites using modern frontend technologies.",
      button: ["HTML", "CSS", "Jav Script", "React"]

    },
    {
      icon: MdAnimation,
      iconColor: "text-blue-600",
      head: "ANIMATION",
      paragraph: "Adding smooth animations and interactive effects to make websites more engaging and dynamic.",
      button: ["GSAP"]
    },
    {
      icon: FaTools,
      iconColor: "text-gray-600",
      head: "TOOLS",
      paragraph: "Using modern development tools to improve workflow, productivity, and coding efficiency.",
      button: ["Git", "GitHub", "VS Code"]
    },
    {
      icon: SiStyleshare,
      iconColor: "text-indigo-600",
      head: "UI / UX & STYLING",
      paragraph: "Designing clean, attractive, and responsive user interfaces with modern styling techniques.",
      button: ["Tailwind CSS", "Responsive Desing"]
    },
    {
      icon: BsStars,
      iconColor: "text-violet-500",
      head: "AI Tools",
      paragraph: "Using AI-powered tools to generate ideas, assist with coding, debug errors, and improve productivity.",
      button: ["Antigravity", "Claude", "Gemini", "ChatGPT"]
    }, {
      icon: GoTools,
      iconColor: "text-cyan-600",
      head: "Creative Tools",
      paragraph: "Creating visually appealing designs, graphics, and prototypes for modern digital experiences.",
      button: ["Canva"]
    },

    {
      icon: TbMicrofrontends,
      iconColor: "text-red-600",
      head: "FRONTEND",
      paragraph: "Creating responsive, interactive, and user-friendly websites using modern frontend technologies.",
      button: ["HTML", "CSS", "Jav Script", "React"]

    },
    {
      icon: MdAnimation,
      iconColor: "text-blue-600",
      head: "ANIMATION",
      paragraph: "Adding smooth animations and interactive effects to make websites more engaging and dynamic.",
      button: ["GSAP"]
    },
    {
      icon: FaTools,
      iconColor: "text-gray-600",
      head: "TOOLS",
      paragraph: "Using modern development tools to improve workflow, productivity, and coding efficiency.",
      button: ["Git", "GitHub", "VS Code"]
    },
    {
      icon: SiStyleshare,
      iconColor: "text-indigo-600",
      head: "UI / UX & STYLING",
      paragraph: "Designing clean, attractive, and responsive user interfaces with modern styling techniques.",
      button: ["Tailwind CSS", "Responsive Desing"]
    },
    {
      icon: BsStars,
      iconColor: "text-violet-500",
      head: "AI Tools",
      paragraph: "Using AI-powered tools to generate ideas, assist with coding, debug errors, and improve productivity.",
      button: ["Antigravity", "Claude", "Gemini", "ChatGPT"]
    }, {
      icon: GoTools,
      iconColor: "text-cyan-600",
      head: "Creative Tools",
      paragraph: "Creating visually appealing designs, graphics, and prototypes for modern digital experiences.",
      button: ["Canva"]
    },



  ];

 const {theme} = useContext(ThemeContext)

  return (

    <div className={`cards ${theme} bg-neutral-950`} >
      {/* firstPage */}
      <div className='w-full h-200'>
        <div className='w-full h-full flex items-center justify-center flex-col'>
          <div className='w-230 h-full flex items-center justify-end py-8  flex-col gap-5'>
            <img className='circle w-75  h-75 object-cover rounded-full border-15 border-zinc-900 object-top' src="src/assets/TCS image.jpeg" alt="Prince's_img" />

            <div className='w-full h-90 flex items-center justify-start flex-col gap-4 '>

              <h1 className='text-8xl font-semibold font-heading tracking-tight'><span className='text-violet-500 font-heading font-semibold tracking-tight'>PRINCE</span> <span className='tracking-tight text-violet-500 font-heading'>GUPTA</span></h1>
              <h1 className='theme-text text-4xl font-semibold text-gray-400 uppercase font-body'>Frontend Developer</h1>
              <p className='theme-secondary text-white  text-xl uppercase'>Creative Frontend Developer Creating Beautiful and intractive Web Experience.</p>
              <div className='flex items-center justify-center gap-2'>
                <button className='home-btn1 btn-2 px-5 py-2 bg-mist-900 text-white border-2 border-gray-800 rounded-[5px] flex items-center justify-center gap-1 group hover:bg-white hover:text-black transition-all  cursor-pointer duration-500' onClick={() => navigate('/allprojects')}>
                  <div><h1>View My Projects</h1></div>
                  <div className='flex items-center justify-center gap-4 relative h-5 w-5 overflow-hidden'>
                    <IoIosArrowRoundForward className='home-btn1 text-2xl font-bold text-white absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-full group-hover:text-black' />
                    <IoIosArrowRoundForward className='home-btn1 text-2xl font-bold text-white absolute inset-0 flex -translate-x-full items-center justify-center  transition-transform duration-500 group-hover:translate-x-0 group-hover:text-black' />

                  </div>
                </button>

                <a href="public/PrinceResume.pdf" download="public/PrinceResume.pdf" className="home-btn2 px-10 py-2 bg-white border-2 border-gray-400 text-black rounded-[5px]  hover:bg-black duration-500 hover:text-white transition-all cursor-pointer">Download CV</a>
              </div>
              <div className='flex items-center justify-center gap-2'>
                <Link to="https://www.linkedin.com/in/prince-gupta-329b46308/"><button className='home-btn font-body bg-mist-900 text-2xl rounded-[5px]  px-8 py-2 text-blue-600 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] shadow-amber-400 duration-500'><FaLinkedinIn /></button></Link>
                <Link to="https://github.com/PrinceGupta1208"><button className='home-git font-body bg-mist-900 text-2xl rounded-[5px] px-8 py-2  text-white  hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] shadow-amber-400 duration-500'><IoLogoGithub /></button></Link>
                <Link to="https://www.youtube.com/@ThePrincegupta-12"><button className='home-btn font-body bg-mist-900 text-2xl rounded-[5px] px-8 py-2 text-red-600  hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] shadow-amber-400 duration-500'><IoLogoYoutube /></button></Link>

              </div>
            </div>

          </div>
        </div>
      </div>
      {showArrow && (
        <Link onClick={goToTop} className='upper-arrow z-10 px-3 text-white font-bold py-3 rounded-full text-xl bg-violet-600 right-8 top-170 fixed duration-700 transition-all' to="/"><IoArrowUpOutline /></Link>
      )}
      {/* page */}

      <div className='w-full h-160 flex items-center justify-center flex-col gap-8 px-10'>
        <div className='flex items-center justify-center flex-col gap-3'>
          <h1 className='bg-mist-900 px-5 border-2 border-zinc-800 py-2 text-white rounded-[5px] font-body'>MY JOURNEY IN NUMBERS</h1>
          <h1 className='theme-text text-5xl text-gray-200 font-semibold tracking-tight uppercase'>Turning Ideas Into Reality</h1>
          <h1 className='theme-secondary text-xl text-gray-400 uppercase'>A little progress, a lot of passion.</h1>
        </div>
        <div className='flex items-center justify-center gap-3'>
          <div className='theme-card bg-zinc-900 w-70 h-50 flex items-center justify-center gap-2 flex-col text-black rounded-[7px] hover:border-2 border-zinc-700 duration-600 transition-all'>

            <h1 className='theme-text text-white font-bold text-6xl font-body'>02+</h1>
            <h1 className='theme-secondary text-white uppercase font-body'>Years Learning</h1>
          </div>
          <div className='theme-card bg-zinc-900 w-70 h-50 flex items-center justify-center gap-2 flex-col text-white rounded-[7px]  hover:border-2 border-zinc-700 duration-600 transition-all'>

            <h1 className='theme-text text-white font-bold text-6xl  font-body'>50+</h1>
            <h1 className='theme-secondary text-white uppercase font-body'>Projects Built</h1>
          </div>
          <div className='theme-card bg-zinc-900 w-70 h-50 flex items-center justify-center flex-col gap-1.5 text-white rounded-[7px] hover:border-2 border-zinc-700 duration-600 transition-all'>

            <h1 className='theme-text text-white font-bold font-body text-6xl'>10+</h1>
            <h1 className='theme-secondary text-white font-body uppercase'>Technologies</h1>
          </div>
          <div className='theme-card bg-zinc-900 w-70 h-50 flex items-center justify-center flex-col gap-2 text-white rounded-[7px] hover:border-2 border-zinc-700 duration-600 transition-all'>

            <h1 className=' theme-text text-white font-body font-bold text-6xl'>15+</h1>
            <h1 className='theme-secondary text-white font-body uppercase '>Achievements</h1>
          </div>

        </div>
      </div>


      {/* secondPage */}
      <div className='w-full h-180  flex items-center justify-center flex-col px-10 gap-5'>
        <div className='w-245 h-20 flex items-center justify-start gap-3'>
          <h1 className='theme-text text-5xl font-bold text-white'><span className='text-5xl font-bold text-red-700'>A</span>BOUT ME</h1>
          <Link className='home-all text-white bg-mist-900 px-10 py-2 rounded-[5px] flex items-center justify-center gap-1 font-semibold text-xl border-2 border-zinc-800 group' to="/about">About<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>

        </div>
        <div className='w-300 h-55 flex items-center justify-center gap-8 '>

          <div className='theme-card-sec w-120 h-50 bg-mist-900 border-2 border-zinc-800 rounded-xl  flex items-start justify-center flex-col px-5 gap-1'>
            <h1 className='theme-text font-bold text-white text-xl'><span className='span-p theme-text font-bold text-white text-xl'>P</span>rince Gupta</h1>
            <h1 className='theme-secondary font-semibold text-white'>Contact : 9201224958</h1>
            <h1 className='theme-secondary font-semibold text-white'>Email : prince177614@gmail.com</h1>
            <h1 className='theme-secondary font-semibold text-white uppercase'>Gram Lalpur Post Kulgarhi District Satna (M.P.)</h1>
          </div>

          <div className='theme-card-sec w-120 h-50 bg-mist-900 border-2 border-zinc-800 rounded-xl flex items-start justify-center flex-col px-5 gap-1  '>
            <h1 className=' theme-text font-bold text-white text-xl flex items-center justify-center gap-1'>🎓EDUCATION</h1>
            <h1 className='theme-secondary font-semibold text-white uppercase'>Gyan Ganga Institute of Technology and Sciences, Jabalpur</h1>
            <h1 className='theme-secondary font-semibold text-white uppercase'>B.Tech(CSE) / 3<sup>rd</sup> Year</h1>
            <h1 className='theme-secondary font-semibold text-white uppercase'>CGPA : 8.33</h1>
          </div>

        </div>

        <div className='w-300 h-55 flex items-center justify-center gap-8'>
          <div className='theme-card-sec w-120 h-50 bg-mist-900 border-2 border-zinc-800 rounded-xl flex items-start justify-center flex-col px-5 gap-1  '>
            <h1 className='theme-text font-bold text-white text-xl flex items-center justify-center gap-1'><BiCodeAlt className='font-bold text-violet-600 text-2xl group-hover:text-black transition-all duration-700' />MY INTEREST</h1>
            <h1 className='theme-secondary font-semibold text-white uppercase'>Frontend Development & UI Design</h1>
          </div>

          <div className='w-120 h-50  rounded-3xl'>
            <div className='theme-card-sec w-120 h-50 bg-mist-900 border-2 border-zinc-800 rounded-xl flex items-start justify-center flex-col px-5 gap-1  '>
              <h1 className='theme-text font-bold text-white text-xl flex items-center justify-center gap-1'><BsBullseye className='font-bold text-violet-600 group-hover:text-black transition-all duration-700' />MY GOAL</h1>
              <h1 className='theme-secondary font-semibold text-white uppercase'>I want to become a frontend developer and set my career.</h1>
            </div>
          </div>

        </div>

      </div>


      {/* extrapage */}

      <div className='skills-section w-full h-200  flex items-center justify-center flex-col'>
        <div className='flex items-center justify-center gap-3 flex-col'>

          <h1 className='theme-text text-5xl font-bold text-white'><span className='span-M text-5xl font-bold text-red-700'>M</span>Y SKILL</h1>
          <Link className='home-all text-white bg-mist-900 px-12 py-2 rounded-xl flex items-center justify-center gap-1 font-semibold text-xl border-2 border-zinc-800 group' to="/skill">Skill<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>
        </div>
        <div className='skills-track w-full  overflow-x-hidden h-120 relative  flex items-center justify-start'>
          <div className='scroll-top overflow-x-hidden  w-1145 h-100 absolute flex items-center justify-center gap-4'>
            {cards.map((card, index) => (
              <div key={index} className='theme-card-extra w-100 h-full bg-mist-900 flex items-start justify-center flex-col gap-3 px-3 rounded-xl border-2 border-zinc-700'>
                <div className='flex items-center justify-center gap-3'>

                  <card.icon className={`text-5xl object-cover ${card.iconColor}`} />
                  <h1 className='theme-text text-2xl font-semibold text-white'>{card.head}</h1>
                </div>
                <h1 className='theme-secondary text-gray-300 mt-3 font-semibold uppercase'>{card.paragraph}</h1>
                <div className=' flex items-center justify-start gap-2 flex-wrap'>
                  {card.button.map((btn, i) => (
                    <h1 key={i} className='theme-extra-btn font-semibold text-violet-700 px-5 py-1 bg-mauve-900 border-2 border-gray-700 rounded-xl'>{btn}</h1>

                  ))}
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>



      {/* fourthSection */}
      <div className='w-full h-180 flex items-center justify-center flex-col px-10 py-10 gap-5'>
        <div className='flex items-center justify-start gap-2 w-323 h-20 '>

          <h1 className='theme-text text-5xl font-bold text-white '><span className='text-5xl font-bold text-red-700'>M</span>Y PROJECTS</h1>
          <Link className='home-all text-white bg-mist-900 px-8 py-2 rounded-xl flex items-center justify-center gap-1 font-semibold text-xl border-2 border-zinc-800 group' to="/project">Project<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>

        </div>

        <div className='flex items-center justify-center gap-5'>


          <div className='theme-card-extras w-105 h-130 bg-mist-900 rounded-xl px-5 py-5 border-2 border-zinc-700 group '>
            <div className='w-full h-50 object-cover'>
              <img className='w-full h-50 object-cover object-top rounded-xl group-hover:scale-105 transition-all duration-700' src="src/assets/swipper.png" alt="Dexino" />
            </div>
            <div className='w-full h-60 flex items-start justify-start flex-col gap-5 py-5'>
              <h1 className='theme-text text-white text-3xl font-semibold'>Swiper Desing</h1>
              <p className='theme-secondary text-white font-semibold'>A modern responsive image slider with smooth transitions, interactive navigation buttons, and pagination functionality.</p>
              <div className='flex items-center justify-center gap-1'>
                <button className='px-9 py-2 bg-gray-600 rounded-xl text-white border-none hover:bg-red-500 transition-all duration-600'>HTML</button>
                <button className='px-9 py-2 bg-gray-600 rounded-xl text-white border-none hover:bg-blue-500 transition-all duration-600'>CSS</button>
                <button className='px-7 py-2 bg-gray-600 rounded-xl text-white border-none hover:bg-violet-500 transition-all duration-600'>Java Script</button>

              </div>

              <div className='flex items-center justify-center gap-3'>
                <Link className='text-red-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://github.com/PrinceGupta1208/Swiper.git">GitHub<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>
                <Link className='text-violet-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://princegupta1208.github.io/Swiper/">Live<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>

              </div>

            </div>
          </div>

          <div className='theme-card-extras w-105 h-130 bg-mist-900 rounded-xl px-5 py-5 border-2 border-zinc-700 group '>
            <div className='w-full h-50 object-cover'>
              <img className='w-full h-50 object-cover object-top rounded-xl group-hover:scale-105 transition-all duration-700' src="src/assets/calc.png" alt="Dexino" />
            </div>
            <div className='w-full h-60 flex items-start justify-start flex-col gap-5 py-5'>
              <h1 className='theme-text text-white text-3xl font-semibold'>Calculator</h1>
              <p className='theme-secondary text-white font-semibold'>A sleek and responsive calculator featuring basic arithmetic operations, interactive buttons, and a modern dark UI with glowing effects.</p>

              <div className='flex items-center justify-center gap-1'>
                <button className='px-9 py-2 bg-gray-600 rounded-xl text-white border-none hover:bg-red-500 transition-all duration-600'>HTML</button>
                <button className='px-9 py-2 bg-gray-600 rounded-xl text-white border-none hover:bg-blue-500 transition-all duration-600'>CSS</button>
                <button className='px-7 py-2 bg-gray-600 rounded-xl text-white border-none hover:bg-violet-500 transition-all duration-600'>Java Script</button>

              </div>

              <div className='flex items-center justify-center gap-3'>
                <Link className='text-red-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://github.com/PrinceGupta1208/Calculator.git">GitHub<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>
                <Link className='text-violet-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://princegupta1208.github.io/Calculator/">Live<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>

              </div>

            </div>
          </div>

          <div className=' theme-card-extras w-105 h-130 bg-mist-900 rounded-xl px-5 py-5 border-2 border-zinc-700 group '>
            <div className='w-full h-50 object-cover'>
              <img className='w-full h-50 object-cover object-top rounded-xl group-hover:scale-105 transition-all duration-700' src="src/assets/responsive.png" alt="Dexino" />
            </div>
            <div className='w-full h-60 flex items-start justify-start flex-col gap-5 py-5'>
              <h1 className='theme-text text-white text-3xl font-semibold'>Responsive Desing</h1>
              <p className='theme-secondary text-white font-semibold'>A modern and responsive web development website with interactive profile cards, search functionality, and a clean mobile-friendly design.</p>

              <div className='flex items-center justify-center gap-1'>
                <button className='px-9 py-2 bg-gray-600 rounded-xl text-white border-none hover:bg-red-600 transition-all duration-600'>HTML</button>
                <button className='px-9 py-2 bg-gray-600 rounded-xl text-white border-none hover:bg-blue-600 transition-all duration-600'>CSS</button>

              </div>

              <div className='flex items-center justify-center gap-3'>
                <Link className='text-red-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://github.com/PrinceGupta1208/Responsive.git">GitHub<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>
                <Link className='text-violet-700 flex items-center justify-center gap-1 font-semibold text-xl group' to="https://princegupta1208.github.io/Responsive/">Live<GoArrowUpRight className='group-hover:rotate-45 transition-all duration-500' /></Link>

              </div>

            </div>
          </div>
        </div>


      </div>

      {/* fivesection */}

      <div className='w-full h-185 flex items-center justify-center flex-col px-67'>
        <div className='flex items-center justify-center flex-col gap-2'>
          <h1 className='font-semibold text-violet-700 text-2xl tracking-tight'>MY JOURNEY</h1>
          <h1 className='theme-text font-bold text-5xl text-white uppercase tracking-tight'>Experience & Achievements</h1>
          <h1 className='theme-secondary text-white'>Learning, participating and growing as a developer.</h1>
        </div>

        <div className='w-full h-50  flex items-center justify-center gap-5'>
          <div className='theme-card-four w-120 h-40 px-5 gap-0.5 bg-mist-900 flex items-start justify-center flex-col rounded-xl'>
            <ImTrophy className='text-yellow-400 text-2xl' />
            <h1 className='theme-text text-xl font-semibold text-gray-300 uppercase tracking-tight'>Hackathon</h1>
            <h1 className='select-w theme-secondary text-white'>Participated in a hackathon and gained teamwork experience.</h1>
            <h1 className=' bg-green-800 px-5 rounded-xl text-white py-1'>Participate</h1>
          </div>

          <div className='theme-card-four w-120 h-40 px-5 gap-0.5 bg-mist-900 flex items-start justify-center flex-col rounded-xl'>
            <PiMedalBold className='text-violet-600 text-2xl' />
            <h1 className='theme-text text-xl font-semibold text-gray-300 uppercase tracking-tight'>Competition</h1>
            <h1 className='select-w theme-secondary text-white'>Worked with a team and achieved a winning position.</h1>
            <h1 className=' bg-green-800 px-6 rounded-xl text-white py-1'>Winner</h1>
          </div>
        </div>

        <div className='w-full h-50  flex items-center justify-center gap-5'>
          <div className='theme-card-four w-245 h-40 px-5 gap-0.5 bg-mist-900 flex items-start justify-center flex-col rounded-xl'>
            <FaGraduationCap className='text-cyan-700 text-2xl' />
            <h1 className='theme-text text-xl font-semibold text-gray-300 uppercase tracking-tight'>Certifications & Learning</h1>
            <h1 className='select-w theme-secondary text-white'>Completed learning courses and improved my frontend development skills.</h1>

          </div>


        </div>

        <Link to="/experience" className='theme-card-four w-245  py-2 bg-mist-900 text-white border-2 border-gray-900 rounded-xl flex items-center justify-center gap-1 group hover:bg-gray-800 transition-all  cursor-pointer duration-500'>
          <div><h1>Explore All Experiences</h1></div>
          <div className='flex items-center justify-center gap-4 relative h-5 w-5 overflow-hidden'>
            <IoIosArrowRoundForward className='tic text-2xl font-bold text-white absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-full' />
            <IoIosArrowRoundForward className='tic text-2xl font-bold text-white absolute inset-0 flex -translate-x-full items-center justify-center  transition-transform duration-500 group-hover:translate-x-0' />

          </div>
        </Link>

      </div>




    </div>


  )
}

export default Home
