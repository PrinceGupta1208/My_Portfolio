import React, { useContext } from 'react'
import Navbar from './Section/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Section/Home'
import Skill from './Section/Skill'
import About from './Section/About'
import Projects from './Section/Projects'
import Experience from './Section/Experience'
import Contact from './Section/Contact'
import Allprojects from './Section/Allprojects'
import Allskills from './Section/Allskills'
import Footers from './Section/Footers'
import { ThemeContext } from './context/ThemeContext'

const App = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <>
    <div className={`app ${theme} w-full min-h-screen`}>
      <Navbar />
      
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/skill' element={<Skill/>}/>
        <Route path='/project' element={<Projects/>}/>
        <Route path='/experience' element={<Experience/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/allprojects' element={<Allprojects/>}/>
        <Route path='/allskills' element={<Allskills/>}/>
      </Routes>

       <Footers/>
    </div>

    </>
  )
}

export default App
