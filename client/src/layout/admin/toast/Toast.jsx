import React from 'react'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Toast = () => {
    return (
        <div>
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={true}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                toastStyle={{
                    fontSize: "14px",
                    fontWeight: "500",
                    borderRadius: "12px",
                    boxShadow: "0 10px 30px rgba(87, 57, 57, 0.15), 0 4px 10px rgba(0,0,0,0.1)",
                    border: "1px solid var(--jp-border-primary)",
                    fontFamily: "var(--jp-ff-body)",
                    backgroundColor: "var(--jp-common-white)",
                    color: "var(--jp-text-body)",
                    padding: "16px 20px",
                    minHeight: "68px",
                    backdropFilter: "blur(10px)",
                }}
            />
        </div>
    )
}
export default Toast