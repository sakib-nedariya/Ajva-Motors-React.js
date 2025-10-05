import React, { useEffect, useState } from 'react';
import "../../assets/css/layout/client/navbar.css";
import AjvaLogo from '../../assets/images/client/ajvamotor-logo.png';
import { NavLink, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axiosInstant from '../../utils/axiosInstant';

const URL = import.meta.env.VITE_API_URL;

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [getGeneralData, setGetGeneralData] = useState([]);
    const navigate = useNavigate();

    const getGeneral = async () => {
        try {
            const response = await axiosInstant.get(`${URL}/getGeneral`);
            setGetGeneralData(response.data);
        } catch (error) {
            console.error('Error fetching Generals:', error);
        }
    }

    useEffect(() => {
        getGeneral();
    }, []);

    const handleToggle = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleCategoryClick = async (name) => {
        const cleanName = name.trim().toLowerCase();
        try {
            const response = await axiosInstant.get(`${URL}/getCategoryByName/${cleanName}`);
            const category = response.data;
            // Navigate with the category ID as a query param instead of localStorage
            setIsMenuOpen(false);
            // navigate(`/parts?categoryId=${category.id}`);   
            localStorage.setItem("categoryData", JSON.stringify(category))
        } catch (error) {
            toast.error("Error fetching category!");
            console.error("Error fetching category:", error);
        }
    };

    return (
        <header className="container-fluid navbar">
            <div className="site-header container flex-row">
                <div className="site-logo">
                    <NavLink to={"/"}>
                        <img
                            src={getGeneralData && getGeneralData.logo
                                ? ` /upload/setting/${getGeneralData.logo}`
                                : AjvaLogo}
                            alt="Ajva Motors Logo"
                        />
                    </NavLink>
                </div>

                <button className="menu-toggle" onClick={handleToggle}>☰</button>

                <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
                    <ul>
                        <li><NavLink to="/" onClick={() => setIsMenuOpen(false)}>Home</NavLink></li>
                        <li><NavLink to="/about" onClick={() => setIsMenuOpen(false)}>About</NavLink></li>

                        <li>
                            <NavLink to="/tractor-parts" onClick={() => handleCategoryClick("Tractor Parts")}>
                                Tractor Parts
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/truck-parts" onClick={() => handleCategoryClick("Truck Parts")}>
                                Truck Parts
                            </NavLink>
                        </li>

                        <li><NavLink to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</NavLink></li>
                        <li><NavLink to=" " onClick={() => setIsMenuOpen(false)}>PDF Catalogue</NavLink></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
