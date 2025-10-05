import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Parts from '../../pages/client/parts/index'
import Whatsapp from '../../layout/client/Whatsapp'

const PartsRoute = () => {
    return (
        <div>
            <Routes>
                <Route path='/tractor-parts' element={
                    <>
                        <Parts />
                        <Whatsapp/>
                    </>
                } />
                <Route path='/truck-parts' element={
                    <>
                        <Parts />
                        <Whatsapp/>
                    </>
                } />
            </Routes>
        </div>
    )
}

export default PartsRoute