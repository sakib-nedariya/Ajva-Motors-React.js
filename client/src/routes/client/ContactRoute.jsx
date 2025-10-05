import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Contact from '../../pages/client/contact/index'
import Whatsapp from '../../layout/client/Whatsapp'


const ContactRoute = () => {
    return (
        <div>
            <Routes>
                <Route path='/contact' element={
                    <>
                        <Contact />
                        <Whatsapp/>
                    </>
                } />
            </Routes>
        </div>
    )
}

export default ContactRoute