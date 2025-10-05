import { NavLink, useLocation } from "react-router-dom";
import { images } from "../../assets";
import Comps from "../../components/index";
import Icons from "../../utils/Icons";
import styles from "../../assets/css/layout/admin/sidebar.module.css";
import { useEffect, useState } from "react";
import AjvaLogo from "../../assets/images/client/ajvamotor-logo.png";
import axiosInstant from "../../utils/axiosInstant";

const URL = import.meta.env.VITE_API_URL;

const navs = [
  {
    id: 1,
    name: "Dashboard",
    icon: "LayoutDashboard",
    url: "/admin/dashboard",
  },
  {
    id: 2,
    name: "Brand",
    icon: "Boxes",
    url: "/admin/brand",
  },
  {
    id: 3,
    name: "Product Category",
    icon: "Tags",
    url: "/admin/product-category",
  },
  {
    id: 4,
    name: "Product",
    icon: "Box",
    url: "/admin/product",
  },
  {
    id: 5,
    name: "Blog Category",
    icon: "FolderKanban",
    url: "/admin/blog-category",
  },
  {
    id: 6,
    name: "Blog",
    icon: "FileText",
    url: "/admin/blog",
  },
  {
    id: 7,
    name: "Testimonial",
    icon: "MessageSquareText",
    url: "/admin/testimonial",
  },
  {
    id: 8,
    name: "Gallery",
    icon: "FolderKanban",
    url: "/admin/gallery",
  },
  {
    id: 9,
    name: "Contact",
    icon: "Contact",
    url: "/admin/contact",
  },
  {
    id: 10,
    name: "Settings",
    icon: "Settings",
    url: "/admin/setting",
  },
];

const Sidebar = ({ isOpen, setOpenSidebar }) => {
  const location = useLocation();
  const [getGeneralData, setGetGeneralData] = useState([]);

  const getGeneral = async () => {
    try {
      const response = await axiosInstant.get(`${URL}/getGeneral`);
      setGetGeneralData(response.data);
    } catch (error) {
      console.error("Error fetching Generals:", error);
    }
  };

  useEffect(() => {
    getGeneral();
    setOpenSidebar(false);
  }, []);


  // const handleBackup = () => {
  //   window.location.href = (`${URL}/backup`)
  // };
  // const handleUploadBackup = () => {
  //   window.location.href = (`${URL}/backup/uploads`)
  // };

  const handleBackup = () => {
    const link = document.createElement('a');
    link.href = `${URL}/backup`;
    link.setAttribute('download', 'ajvamotors_ajva.sql');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleUploadBackup = () => {
    const link = document.createElement('a');
    link.href = `${URL}/backup/uploads`;
    link.setAttribute('download', 'uploads_backup.zip'); // name optional
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <embe
          className={styles.overlay}
          onClick={() => setOpenSidebar(false)}
        />
      )}

      <div className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <div className="d-flex align-items-center">
          <NavLink to={"/admin/dashboard"} className={styles.logo}>
            <img
              src={
                getGeneralData && getGeneralData.logo
                  ? `/upload/setting/${getGeneralData.logo}`
                  : AjvaLogo
              }
              alt="Ajva Motors Logo"
              width={230}
              height={40}
            />
          </NavLink>
          <button
            className={styles.close_btn}
            onClick={() => setOpenSidebar(false)}
          >
            <Icons name="X" size={24} color="black" />
          </button>
        </div>

        {/* Sidebar Navigation */}
        <div className={styles.nav_list}>
          <Comps.Each
            of={navs}
            render={(nav) => (
              <NavLink
                key={nav.id}
                to={nav.url}
                className={({ isActive }) =>
                  isActive ? "active" : ""
                }
                onClick={() => setOpenSidebar(false)} // Close sidebar on link click (mobile)
              >
                {({ isActive }) => (
                  <>
                    <Icons
                      name={nav.icon}
                      color={isActive ? "black" : "#57595f"}
                      size={18}
                    />
                    <span>{nav.name}</span>
                  </>
                )}
              </NavLink>
            )}
          />
        </div>

        {/* Download Buttons*/}
        <div style={{ border: "1px solid #EC6102" }}>
          <div className={styles.sidebar_logout} style={{ padding: "6px 15px" }}>
            <NavLink onClick={handleBackup} className="logout-link">
              <Icons name="Database" color="#EC6102" size={18} />
              <span style={{ fontSize: "15px", color: "#EC6102" }}>Download Database</span>
            </NavLink>
          </div>

          <div className={styles.sidebar_logout} style={{ padding: "6px 1px 6px 15px" }}>
            <NavLink onClick={handleUploadBackup} className="logout-link">
              <Icons name="FolderDown" color="#EC6102" size={18} />
              <span style={{ fontSize: "15px", color: "#EC6102" }}>Download Upload Folder</span>
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;