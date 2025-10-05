import React from 'react'
import { Routes, Route } from 'react-router-dom'
import About from '../../pages/client/about/index'
import Whatsapp from '../../layout/client/Whatsapp'

const AboutRoute = () => {
    return (
        <div>
            <Routes>
                <Route path='/about' element={
                    <>
                        <About />
                        <Whatsapp />
                    </>
                } />
            </Routes>
        </div>
    )
}

export default AboutRoute