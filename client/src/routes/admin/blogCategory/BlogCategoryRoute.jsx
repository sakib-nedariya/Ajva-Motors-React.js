import { Route, Routes } from 'react-router-dom'
import AdminLayout from '../../../components/AdminLayout';
import UpdateBrand from '../../../pages/admin/brand/UpdateBrand';
import ProtectedRoute from '../../../pages/admin/auth/ProtectedRoute';
import AuthGuard from '../../../pages/admin/auth/AuthGuard';
import BlogCategory from '../../../pages/admin/blogCategory/BlogCategory';
import AddBlogCategory from '../../../pages/admin/blogCategory/AddBlogCategory';
import UpdateBlogCategory from '../../../pages/admin/blogCategory/UpdateBlogCategory';

const BlogCategoryRoute = () => {
    return (
        <>
            <Routes>
                <Route element={<ProtectedRoute />}>
                    <Route path='/admin/blog-category' element={

                        <AuthGuard>
                            <AdminLayout>
                                <BlogCategory />
                            </AdminLayout>
                        </AuthGuard>
                    } />

                    <Route path='/admin/add-blog-category' element={

                        <AuthGuard>
                            <AdminLayout>
                                <AddBlogCategory />
                            </AdminLayout>
                        </AuthGuard>

                    } />

                    <Route path='/admin/edit-blog-category/:id' element={

                        <AuthGuard>
                            <AdminLayout>
                                <UpdateBlogCategory />
                            </AdminLayout>
                        </AuthGuard>

                    } />

                </Route>
            </Routes>
        </>
    )
}

export default BlogCategoryRoute
