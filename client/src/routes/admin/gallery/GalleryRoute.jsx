import { Route, Routes } from "react-router-dom";
import AdminLayout from "../../../components/AdminLayout";
import ProtectedRoute from "../../../pages/admin/auth/ProtectedRoute";
import AuthGuard from "../../../pages/admin/auth/AuthGuard";
import Gallery from "../../../pages/admin/gallery/Gallery";
import GalleryCategory from "../../../pages/admin/gallery/GalleryCategory";
import AddGallery from "../../../pages/admin/gallery/AddGallery";
import UpdateGallery from "../../../pages/admin/gallery/UpdateGallery";
import UpdateAllGallery from "../../../pages/admin/gallery/UpdateAllGallery";

const GalleryRoute = () => {
    return (
        <>
            <Routes>
                <Route element={<ProtectedRoute />}>
                    <Route
                        path="/admin/gallery"
                        element={
                            <AuthGuard>
                                <AdminLayout>
                                    <Gallery />
                                </AdminLayout>
                            </AuthGuard>
                        }
                    />
                    <Route
                        path="/admin/gallery-category"
                        element={
                            <AuthGuard>
                                <AdminLayout>
                                    <GalleryCategory />
                                </AdminLayout>
                            </AuthGuard>
                        }
                    />
                    <Route
                        path="/admin/add-gallery"
                        element={
                            <AuthGuard>
                                <AdminLayout>
                                    <AddGallery />
                                </AdminLayout>
                            </AuthGuard>
                        }
                    />

                    <Route
                        path="/admin/update-gallery/:id"
                        element={
                            <AuthGuard>
                                <AdminLayout>
                                    <UpdateGallery />
                                </AdminLayout>
                            </AuthGuard>
                        }
                    />
                    <Route
                        path="/admin/update-all-gallery"
                        element={
                            <AuthGuard>
                                <AdminLayout>
                                    <UpdateAllGallery />
                                </AdminLayout>
                            </AuthGuard>
                        }
                    />

                    <Route
                        path="/admin/update-all-gallery/:categoryId"
                        element={
                            <AuthGuard>
                                <AdminLayout>
                                    <UpdateAllGallery />
                                </AdminLayout>
                            </AuthGuard>
                        }
                    />
                </Route>
            </Routes>
        </>
    );
};

export default GalleryRoute;

