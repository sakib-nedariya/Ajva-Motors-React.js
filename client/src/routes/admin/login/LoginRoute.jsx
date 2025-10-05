import { Route, Routes } from 'react-router-dom'
import LoginPage from '../../../pages/admin/login/Login';
import PageGuard from '../../../pages/admin/auth/PageGuard';

const LoginRoute = () => {
    return (
        <>
            <Routes>
                <Route path='/admin/login' element={
                    <PageGuard>
                        <LoginPage />
                    </PageGuard>
                } />
            </Routes>
        </>
    )
}

export default LoginRoute