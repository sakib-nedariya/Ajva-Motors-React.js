import { useState } from "react";
import Layout from "../layout/admin/index";
import styles from "../assets/css/layout/admin/full.module.css";

const AdminLayout = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className={styles.container}>
            {/* Navbar with toggle */}
            <Layout.Navbar setOpenSidebar={setIsSidebarOpen} />

            {/* Main body */}
            <div className={styles.content}>
                {/* Sidebar (always rendered, only toggled via class) */}
                <div
                    className={`${styles.sidebar} ${isSidebarOpen ? styles.open : styles.closed
                        }`}
                >
                    <Layout.Sidebar
                        isOpen={isSidebarOpen}
                        setOpenSidebar={setIsSidebarOpen}
                    />
                </div>

                {/* Main content */}
                <main className={styles.main}>{children}</main>
            </div>

            {/* Footer */}
            <Layout.Footer />
        </div>
    );
};

export default AdminLayout;
