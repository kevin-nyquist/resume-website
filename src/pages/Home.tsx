import { useState } from 'react'
import React from 'react'
import '../css/App.css'
import Resume from '../components/Resume'
import AboutMe from '../features/Home/components/AboutMe'


function Home() {
    return (
        <div className="App">
            <AboutMe></AboutMe>
            <div className='resume-container'>
                <h2 className='res-title'>Resume:</h2>
                <Resume></Resume>
            </div>
        </div>
    )
}

export default Home