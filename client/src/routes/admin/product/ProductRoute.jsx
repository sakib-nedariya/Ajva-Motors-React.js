import { Route, Routes } from 'react-router-dom'
import AdminLayout from '../../../components/AdminLayout';
import Product from '../../../pages/admin/product/Product';
import AddProduct from '../../../pages/admin/product/AddProduct';
import UpdateProduct from '../../../pages/admin/product/UpdateProduct';
import ProtectedRoute from '../../../pages/admin/auth/ProtectedRoute';
import AuthGuard from '../../../pages/admin/auth/AuthGuard';

const ProductRoute = () => {
    return (
        <>
            <Routes>
                <Route element={<ProtectedRoute />}>

                    <Route path='/admin/product' element={

                        <AuthGuard>
                            <AdminLayout>
                                <Product />
                            </AdminLayout>
                        </AuthGuard>

                    } />

                    <Route path='/admin/add-Product' element={

                        <AuthGuard>
                            <AdminLayout>
                                <AddProduct />
                            </AdminLayout>
                        </AuthGuard>

                    } />


                    <Route path='/admin/edit-Product/:id' element={

                        <AuthGuard>
                            <AdminLayout>
                                <UpdateProduct />
                            </AdminLayout>
                        </AuthGuard>

                    } />
                </Route>

            </Routes>
        </>
    )
}

export default ProductRoute
