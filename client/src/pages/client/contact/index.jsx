import React from 'react'
import Navbar from '../../../layout/client/Navbar'
import Footer from '../../../layout/client/Footer'
import KeyFeatures from '../home/KeyFeatures'
import Cta from '../home/Cta'
import "../../../assets/css//pages/client/contact.css"
import Contact from './Contact'
import Direction from './Direction'

const index = () => {
    return (
        <div>
            <Navbar />
            <Contact />
            <Direction />
            <Cta />
            <KeyFeatures />
            <Footer />
        </div>
    )
}

export default index