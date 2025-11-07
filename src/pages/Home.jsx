import React from 'react'
import Header from '../Components/Header'
import Midhome from '../Components/Midhome'
import About from '../pages/About'
import Courses from '../Components/Courses'
import Contact from '../Components/contact'
import Affiliation from '../Components/Affiliation'
import Footer from '../Components/Footer'

const Home = () => {
  return (
    <div>
        <Header/>
        <Midhome/>
        <div id="about">
          <About/>
        </div>
        <div id="courses">
          <Courses/>
        </div>
        <div id="contactus">
          <Contact/>
        </div>
        <div id="affiliation">
          <Affiliation/>
        </div>
        <Footer/>


    </div>
  )
}

export default Home