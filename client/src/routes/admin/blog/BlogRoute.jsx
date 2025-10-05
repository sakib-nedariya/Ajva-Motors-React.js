import { Route, Routes } from 'react-router-dom'
import AdminLayout from '../../../components/AdminLayout';
import ProtectedRoute from '../../../pages/admin/auth/ProtectedRoute';
import AuthGuard from '../../../pages/admin/auth/AuthGuard';
import AddBlogCategory from '../../../pages/admin/blogCategory/AddBlogCategory';
import UpdateBlogCategory from '../../../pages/admin/blogCategory/UpdateBlogCategory';
import Blog from '../../../pages/admin/blog/Blog';
import AddBlog from '../../../pages/admin/blog/AddBlog';
import UpdateBlog from '../../../pages/admin/blog/UpdateBlog';

const BlogRoute = () => {
    return (
        <>
            <Routes>
                <Route element={<ProtectedRoute />}>
                    <Route path='/admin/blog' element={

                        <AuthGuard>
                            <AdminLayout>
                                <Blog />
                            </AdminLayout>
                        </AuthGuard>
                    } />

                    <Route path='/admin/add-blog' element={

                        <AuthGuard>
                            <AdminLayout>
                                <AddBlog />
                            </AdminLayout>
                        </AuthGuard>

                    } />

                    <Route path='/admin/edit-blog/:id' element={

                        <AuthGuard>
                            <AdminLayout>
                                <UpdateBlog />
                            </AdminLayout>
                        </AuthGuard>

                    } />

                </Route>
            </Routes>
        </>
    )
}

export default BlogRoute
