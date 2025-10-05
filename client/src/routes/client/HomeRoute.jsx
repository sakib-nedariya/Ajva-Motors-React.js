import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from '../../pages/client/home/index'
import Whatsapp from '../../layout/client/Whatsapp'

const HomeRoute = () => {
    return (
        <div>
            <Routes>
                <Route path='/' element={
                    <>
                        <Home />
                        <Whatsapp />
                    </>
                } />
            </Routes>
        </div>
    )
}

export default HomeRoute