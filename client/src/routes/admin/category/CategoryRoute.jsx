import { Route, Routes } from 'react-router-dom'
import AdminLayout from '../../../components/AdminLayout';
import Category from '../../../pages/admin/category/Category';
import AddCategory from '../../../pages/admin/category/AddCategory';
import UpdateCategory from '../../../pages/admin/category/UpdateCategory';
import ProtectedRoute from '../../../pages/admin/auth/ProtectedRoute';
import AuthGuard from '../../../pages/admin/auth/AuthGuard';

const CategoryRoutes = () => {
    return (
        <>
            <Routes>
                <Route element={<ProtectedRoute />}>
                    <Route path='/admin/product-category' element={

                        <AuthGuard>
                            <AdminLayout>
                                <Category />
                            </AdminLayout>
                        </AuthGuard>

                    } />

                    <Route path='/admin/add-product-category' element={

                        <AuthGuard>
                            <AdminLayout>
                                <AddCategory />
                            </AdminLayout>
                        </AuthGuard>

                    } />
                    <Route path='/admin/edit-product-category/:id' element={

                        <AuthGuard>
                            <AdminLayout>
                                <UpdateCategory />
                            </AdminLayout>
                        </AuthGuard>

                    } />
                </Route>

            </Routes>
        </>
    )
}

export default CategoryRoutes
