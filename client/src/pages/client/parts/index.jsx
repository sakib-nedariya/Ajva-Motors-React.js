import React from 'react'
import Navbar from '../../../layout/client/Navbar'
import Footer from '../../../layout/client/Footer'
import KeyFeatures from '../home/KeyFeatures'
import Cta from '../home/Cta'
import "../../../assets/css//pages/client/parts.css"
import Parts from './Parts'
import Breadcrumb from '../modal/Breadcrumb'

const index = () => {
    return (
        <div>
            <Navbar />
            <Breadcrumb />
            <Parts />
            <Cta />
            <KeyFeatures />
            <Footer />
        </div>
    )
}

export default index