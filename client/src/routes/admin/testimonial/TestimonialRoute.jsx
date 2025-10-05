import { Route, Routes } from 'react-router-dom'
import AdminLayout from '../../../components/AdminLayout';
import Brand from '../../../pages/admin/brand/Brand';
import AddBrand from '../../../pages/admin/brand/AddBrand';
import UpdateBrand from '../../../pages/admin/brand/UpdateBrand';
import ProtectedRoute from '../../../pages/admin/auth/ProtectedRoute';
import AuthGuard from '../../../pages/admin/auth/AuthGuard';
import Testimonial from '../../../pages/admin/testimonial/Testimonial';
import AddTestimonial from '../../../pages/admin/testimonial/AddTestimonial';
import UpdateTestimonial from '../../../pages/admin/testimonial/UpdateTestimonial';

const TestimonialRoute = () => {
    return (
        <>
            <Routes>
                <Route element={<ProtectedRoute />}>
                    <Route path='/admin/testimonial' element={

                        <AuthGuard>
                            <AdminLayout>
                                <Testimonial />
                            </AdminLayout>
                        </AuthGuard>
                    } />

                    <Route path='/admin/add-testimonial' element={

                        <AuthGuard>
                            <AdminLayout>
                                <AddTestimonial />
                            </AdminLayout>
                        </AuthGuard>

                    } />

                    <Route path='/admin/edit-testimonial/:id' element={

                        <AuthGuard>
                            <AdminLayout>
                                <UpdateTestimonial />
                            </AdminLayout>
                        </AuthGuard>

                    } />

                </Route>
            </Routes>
        </>
    )
}

export default TestimonialRoute
