import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Modal from '../../pages/client/modal/index'
import Whatsapp from '../../layout/client/Whatsapp'

const ModalRoute = () => {
    return (
        <div>
            <Routes>
                <Route path='/product/:id/:slug?' element={
                    <>
                        <Modal />
                        <Whatsapp />
                    </>
                } />
            </Routes>
        </div>
    )
}

export default ModalRoute