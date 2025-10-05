import React, { useEffect, useState } from 'react'
import axiosInstant from '../../../utils/axiosInstant';
import { NavLink } from 'react-router-dom';
import { toast } from "react-toastify";

const API_URL = import.meta.env.VITE_API_URL;

const Contact = () => {
    const [socialLinks, setSocialLinks] = useState([])

    const [addContact, setAddContact] = useState({
        name: "",
        email: "",
        mobile_no: "",
        message: ""
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setAddContact((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axiosInstant.post(`${API_URL}/addContact`, addContact);

            setAddContact({
                name: "",
                email: "",
                mobile_no: "",
                message: ""
            });

            toast.success("Contact submitted successfully!");
        } catch (error) {
            console.log(error);
            toast.error("Failed to submit contact. Please try again.");
        }
    }


    useEffect(() => {
        fetchSocial();
    }, []);


    const fetchSocial = async () => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getSocial`);
            setSocialLinks(response.data);
        } catch (error) {

            console.error('Error fetching Social:', error);
        }
    };

    return (
        <section class="container reach-out-section section-spacing flex-row">
            <div class="contact-texts">
                <div class="contact-intro mb-40">
                    <h1 class="mb-10">Contact Ajva Motors</h1>
                    <p class="mb-20 brand-motive">Connecting Excellence, Exceeding Expectations</p>
                    <p class="mb-40">Feel free to get in touch with us at Ajva Motors. We're here to answer your questions and
                        provide exceptional solutions. Your inquiries are important to us, and we're committed to delivering quality
                        service that goes above and beyond your expectations.</p>
                </div>
                <div class="contact-info mb-30">
                    <p class="mb-10"><strong>Address: </strong>State Highway,Nr.Teniwada Bridge,Behind Sirtaj Namkeen<br />At: Kotadi,Post:Chhapi,Ta:Vadgam Dist:
                        Banaskantha,Gujarat-India,385210
                    </p>
                    <p class="mb-10"><strong>Phone:</strong>  <a href="tel:+919925489951" style={{ color: "black", fontWeight: "normal" }}>
                        +91 992-548-9951
                    </a></p>
                    <p><strong>Email:</strong> <a href="mailto:ajvamotors@yahoo.in" style={{ color: "black", fontWeight: "normal" }}>
                        ajvamotors@yahoo.in
                    </a></p>
                </div>
                <div class="contact-socials">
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
                                <NavLink to={socialLinks.twitter_link} target="_blank" aria-label="twitter">
                                    <i class="fa-brands fa-linkedin-in"></i>
                                </NavLink>
                            </li>
                        )}
                    </ul>
                </div>
            </div>
            <div class="form-container">
                <h4 class="text-center mb-20">Contact Us</h4>
                <p class="text-center mb-30">
                    If You Require Additional Information, Please Complete The Form Below And Submit It. Our Team Will Be In Touch
                    With You Promptly.
                </p>
                <form method="POST" onSubmit={handleSubmit} >
                    <label for="name">Your Name:<span>*</span></label>
                    <input type="text" id="name" placeholder="Enter Your Name" name='name' value={addContact.name} onChange={handleChange} required />

                    <label for="email">Your Email:<span>*</span></label>
                    <input type="email" id="email" placeholder="Enter Your Email" name='email' value={addContact.email} onChange={handleChange} required />

                    <label for="mobile">Mobile No.:</label>
                    <input type="tel" id="mobile" placeholder="Enter Your Mobile" name='mobile_no' value={addContact.mobile_no} onChange={handleChange} />

                    <label for="message">Message:<span>*</span></label>
                    <textarea id="message" placeholder="Type Your Message Here..." name='message' value={addContact.message} onChange={handleChange} required></textarea>
                    <div class="text-center">
                        <button class="primary-btn" type="submit" style={{ marginTop: "20px" }}>Submit Information</button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default Contact
