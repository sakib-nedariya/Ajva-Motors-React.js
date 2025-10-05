import { Route, Routes } from 'react-router-dom'
import AdminLayout from '../../../components/AdminLayout';
import Brand from '../../../pages/admin/brand/Brand';
import AddBrand from '../../../pages/admin/brand/AddBrand';
import UpdateBrand from '../../../pages/admin/brand/UpdateBrand';
import ProtectedRoute from '../../../pages/admin/auth/ProtectedRoute';
import AuthGuard from '../../../pages/admin/auth/AuthGuard';

const BrandRoute = () => {
    return (
        <>
            <Routes>
                <Route element={<ProtectedRoute />}>
                    <Route path='/admin/brand' element={

                        <AuthGuard>
                            <AdminLayout>
                                <Brand />
                            </AdminLayout>
                        </AuthGuard>
                    } />

                    <Route path='/admin/add-brand' element={

                        <AuthGuard>
                            <AdminLayout>
                                <AddBrand />
                            </AdminLayout>
                        </AuthGuard>

                    } />

                    <Route path='/admin/edit-brand/:id' element={

                        <AuthGuard>
                            <AdminLayout>
                                <UpdateBrand />
                            </AdminLayout>
                        </AuthGuard>

                    } />

                </Route>
            </Routes>
        </>
    )
}

export default BrandRoute
