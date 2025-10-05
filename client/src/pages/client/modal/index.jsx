import React from 'react'
import Navbar from '../../../layout/client/Navbar'
import Footer from '../../../layout/client/Footer'
import KeyFeatures from '../home/KeyFeatures'
import Cta from '../home/Cta'
import "../../../assets/css//pages/client/modal.css"
import Modal from './Modal'
import Breadcrumb from './Breadcrumb'

const index = () => {
    return (
        <div>
            <Navbar />
            <Breadcrumb />
            <Modal />
            <Cta />
            <KeyFeatures />
            <Footer />
        </div>
    )
}

export default index