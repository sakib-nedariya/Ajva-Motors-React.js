import { Route, Routes } from 'react-router-dom'
import AdminLayout from '../../../components/AdminLayout';
import Contact from '../../../pages/admin/contact/Contact';
import ProtectedRoute from '../../../pages/admin/auth/ProtectedRoute';
import AuthGuard from '../../../pages/admin/auth/AuthGuard';

const ContactRoute = () => {
    return (
        <>
            <Routes>
                <Route element={<ProtectedRoute />}>
                    <Route path='/admin/contact' element={

                        <AuthGuard>
                            <AdminLayout>
                                <Contact />
                            </AdminLayout>
                        </AuthGuard>

                    } />

                </Route>
            </Routes>
        </>
    )
}

export default ContactRoute
