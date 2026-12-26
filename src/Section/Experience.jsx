import React, { useContext, useEffect, useState } from 'react'
import { BiCodeAlt } from "react-icons/bi";
import { HiArrowTopRightOnSquare } from "react-icons/hi2";
// import { BiCodeAlt } from "react-icons/bi";
import { BsBullseye } from "react-icons/bs";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
// import 'swiper/css/Navigation';
import 'swiper/css/navigation';

import { FreeMode, Navigation } from 'swiper/modules';
import { MdZoomOutMap } from "react-icons/md";
import { MdDownload } from "react-icons/md";
import Modal from './Modal';
import { Link } from 'react-router-dom';
import { IoArrowUpOutline } from "react-icons/io5";
import { ThemeContext } from '../context/ThemeContext';


const Experience = () => {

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

  const goToTops = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };



  const [selectedCertificates, setSelectedCertificates] = useState(null);
  const Certificates = [
    {

      image: "src/assets/gravity.jpeg",
      title: "Gravity Coding",
      name: "Certificate of excellence",
      date: "Date: 27 Dec,2025",
      file: "public/gravity.jpeg"
    },
    {

      image: "src/assets/cisco1.png",
      title: "C Essentials 1",
      name: "Cisco Networking Academy",
      date: "Date: 14 Jul,2025",
      file: "public/cisco1.png",
    },

    {
      image: "src/assets/cisco44.png",
      title: "C++ Essentials 1",
      name: "Cisco Networking Academy",
      date: "Date: 16 Jul,2025",
      file: "public/cisco44.png"
    },
    {
      image: "src/assets/cisco3.png",
      title: "Introduction to Modern AI",
      name: "Cisco Networking Academy",
      date: "Date: 30 May,2026",
      file: "public/cisco3.png"
    }, {
      image: "src/assets/cisco7.png",
      title: "Apply AI: Analze Customer Reviews",
      name: "Cisco Networking Academy",
      date: "Date: 15 May,2026",
      file: "public/cisco7.png"
    }, {
      image: "src/assets/cisco10.png",
      title: "Introduction to Cybersecurity",
      name: "Cisco Networking Academy",
      date: "Date: 21 Oct,2026",
      file: "public/cisco10.png"
    }, {
      image: "src/assets/cisco8.png",
      title: "Cybersecurity Essentials",
      name: "Cisco Networking Academy",
      date: "Date: 10 Jun,2026",
      file: "public/cisco8.png"
    }, {
      image: "src/assets/cisco11.png",
      title: "Python Essentials 1",
      name: "Cisco Networking Academy",
      date: "Date: 21 Oct,2026",
      file: "public/cisco11.png"
    }, {
      image: "src/assets/cisco12.png",
      title: "Python Essentials 2",
      name: "Cisco Networking Academy",
      date: "Date: 21 Oct,2026",
      file: "public/cisco12.png"
    }, {
      image: "src/assets/cisco2.png",
      title: "IT Essentials",
      name: "Cisco Networking Academy",
      date: "Date: 31 Dec,2026",
      file: "public/cisco2.png"
    }, {
      image: "src/assets/cisco5.png",
      title: "Introduction to Data Science",
      name: "Cisco Networking Academy",
      date: "Date: 30 May,2026",
      file: "public/cisco5.png"
    }, {
      image: "src/assets/cisco13.jpeg",
      title: "Data Analytics Essentials",
      name: "Cisco Networking Academy",
      date: "Date: 30 May,2026",
      file: "public/cisco13.jpeg"
    },
    {
      image: "src/assets/cisco6.png",
      title: "Linux Essentials",
      name: "Cisco Networking Academy",
      date: "Date: 24 Jun,2026",
      file: "public/cisco6.png"
    }, {
      image: "src/assets/redhat1.png",
      title: "Programming in java EE",
      name: "Red Hat",
      date: "Date: 27 Nov,2025",
      file: "public/redhat1.png"
    }, {
      image: "src/assets/redhat2.png",
      title: "started with Linux Foundamentals",
      name: "Red Hat",
      date: "Date: 27 Nov,2025",
      file: "public/redhat2.png"
    }, {
      image: "src/assets/redhat3.png",
      title: "Introduction to Containers",
      name: "Red Hat",
      date: "Date: 27 Nov,2025",
      file: "public/redhat3.png"
    },

    {
      image: "src/assets/cour1.jpeg",
      title: "Introduction to AI",
      name: "COURSERA",
      date: "Date: 08 Jun,2026",
      file: "public/cour1.jpeg"
    }, {
      image: "src/assets/cour2.jpeg",
      title: "Start writing prompts like a pro",
      name: "COURSERA",
      date: "Date: 08 Jun,2026",
      file: "public/cour2.jpeg"
    }, {
      image: "src/assets/cour3.jpeg",
      title: "Design prompts for everyday work tasks",
      name: "COURSERA",
      date: "Date: 09 Jun,2026",
      file: "public/cour3.jpeg"
    }, {
      image: "src/assets/cour4.jpeg",
      title: "Use AI as a creative or expert partner",
      name: "COURSERA",
      date: "Date: 11 Jun,2026",
      file: "public/cour4.jpeg"
    }, {
      image: "src/assets/cour5.jpeg",
      title: "Data analysis and presentation building",
      name: "COURSERA",
      date: "Date: 11 Jun,2026",
      file: "public/cour5.jpeg"
    }, {
      image: "src/assets/cour6.jpeg",
      title: "Google prompting essentials",
      name: "COURSERA",
      date: "Date: 11 Jun,2026",
      file: "public/cour6.jpeg"
    }, {
      image: "src/assets/mic1.jpeg",
      title: "Microsoft 365 copilot agents",
      name: "Microsoft",
      date: "Date: 09 Jun,2026",
      file: "public/mic1.jpeg"
    }, {
      image: "src/assets/hack-cert.jpeg",
      title: "Hackathon",
      name: "Vikrant University",
      date: "Date: 03 Nov,2026",
      file: "public/hack-cert.jpeg"
    }, {
      image: "src/assets/gemini.jpeg",
      title: "Gemini Academy",
      name: "Google",
      date: "Date: 09 Dec,2025",
      file: "public/gemini.jpeg"
    },



  ]

  const HackCert = [
    {
      imageHack: "src/assets/hack-cert.jpeg",
    }
  ]

  const { theme } = useContext(ThemeContext)

  return (
    <div className={`cards experience-section ${theme} w-full h-min bg-neutral-950 flex items-center justify-center px-10 py-20`}>
      <div className='bg w-full h-min bg-black flex items-start justify-center flex-col gap-5 py-5 px-5 rounded-xl border-2 border-gray-500'>
        <div>
          <h1 className='theme-text text-4xl font-bold text-white'>MY JOURNEY</h1>
          <h1 className='text-col text-gray-400 text-xl'>My experience, achievements, certifications and participation.</h1>
        </div>
        <div className='w-full h-40  flex items-center justify-center flex-col border-b-2 border-gray-400'>
          <div className='w-full h-10 '>
            <h1 className='theme-text text-2xl text-gray-300 '>Practical Experience</h1>
          </div>
          <div className='w-full h-30 flex items-center justify-center gap-2'>
            <div className='w-1/2 h-full flex items-start justify-center flex-col gap-3'>
              <BiCodeAlt className='font-bold text-yellow-600 text-2xl' />
              <div>
                <h1 className='theme-text text-xl text-gray-300'>Frontend Development</h1>
                <h1 className='text-col text-gray-300'>HTML, CSS, JavaScript, React, Tailwind</h1>
              </div>
            </div>

            <div className='w-0.5 h-25 bg-gray-400'></div>

            <div className='w-1/2 h-full flex items-start justify-center flex-col gap-3 px-5'>
              <HiArrowTopRightOnSquare className='font-bold text-yellow-600 text-2xl' />
              <div>
                <h1 className='theme-text text-xl text-gray-300 '>Project Experience</h1>
                <h1 className='text-col text-gray-300 '>Hands-on experience in building creative and responsive frontend projects.</h1>
              </div>
            </div>

          </div>
        </div>


        {showArrow && (
          <Link onClick={goToTops} className='z-10 px-3 text-white font-bold py-3 rounded-full text-xl bg-violet-600 right-4 top-170 fixed duration-700 transition-all' to="/experience"><IoArrowUpOutline /></Link>
        )}


        {/* section-two */}

        <div className='w-full h-270  flex items-center justify-center'>
          <div className='w-full h-full py-2  flex items-start justify-center flex-col gap-2'>
            <h1 className='theme-text text-white font-bold text-4xl uppercase'>Achievement</h1>
            <div className='w-full h-full flex items-start justify-start flex-col gap-3 '>
              <h1 className='text-2xl font-semibold text-yellow-400 uppercase'>Certificates</h1>
              <div className='w-full h-130  flex items-center justify-start flex-col'>
                <Swiper
                  slidesPerView={1}
                  spaceBetween={-30}
                  freeMode={true}
                  breakpoints={{
                    600: {
                      slidesPerView: 2,
                    },
                    1024: {
                      slidesPerView: 3,
                    },
                  }}
                  navigation={{ nextEl: '.next', prevEl: '.prev' }}
                  pagination={{
                    clickable: true,
                  }}
                  modules={[FreeMode, Navigation]}
                  className="mySwiper w-full h-110 flex items-center justify-center flex-row"
                >
                  {Certificates.map((item) => (
                    <SwiperSlide className='w-full  h-60 px-15  flex items-center justify-center'>

                      <div className='cert w-90 h-105 bg-mauve-950 flex items-center justify-center flex-col rounded-xl border-2 border-gray-600'>
                        <div className='w-90 h-58 flex items-center justify-center object-cover'>
                          <img className='image-cert w-full h-full object-cover object-top rounded-t-xl ' src={item.image} alt="" />
                        </div>
                        <div className='w-full h-55 flex items-start justify-center flex-col gap-2 px-2 '>
                          <h1 className='theme-text font-bold text-gray-300 text-xl'>{item.title}</h1>
                          <h1 className='theme-secondary text-white '>{item.name}</h1>
                          <h1 className='theme-secondary text-white'>{item.date}</h1>
                          <div className='w-full h-12 flex items-center justify-start gap-2'>
                            <button onClick={() => setSelectedCertificates(item)} className='theme-extra-btn w-full py-2 text-white bg-mist-900 border-2 border-gray-800 rounded-xl cursor-pointer flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] shadow-white duration-500 '><MdZoomOutMap />View</button>
                            <a href={item.file} download={item.file} className="theme-extra-btn w-full py-2 bg-mist-900 text-white border-2 border-gray-800 rounded-xl cursor-pointer flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] shadow-white duration-500 ">Download</a>


                          </div>

                        </div>
                      </div>

                    </SwiperSlide>


                  ))}


                </Swiper>
                <div className='flex items-center justify-end px-15 gap-2 w-full h-20 '>
                  <div className='w-62 h-13 rounded-full gap-1 flex items-center justify-center bg-gray-300'>
                    <button className='drop prev px-10 py-2 bg-black text-white rounded-full border-2 border-gray-600 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] shadow-amber-400 duration-500'>Back</button>
                    <button className=' next px-10 py-2 bg-black text-white rounded-full  border-2 border-gray-600 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] shadow-amber-400 duration-500'>Next</button>

                  </div>

                </div>
              </div>

              <div className='cert w-full h-100 bg-mist-900 flex items-center justify-center py-5 px-5 rounded-2xl border-2 border-gray-800'>
                <div className='w-110 h-90 '>
                  <img className='image w-full h-full object-cover object-top rounded-2xl border-2 border-zinc-700' src="src/assets/achievement.png" alt="" />
                </div>

                {HackCert.map((cert) => (
                  <div className=' w-250 h-full py-10 px-10 flex items-start justify-center flex-col gap-2'>
                    <h1 className='theme-text font-bold text-gray-500 text-3xl uppercase'>Certificate Details</h1>
                    <h1 className='theme-text text-white'>Certificate Provider : Gravity Coding</h1>
                    <h1 className='theme-text text-white'>What i learned : <span className=' text-red-400 font-semibold'>C Language</span> </h1>

                    <div>
                      <h1 className='theme-text text-white'>Description :-</h1>
                      <h1 className='theme-text text-white'>Recognized for outstanding performance and successful completion of a Gravity Coding. This certificate represents my dedication to learning, improving my skills, and achieving excellence.</h1>
                    </div>
                    <h1 className='theme-text text-white'>Achievement : Certificate of Excellence</h1>
                    <h1 className='theme-text text-white'>Instructor : <span className=' text-blue-600'>Mr. Ritesh Kumar Das (Gravity Coding Founder)</span></h1>
                    <h1 className='theme-text text-white'>Issue By : 12/02/2026</h1>

                    {/* <button onClick={() => setSelectedCertificates(cert)} className='w-full py-2 bg-mist-800 border-2 border-zinc-700 rounded-xl text-white cursor-pointer flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all duration-500'><MdZoomOutMap /> View Certificate</button> */}

                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>

        <div className='w-full h-280  flex items-start justify-center flex-col gap-5'>
          <h1 className='theme-text text-3xl font-bold text-white uppercase'>Participates</h1>
          <div className='cert w-full h-120 bg-mist-900 flex items-center justify-center py-5 px-5 rounded-2xl border-2 border-gray-800'>
            <div className='w-100 h-110 '>
              <img className='image w-full h-full object-cover object-top rounded-xl border-2 border-zinc-700' src="src/assets/participate.png" alt="" />
            </div>

            <div className='w-250 h-full py-10 px-10 flex items-start justify-center flex-col gap-2'>
              <div className='comp-h w-full h-10 flex items-center justify-between'>
                <h1 className=' theme-text font-bold text-gray-500 text-4xl uppercase'>CODING COMPETITION</h1>
                <h1 className='comp-h-t bg-green-400 px-4 rounded-2xl text-white py-1'>Winner</h1>
              </div>
              <h1 className='theme-text text-white'>Achievement : Winner - Team Coding Competition</h1>
              <h1 className='theme-text text-white'>Team Name : Winner</h1>
              <h1 className='theme-text text-white'>Organized By : Gravity Coding</h1>
              <h1 className='theme-text text-white'>Competition Type : Team-Based Coding Competition</h1>

              <h1 className='theme-text text-white'>What i learned : <span >Problem Solving, Logical Thinking, Team Collaboration, Frontend Development</span> </h1>

              <div>
                <h1 className='theme-text text-white'>Description :-</h1>
                <h1 className='theme-text text-white'>Participated in a team-based coding competition organized by Gravity Coding, where our team secured the winning position. This experience enhanced my problem-solving abilities, coding skills, teamwork, and practical knowledge of frontend development.</h1>
              </div>
              {/* <h1 className='text-xl text-white'>Achievement : Certificate of Excellence</h1> */}
              <h1 className='theme-text text-white'>Instructor : <span className=' text-blue-600'>Mr. Amarjeet Chaudhry (Gravity Coding Founder)</span></h1>
              <h1 className='theme-text text-white'>Result : Team Winner</h1>
              {/* <button className='w-full py-2 bg-mist-800 border-2 border-zinc-700 rounded-xl text-white cursor-pointer flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all duration-500'><MdZoomOutMap /> View Certificate</button> */}

            </div>
          </div>

          <div className='cert w-full h-130 bg-mist-900 flex items-center justify-center py-5 px-5 rounded-2xl border-2 border-gray-800'>
            <div className='w-110 h-120 '>
              <img className='image w-full h-full object-cover object-top rounded-xl border-2 border-zinc-700' src="src/assets/participate2.jpeg" alt="" />
            </div>

            <div className='w-250 h-full py-10 px-10 flex items-start justify-center flex-col gap-2'>
              <div className='w-full h-10 flex items-center justify-between'>
                <h1 className='theme-text font-bold text-gray-500 text-3xl uppercase'>HACKATHON PARTICIPATION</h1>
                <h1 className='comp-h-t bg-green-400 px-4 rounded-2xl text-white py-1'>Participate</h1>
              </div>
              <h1 className='theme-text text-white'>Event Name : INDUX 5.0 - Hackathon 2026</h1>
              <h1 className='theme-text text-white'>Event Type : International-Level Hackathon</h1>
              <h1 className='theme-text text-white'>Team Name : Code Nova</h1>
              <h1 className='theme-text text-white'>Organized At : Vikrant University, Gwalior</h1>
              <h1 className='theme-text text-white'>Duration : 24-Hour On-site Hackathon</h1>
              <h1 className='theme-text text-white'>Theme : AI for Real-World Impact</h1>

              <h1 className='theme-text text-white'>What i learned : <span>Problem Solving, Creative Thinking, Building Real-World Solutions</span> </h1>

              <div>
                <h1 className='theme-text text-white'>Description :-</h1>
                <h1 className='theme-text text-white'>Participated in INDUX 5.0, an international-level 24-hour hackathon focused on AI for real-world impact. This experience helped me improve my problem-solving abilities, teamwork, creativity, and practical coding skills.</h1>
              </div>
              <h1 className='theme-text text-white'>Achievement : Hackathon Participation</h1>
              {/* <h1 className='text-xl text-white'>Instructor : <span className='text-xl text-blue-600'>Mr. Ritesh Kumar Das (Gravity Coding Founder)</span></h1> */}
              <h1 className='theme-text text-white'>Issue By : 03/11/2026</h1>
              {/* <button onClick={() => setSelectedCertificates(item)} className='w-full py-2 bg-mist-800 border-2 border-zinc-700 rounded-xl text-white cursor-pointer flex items-center justify-center gap-2 hover:bg-white hover:text-black transition-all duration-500'><MdZoomOutMap /> View Certificate</button> */}

            </div>
          </div>


        </div>

        <Modal certificate={selectedCertificates}
          onClose={() => setSelectedCertificates(null)}
        />






      </div>
    </div>
  )
}

export default Experience
