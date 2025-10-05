import styles from "../../assets/css/layout/admin/navbar.module.css";
import "../../assets/css/components/components.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Navbar = ({ setOpenSidebar }) => {
  const navigate = useNavigate();

  const toggleMenu = () => {
    setOpenSidebar((prev) => !prev);
  };

  // Check authentication state on mount
  useEffect(() => {
    const isAdminLoggedIn = localStorage.getItem("isAdminLoggedIn");
    if (!isAdminLoggedIn) {
      navigate("/admin/login", { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    // Clear localStorage
    const confirm = window.confirm("Are You Sure You Want To logout")
    if (!confirm) return;

    localStorage.removeItem("token");
    localStorage.removeItem("isAdminLoggedIn");

    // Navigate to login page and replace history
    navigate("/admin/login", { replace: true });
  };

  return (
    <nav className={styles.navbar}>
      <button className={styles.menu_toggle} onClick={toggleMenu}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="3" y1="6" x2="28" y2="6"></line>
          <line x1="3" y1="12" x2="20" y2="12"></line>
          <line x1="3" y1="18" x2="15" y2="18"></line>
        </svg>
      </button>
      <div className={styles.navbar_right}>
        <button className="logout-btn jp-btn-2" onClick={handleLogout}>
          <span>Logout</span>
          <span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="6"
              height="10"
              viewBox="0 0 6 10"
              fill="none"
            >
              <path
                d="M1 9L5 5L1 1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;