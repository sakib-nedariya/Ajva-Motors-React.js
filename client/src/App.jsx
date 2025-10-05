import React from 'react'
import Admin from "./routes/admin/index"
import ToastContainer from './layout/admin/toast/Toast'
import Client from './routes/client/index'
import ScrollToTop from './components/ScrollToTop '
import Favicon from './layout/client/Favicon'

const App = () => {
  return (
    <div>
      <ToastContainer />
      <ScrollToTop />
      <Favicon />
      <Admin />
      <Client />
    </div>
  )
}

export default App