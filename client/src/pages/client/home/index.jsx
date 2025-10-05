import React from 'react'
import Navbar from '../../../layout/client/Navbar'
import Footer from '../../../layout/client/Footer'
import Hero from './Hero'
import Brand from './Brand'
import AboutUs from './AboutUs'
import Product from './Product'
import BrandHighlight from './BrandHighlight'
import KeyFeatures from './KeyFeatures'
import Cta from './Cta'
import Gallery from './Gallery'
import "../../../assets/css//pages/client/home.css"

const index = () => {
    return (
        <div>
            <Navbar />
            <Hero />
            <Brand />
            <AboutUs />
            <Product />
            <BrandHighlight />
            <KeyFeatures />
            <Cta />
            <Gallery />
            <Footer />
        </div>
    )
}

export default index