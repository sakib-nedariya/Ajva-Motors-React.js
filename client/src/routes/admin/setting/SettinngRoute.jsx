import { Route, Routes } from "react-router-dom";
import AdminLayout from "../../../components/AdminLayout";
import Setting from "../../../pages/admin/setting/Setting";
import EditSetting from "../../../pages/admin/setting/EditSetting";
import ProtectedRoute from "../../../pages/admin/auth/ProtectedRoute";
import AuthGuard from "../../../pages/admin/auth/AuthGuard";

const SettingRoute = () => {
    return (
        <>
            <Routes>
                <Route element={<ProtectedRoute />}>


                    <Route
                        path="/admin/setting"
                        element={
                            <AuthGuard>
                                <AdminLayout>
                                    <Setting />
                                </AdminLayout>
                            </AuthGuard>
                        }
                    />

                    <Route
                        path="/admin/edit-setting"
                        element={
                            <AuthGuard>
                                <AdminLayout>
                                    <EditSetting />
                                </AdminLayout>
                            </AuthGuard>
                        }
                    />
                </Route>
            </Routes>
        </>
    );
};

export default SettingRoute;
