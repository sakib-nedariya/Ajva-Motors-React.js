import React, { useEffect, useState } from "react";
import { Edit, Plus } from "lucide-react";
import { NavLink } from "react-router-dom";
import axiosInstant from "../../../utils/axiosInstant";
import { toast } from 'react-toastify';


const API_URL = import.meta.env.VITE_API_URL;

const Setting = () => {
    const tabs = ["General", "Social Media"];
    const [activeTabIndex, setActiveTabIndex] = useState(0);
    const [generalData, setGeneralData] = useState([])
    const [socialData, setSocialData] = useState([])

    useEffect(() => {
        fetchBrandById()
        fetchSocialById()
    }, [])
    const fetchBrandById = async () => {
        try {
            const res = await axiosInstant.get(`${API_URL}/getGeneralById/${1}`);
            setGeneralData(res.data);

        } catch (error) {
            console.error("Error fetching brand:", error);
        }
    };

    const fetchSocialById = async () => {
        try {
            const res = await axiosInstant.get(`${API_URL}/getSocialById/${1}`);
            setSocialData(res.data);

        } catch (error) {
            console.error("Error fetching brand:", error);
        }
    };

    const handleTabClick = (index) => {
        setActiveTabIndex(index);
    };

    return (
        <div className="add_brand_container">
            <div className="brand_header">
                <h1 className="brand_title">Setting</h1>
                <NavLink to={'/admin/edit-setting'}>
                    <button
                        className="add_brand_btn"
                    >
                        <Edit size={16} />
                        Edit Setting
                    </button>
                </NavLink>
            </div>

            <div className="form_container">
                <div className="form_tabs">
                    {tabs.map((tab, index) => (
                        <button
                            key={tab}
                            className={`form_tab ${activeTabIndex === index ? "active" : ""}`}
                            onClick={() => handleTabClick(index)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="form_content">
                    {activeTabIndex === 0 && (
                        <div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Email
                                    </label>
                                    {generalData && (
                                        <input
                                            type="text"
                                            value={generalData.email}
                                            className="form_input"
                                        />
                                    )}
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Contact Number:-
                                    </label>
                                    {generalData && (
                                        <input
                                            type="text"
                                            value={generalData.contact_number}
                                            className="form_input"
                                        />
                                    )}
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Favicon
                                    </label>
                                    <img src={`/upload/setting/${generalData.favicon}`}
                                        style={{ width: "80px", height: "80px" }}
                                    />
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Logo
                                    </label>
                                    <img src={`/upload/setting/${generalData.logo}`}
                                        style={{ width: "80px", height: "80px" }}
                                    />
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Password
                                    </label>
                                    {generalData && (
                                        <input
                                            type="text"
                                            value={generalData.password}
                                            className="form_input"
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTabIndex === 1 && (
                        <div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Whatsapp
                                    </label>
                                    {socialData && (
                                        <input
                                            type="text"
                                            value={socialData.whatsapp_link}
                                            className="form_input"
                                        />
                                    )}
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Facebook:-
                                    </label>
                                    {socialData && (
                                        <input
                                            type="text"
                                            value={socialData.facebook_link}
                                            className="form_input"
                                        />
                                    )}
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Instagram
                                    </label>
                                    {socialData && (
                                        <input
                                            type="text"
                                            value={socialData.instagram_link}
                                            className="form_input"
                                        />
                                    )}
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Twitter
                                    </label>
                                    {socialData && (
                                        <input
                                            type="text"
                                            value={socialData.twitter_link}
                                            className="form_input"
                                        />
                                    )}
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Youtube
                                    </label>
                                    {socialData && (
                                        <input
                                            type="text"
                                            value={socialData.youtube_link}
                                            className="form_input"
                                        />
                                    )}
                                </div>
                            </div>

                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Linkedin
                                    </label>
                                    {socialData && (
                                        <input
                                            type="text"
                                            value={socialData.linkedin_link}
                                            className="form_input"
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Setting;
