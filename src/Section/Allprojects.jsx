import React, { useContext, useEffect, useState } from 'react'
import { IoIosEye } from "react-icons/io";
import { IoIosEyeOff } from "react-icons/io";
import { IoIosArrowRoundForward } from "react-icons/io";
import { IoArrowUpOutline } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';


const Allprojects = () => {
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

  const projectsData = [
    { id: 1, title: "Website 1" },
    { id: 2, title: "Website 2" },
    { id: 3, title: "Website 3" },
    { id: 4, title: "Website 4" },
    { id: 5, title: "Website 5" },
    { id: 6, title: "Website 6" },
    { id: 7, title: "Website 7" },
    { id: 8, title: "Website 8" },
    { id: 9, title: "Website 9" },
    { id: 10, title: "Website 10" },
  ];

  return (
    <div className={`cards ${theme} w-full h-min bg-neutral-950 flex items-start justify-center flex-col gap-3 py-25 px-30`} >
      <div className='w-full h-15'>
         <h1 className='text-4xl font-bold text-white tracking-tight uppercase'>
        <span className='text-4xl font-bold text-red-700 tracking-tight uppercase'>Look</span> at projects
      </h1>
      </div>

       {showArrow && (
        <Link onClick={goToTop} className='z-10 px-3 text-white font-bold py-3 rounded-full text-xl bg-violet-600 right-8 top-170 fixed duration-700 transition-all' to="/"><IoArrowUpOutline /></Link>
       )}
     

      {projectsData.map((item) => (
        
        <div key={item.id} className=' w-300 h-20  flex items-center justify-between px-5 cursor-pointer rounded-2xl group transition-all duration-500 hover:border-white hover:shadow-[0_0_20px_rgba(168,85,247,0.3)]'>
          <div className='flex items-center gap-3'>
            <h1 className='text-white font-semibold text-4xl'>{item.id}.</h1>
            <h1 className='text-white font-semibold text-4xl'>{item.title}</h1>
             <h1 className='flex items-center justify-center gap-2 bg-violet-600 py-1 px-3 rounded-xl group'>
              <div><h1>Live Project</h1></div>
                <div className='flex items-center justify-center gap-4 relative h-5 w-5 overflow-hidden'>
                  <IoIosArrowRoundForward className='text-2xl font-bold text-white absolute inset-0 flex items-center justify-center transition-transform duration-500 group-hover:translate-x-full' /> 
                  <IoIosArrowRoundForward className='text-2xl font-bold text-white absolute inset-0 flex -translate-x-full items-center justify-center  transition-transform duration-500 group-hover:translate-x-0' />
                    
                </div>
             </h1>
                        
          </div>

          <div className='flex items-center justify-center relative'>
            <IoIosEyeOff className='text-4xl text-white absolute right-1 group-hover:opacity-0 transition-all duration-300'/>
            <IoIosEye className='text-4xl text-white absolute right-1'/>
          </div>
        </div>
      ))}

    </div>
  );
}

export default Allprojects;