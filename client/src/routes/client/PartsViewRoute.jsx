import React from 'react'
import { Routes, Route } from 'react-router-dom'
import PartsView from '../../pages/client/partsView/index'
import Whatsapp from '../../layout/client/Whatsapp'

const PartsViewRoute = () => {
    return (
        <div>
            <Routes>
                <Route path='/productView' element={
                    <>
                        <PartsView />
                        <Whatsapp />
                    </>
                } />
            </Routes>
        </div>
    )
}

export default PartsViewRoute