import React, { useEffect, useState } from 'react'
import "../../assets/css/layout/client/footer.css" // Assuming you have a CSS file for footer styles
import AjvaLogoFooter from '../../assets/images/client/ajwa-motors-footer-logo.png';
import axiosInstant from '../../utils/axiosInstant';
import { NavLink, useNavigate } from 'react-router-dom'; // Already imported above

const URL = import.meta.env.VITE_API_URL;

const Links = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "About", path: "/about" },
    { id: 3, name: "Tractor Parts", path: "/tractor-parts" },
    { id: 3, name: "Truck Parts", path: "/truck-parts" },
    { id: 5, name: "Contact", path: "/contact" },
    { id: 6, name: "PDF Catalog", path: "#" }
];


const Footer = () => {

    const [brands, setBrands] = useState([])
    const [socialLinks, setSocialLinks] = useState([])
    const navigate = useNavigate(); // For redirecting after setting category


    const category = JSON.parse(localStorage.getItem("categoryData"));
    const categoryId = category?.id;

    // Function to fetch brands from the server
    const fetchBrands = async () => {
        try {
            const response = await axiosInstant.get(`${URL}/getBrand`);
            setBrands(response.data.slice(0, 6));
        } catch (error) {

            console.error('Error fetching brands:', error);
        }
    };

    useEffect(() => {
        fetchBrands();
        fetchSocial();
        getGeneral();

    }, []);

    const [getGeneralData, setGetGeneralData] = useState([]);

    const getGeneral = async () => {
        try {
            const response = await axiosInstant.get(`${URL}/getGeneral`);
            setGetGeneralData(response.data);
        } catch (error) {
            console.error('Error fetching Generals:', error);
        }
    }

    const fetchSocial = async () => {
        try {
            const response = await axiosInstant.get(`${URL}/getSocial`);
            setSocialLinks(response.data);
        } catch (error) {
            toast.error("Error fetching Social!");
            console.error('Error fetching Social:', error);
        }
    };

    const handleCategoryClick = async (name) => {
        const cleanName = name.trim().toLowerCase();
        try {
            const response = await axiosInstant.get(`${URL}/getCategoryByName/${cleanName}`);
            const category = response.data;
            localStorage.setItem("categoryData", JSON.stringify(category));
            navigate(`/${cleanName === "tractor parts" ? "tractor-parts" : "truck-parts"}`);
        } catch (error) {
            console.error("Error fetching category:", error);
        }
    };





    return (
        <footer class="footer section-spacing">
            <div class="footer-container container mb-30">
                <div class="footer-about">
                    <img src={AjvaLogoFooter} alt="Ajva Motors Logo" class="footer-logo mb-20" />
                    {/*
                    <NavLink to={"/"}>
                        <img
                            src={getGeneralData && getGeneralData.logo
                                ? ` /upload/setting/${getGeneralData.logo}`
                                : AjvaLogo}
                            alt="Ajva Motors Logo"
                            class="footer-logo mb-20"
                        />
                    </NavLink>
                     */}
                    <p class="footer-tagline mb-40">
                        Transforming visions into reality, Ajva Motors delivers quality and innovation worldwide.
                    </p>


                    <div className="footer-socials">
                        <ul style={{ display: "flex", listStyle: "none" }}>
                            {socialLinks?.facebook_link && (
                                <li>
                                    <NavLink to={socialLinks.facebook_link} target="_blank" aria-label="facebook">
                                        <i className="fa-brands fa-facebook-f"></i>
                                    </NavLink>
                                </li>
                            )}

                            {socialLinks?.instagram_link && (
                                <li>
                                    <NavLink to={socialLinks.instagram_link} target="_blank" aria-label="instagram">
                                        <i className="fab fa-instagram"></i>
                                    </NavLink>
                                </li>
                            )}

                            {socialLinks?.twitter_link && (
                                <li>
                                    <NavLink to={socialLinks.twitter_link} target="_blank" aria-label="twitter">
                                        <i className="fa-brands fa-x-twitter"></i>
                                    </NavLink>
                                </li>
                            )}
                            {socialLinks?.youtube_link && (
                                <li>
                                    <NavLink to={socialLinks.youtube_link} target="_blank" aria-label="youtube">
                                        <i className="fab fa-youtube"></i>
                                    </NavLink>
                                </li>
                            )}

                            {socialLinks?.linkedin_link && (
                                <li>
                                    <NavLink to={socialLinks.linkedin_link} target="_blank" aria-label="twitter">
                                        <i class="fa-brands fa-linkedin-in"></i>
                                    </NavLink>
                                </li>
                            )}
                        </ul>
                    </div>

                </div>

                <div class="footer-links">
                    <h4 class="mb-20">Quick Links</h4>
                    <ul>
                        {Links.map((link) => (
                            <li key={link.id}>
                                {link.name === "Tractor Parts" || link.name === "Truck Parts" ? (
                                    <span
                                        style={{ cursor: "pointer", color: "#fff" }}
                                        onClick={() => handleCategoryClick(link.name)}
                                    >
                                        {link.name}
                                    </span>
                                ) : (
                                    <NavLink to={link.path}>{link.name}</NavLink>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>

                <div class="footer-products">
                    <h4 class="mb-20">Our Brands</h4>

                    {brands.length > 0 ? (
                        <ul>
                            {brands.map((brand) => (
                                <li key={brand._id}>
                                    <NavLink to="/tractor-parts"
                                        onClick={() => {
                                            handleCategoryClick("Tractor Parts");
                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                        }}
                                    >{brand.b_name}</NavLink>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>No brands available</p>
                    )}

                </div>

                <div class="footer-contact">
                    <h4 class="mb-20">Contact Us</h4>
                    <p class="mb-10"><strong>Address:</strong><br />
                        State Highway,Nr.Teniwada Bridge,Behind Sirtaj Namkeen<br />At: Kotadi,Post:Chhapi,Ta:Vadgam Dist:
                        Banaskantha,Gujarat-India,385210
                    </p>
                    <p className="mb-10">
                        <strong>Phone: </strong>
                        <a href="tel:+919925489951" style={{ color: "white", fontWeight: "normal" }}>
                            +91 992-548-9951
                        </a>
                    </p>

                    <p>
                        <strong>Email: </strong>
                        <a href="mailto:ajvamotors@yahoo.in" style={{ color: "white", fontWeight: "normal" }}>
                            ajvamotors@yahoo.in
                        </a>
                    </p>
                </div>
            </div>
            <div class="footer-bottom">
                <p>Copyright @ 2025 Ajva Motors. | All rights Reserved</p>
            </div>
        </footer>
    )
}

export default Footer
