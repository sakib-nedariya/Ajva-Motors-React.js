import { use, useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

const PageGuard = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            setIsAuthenticated(true);
        } else {
            setIsAuthenticated(false);
        }
        setLoading(false);
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (isAuthenticated) {
        return <Navigate to="/admin/brand" replace />;
    }


    return <div>{children}</div>

};

export default PageGuard;
