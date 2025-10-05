import React from 'react'
import Navbar from '../../../layout/client/Navbar'
import Footer from '../../../layout/client/Footer'
import Cta from '../home/Cta'
import "../../../assets/css//pages/client/partsView.css"
import PartsView from './PartsView'
import Breadcrumb from '../modal/Breadcrumb'

const index = () => {
    return (
        <div>
            <Navbar />
            <Breadcrumb />
            <PartsView />
            <Cta />
            <Footer />
        </div>
    )
}

export default index