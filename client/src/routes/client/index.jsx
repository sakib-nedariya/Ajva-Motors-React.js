import React from 'react'
import HomeRoute from './HomeRoute'
import "../../assets/css/layout/client/common.css" // Assuming you have a common CSS file for client layout
import AboutRoute from './AboutRoute'
import PartsRoute from './PartsRoute'
import ContactRoute from '../../routes/client/ContactRoute'
import PartsViewRoute from './PartsViewRoute'
import ModalRoute from './ModalRoute'

const index = () => {
    return (
        <div>

            <HomeRoute />
            <AboutRoute />
            <PartsRoute />
            <ContactRoute />
            <PartsViewRoute />
            <ModalRoute />
        </div>
    )
}

export default index