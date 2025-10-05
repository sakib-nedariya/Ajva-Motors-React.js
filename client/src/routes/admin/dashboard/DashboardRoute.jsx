import { Route, Routes } from 'react-router-dom'
import Dashboard from '../../../pages/admin/dashboard/Dashboard';
import AdminLayout from '../../../components/AdminLayout';
import ProtectedRoute from '../../../pages/admin/auth/ProtectedRoute';
import AuthGuard from '../../../pages/admin/auth/AuthGuard';

const DashboardRoute = () => {
    return (
        <>
            <Routes>
                <Route element={<ProtectedRoute />}>

                    <Route path='/admin/dashboard' element={

                        <AuthGuard>
                            <AdminLayout>
                                <Dashboard />
                            </AdminLayout>
                        </AuthGuard>

                    } />
                </Route>
            </Routes>
        </>
    )
}

export default DashboardRoute
