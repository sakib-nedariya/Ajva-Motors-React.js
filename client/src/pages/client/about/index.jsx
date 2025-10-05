import React from 'react'
import Navbar from '../../../layout/client/Navbar'
import Footer from '../../../layout/client/Footer'
import Brand from '../home/Brand'
import KeyFeatures from '../home/KeyFeatures'
import Cta from '../home/Cta'
import Gallery from '../home/Gallery'
import "../../../assets/css//pages/client/about.css"
import AboutHero from './AboutHero'
import Info from './Info'

const index = () => {
    return (
        <div>
            <Navbar />
            <AboutHero />
            <Brand />
            <Info />
            <Cta />
            <KeyFeatures />
            <Gallery />
            <Footer />
        </div>
    )
}

export default index