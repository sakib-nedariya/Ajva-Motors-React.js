import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // Use 'a' if Link doesn't support external
import { toast } from "react-toastify";
import axiosInstant from "../../utils/axiosInstant"; // adjust path
import "../../assets/css/layout/client/whatsapp.css"; // custom CSS

const URL = import.meta.env.VITE_API_URL;

const Whatsapp = () => {
    const [socialLinks, setSocialLinks] = useState({});

    useEffect(() => {
        fetchSocial();
    }, []);

    const fetchSocial = async () => {
        try {
            const response = await axiosInstant.get(`${URL}/getSocial`);
            setSocialLinks(response.data);
        } catch (error) {
            toast.error("Error fetching Social!");
            console.error("Error fetching Social:", error);
        }
    };

    const whatsappLink = socialLinks?.whatsapp_link || "https://wa.me/7016052536?text";

    return (
        <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="whatsapp"
            className="whatsapp-fixed"
        >
            <i className="fa-brands fa-whatsapp"></i>
        </a>
    );
};

export default Whatsapp;
