import React, { useEffect, useState } from 'react';
import { Save, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axiosInstant from '../../../utils/axiosInstant';
import { toast } from 'react-toastify';


const API_URL = import.meta.env.VITE_API_URL;
const BASE_IMAGE_URL = '/upload/setting/'; // Verify backend file serving path

const EditSetting = () => {
    const tabs = ["General", "Social Media", "SEO"];
    const [activeTabIndex, setActiveTabIndex] = useState(0);
    const [subActiveTab, setSubActiveTab] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [newTabTitle, setNewTabTitle] = useState({ title: "" });
    const [showTab, setShowTab] = useState([]);

    // State for form data
    const [generalData, setGeneralData] = useState({
        email: "",
        contact_number: "",
        favicon: "",
        logo: "",
        password: "",
        username: "",
    });

    // State for social media links
    const [socialData, setSocialData] = useState({
        whatsapp_link: "",
        facebook_link: "",
        instagram_link: "",
        twitter_link: "",
        youtube_link: "",
        linkedin_link: "",
    });
    // State for SEO data
    const [seoData, setSeoData] = useState({
        page_title: "",
        page_keyword: [],
        page_desc: "",
        page_canonical: "",
    });
    const navigate = useNavigate();

    // Fetch General settings
    const fetchGeneraldById = async () => {
        try {
            const res = await axiosInstant.get(`${API_URL}/getGeneralById/1`);
            setGeneralData({
                email: res.data.email || "",
                username: res.data.username || "",
                contact_number: res.data.contact_number || "",
                password: res.data.password || "",
                favicon: res.data.favicon || "",
                logo: res.data.logo || "",
            });
        } catch (error) {
            console.error("Error fetching general settings:", error);
            toast.error("Failed to fetch general settings. Please try again.");
        }
    };

    // Fetch Social settings
    const fetchSocialById = async () => {
        try {
            const res = await axiosInstant.get(`${API_URL}/getSocialById/1`);
            setSocialData({
                whatsapp_link: res.data.whatsapp_link || "",
                facebook_link: res.data.facebook_link || "",
                instagram_link: res.data.instagram_link || "",
                twitter_link: res.data.twitter_link || "",
                youtube_link: res.data.youtube_link || "",
                linkedin_link: res.data.linkedin_link || "",
            });
        } catch (error) {
            console.error("Error fetching social settings:", error);
            toast.error("Failed to fetch social settings. Please try again.");
        }
    };

    // Fetch SEO pages
    const fetchShowTab = async () => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getSeoPages`);
            setShowTab(response.data);
        } catch (error) {
            toast.error('Error fetching pages:', error);
        }
    };

    // Fetch SEO data for active sub-tab
    const fetchSeoData = async () => {
        if (showTab[subActiveTab]) {
            const pageId = showTab[subActiveTab].id;
            try {
                const response = await axiosInstant.get(`${API_URL}/getSeoData`, { params: { page_id: pageId } });
                setSeoData({
                    ...response.data,
                    page_keyword: Array.isArray(response.data.page_keyword) ? response.data.page_keyword : [],
                });
            } catch (error) {
                toast.error('Error fetching SEO data:', error);
                setSeoData({
                    page_title: "",
                    page_keyword: [],
                    page_desc: "",
                    page_canonical: "",
                });
            }
        }
    };

    // Initial fetches
    useEffect(() => {
        fetchGeneraldById();
        fetchSocialById();
        fetchShowTab();
    }, []);

    // Fetch SEO data when the active tab is SEO and sub-active tab is valid
    useEffect(() => {
        // Check if the active tab is SEO and the sub-active tab is valid
        if (activeTabIndex === 2 && showTab[subActiveTab]) {
            fetchSeoData();
        }
    }, [subActiveTab, activeTabIndex, showTab]);

    // Handle input changes
    const handleGeneralChange = (e) => {
        const { name, value } = e.target;
        setGeneralData((prev) => ({ ...prev, [name]: value }));
    };

    // Handle social media input changes
    const handleSocialChange = (e) => {
        const { name, value } = e.target;
        setSocialData((prev) => ({ ...prev, [name]: value }));
    };

    // Handle file input changes
    const handleFileChange = (e) => {
        const { name, files } = e.target;
        if (files[0]) {
            setGeneralData((prev) => ({ ...prev, [name]: files[0] }));
        }
    };

    // Handle new tab title input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewTabTitle((prev) => ({ ...prev, [name]: value }));
    };

    // Handle SEO input changes
    const handleInputSeoChange = (e) => {
        const { name, value } = e.target;
        setSeoData((prev) => ({ ...prev, [name]: value }));
    };

    // Handle adding new keywords or meta tags
    const handleMetaInputChange = (e) => {
        e.preventDefault();
        const { name, value } = e.target;
        if (value && !seoData[name].includes(value)) {
            setSeoData((prevData) => ({
                ...prevData,
                [name]: [...prevData[name], value],
            }));
        }
        e.target.value = "";
    };

    const handleRemoveItem = (name, value) => {
        setSeoData((prevData) => ({
            ...prevData,
            [name]: prevData[name].filter((item) => item !== value),
        }));
    };

    // Handle form submissions
    const handleGeneralSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission
        try {
            const formData = new FormData();
            formData.append("email", generalData.email);
            formData.append("contact_number", generalData.contact_number);
            formData.append("username", generalData.username);
            if (generalData.password) {
                formData.append("password", generalData.password);
            }
            if (generalData.favicon instanceof File) {
                formData.append("favicon", generalData.favicon);
            }
            if (generalData.logo instanceof File) {
                formData.append("logo", generalData.logo);
            }

            // Send current image paths if no new files are selected
            formData.append("currentLogo", typeof generalData.logo === "string" ? generalData.logo : "");
            formData.append("currentFavicon", typeof generalData.favicon === "string" ? generalData.favicon : "");
            await axiosInstant.put(`${API_URL}/updateGeneral/1`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setActiveTabIndex(1)

            toast.success("General settings updated successfully!");
            // navigate("/admin/setting");
        } catch (error) {
            console.error("Error updating general settings:", error);
            toast.error("Failed to update general settings. Please try again.");
        }
    };

    // Handle social media form submission
    const handleSocialSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission
        try {
            const socialFormData = {
                facebook_link: socialData.facebook_link,
                twitter_link: socialData.twitter_link,
                instagram_link: socialData.instagram_link,
                linkedin_link: socialData.linkedin_link,
                youtube_link: socialData.youtube_link,
                whatsapp_link: socialData.whatsapp_link,
            };
            await axiosInstant.put(`${API_URL}/updateSocial/1`, socialFormData, {
                headers: { "Content-Type": "application/json" },
            });
            setActiveTabIndex(2)
            toast.success("Social media settings updated successfully!");
            // navigate("/admin/setting");
        } catch (error) {
            console.error("Error updating social settings:", error);
            toast.error("Failed to update social settings. Please try again.");
        }
    };

    // Handle SEO form submission
    const handleSeoSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission
        try {
            await axiosInstant.post(`${API_URL}/updateSeoData`, JSON.stringify(seoData), {
                headers: { "Content-Type": "application/json" },
            });

            toast.success("SEO data updated successfully");
            navigate("/admin/setting");
        } catch (err) {
            console.error("Error updating SEO data:", err);
            toast.error("Error updating SEO data");
        }
    };

    // Handle adding a new SEO tab
    const handleSaveModal = async (e) => {
        e.preventDefault();
        try {
            await axiosInstant.post(`${API_URL}/addSeoPages`, newTabTitle, {
                headers: { "Content-Type": "application/json" },
            });
            setNewTabTitle({ title: "" });
            setShowModal(false);
            fetchShowTab();
        } catch (err) {
            console.error("Error adding page:", err);
            toast.error("Error adding page");
        }
    };

    // Handle tab clicks
    const handleTabClick = (index) => {
        setActiveTabIndex(index);
        if (index === 2) {
            setSubActiveTab(0); // Reset to first sub-tab when switching to SEO
        }
    };

    // Handle adding a new SEO tab
    const handleAddTab = () => {
        setShowModal(true);
    };

    // Handle modal cancel
    const handleCancelModal = () => {
        setNewTabTitle({ title: "" });
        setShowModal(false);
    };

    // Handle image loading errors
    const handleImageError = (e, type) => {
        console.error(`Error loading ${type} image:`, e.target.src);
        e.target.style.display = "none"; // Hide broken image
    };

    return (
        <div className="add_brand_container">
            <div className="brand_header">
                <h1 className="brand_title">Edit Setting</h1>
            </div>

            <div className="form_container">
                <div className="form_tabs">
                    {tabs.map((tab, index) => (
                        <button
                            key={index}
                            className={`form_tab ${activeTabIndex === index ? "active" : ""}`}
                            onClick={() => handleTabClick(index)}
                        >
                            {tab}
                        </button>
                    ))}
                    <button
                        style={{ marginLeft: 'auto' }}
                        className={`form_tab ${activeTabIndex === 2 ? "active-class" : "inactive-class"}`}
                        onClick={handleAddTab}
                    >
                        Add New SEO Tab
                    </button>
                </div>

                <div className="form_content">
                    {/*general tab */}
                    {activeTabIndex === 0 && (
                        <form onSubmit={handleGeneralSubmit}>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={generalData.email}
                                        onChange={handleGeneralChange}
                                        className="form_input"

                                    />
                                </div>
                            </div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Username
                                    </label>
                                    <input
                                        type="text"
                                        name="username"
                                        value={generalData.username}
                                        onChange={handleGeneralChange}
                                        className="form_input"

                                    />
                                </div>
                            </div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Contact Number
                                    </label>
                                    <input
                                        type="tel"
                                        name="contact_number"
                                        value={generalData.contact_number}
                                        onChange={handleGeneralChange}
                                        className="form_input"

                                    />
                                </div>
                            </div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">Favicon</label>
                                    <div className="file_upload_container">
                                        <input
                                            type="file"
                                            id="favicon_image"
                                            name="favicon"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            className="file_upload_input"
                                        />
                                        <label htmlFor="favicon_image" className="file_upload_button">
                                            Choose File
                                        </label>
                                        <span className="file_upload_text">
                                            {generalData.favicon instanceof File
                                                ? generalData.favicon.name
                                                : generalData.favicon || "No file chosen"}
                                        </span>
                                    </div>
                                    {generalData.favicon && typeof generalData.favicon === "string" && (
                                        <div className="current-image-preview">
                                            <small>Current Favicon: {generalData.favicon}</small>
                                            <img
                                                src={`${BASE_IMAGE_URL}${generalData.favicon}`}
                                                alt="Current favicon"
                                                style={{ maxWidth: "40px", display: "block", marginTop: "10px" }}
                                                onError={(e) => handleImageError(e, "favicon")}
                                                onClick={(e) => e.preventDefault()}
                                            />
                                        </div>
                                    )}
                                    {generalData.favicon instanceof File && (
                                        <div className="current-image-preview">
                                            <small>New Favicon Preview</small>
                                            <img
                                                src={URL.createObjectURL(generalData.favicon)}
                                                alt="Favicon Preview"
                                                style={{ maxWidth: "40px", display: "block", marginTop: "10px" }}
                                                onClick={(e) => e.preventDefault()}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">Logo</label>
                                    <div className="file_upload_container">
                                        <input
                                            type="file"
                                            id="logo_image"
                                            name="logo"
                                            accept="image/*"
                                            onChange={handleFileChange}
                                            className="file_upload_input"
                                        />
                                        <label htmlFor="logo_image" className="file_upload_button">
                                            Choose File
                                        </label>
                                        <span className="file_upload_text">
                                            {generalData.logo instanceof File
                                                ? generalData.logo.name
                                                : generalData.logo || "No file chosen"}
                                        </span>
                                    </div>
                                    {generalData.logo && typeof generalData.logo === "string" && (
                                        <div className="current-image-preview">
                                            <small>Current Logo: {generalData.logo}</small>
                                            <img
                                                src={`${BASE_IMAGE_URL}${generalData.logo}`}
                                                alt="Current logo"
                                                style={{ maxWidth: "40px", display: "block", marginTop: "10px" }}
                                                onError={(e) => handleImageError(e, "logo")}
                                                onClick={(e) => e.preventDefault()}
                                            />
                                        </div>
                                    )}
                                    {generalData.logo instanceof File && (
                                        <div className="current-image-preview">
                                            <small>New Logo Preview</small>
                                            <img
                                                src={URL.createObjectURL(generalData.logo)}
                                                alt="Logo Preview"
                                                style={{ maxWidth: "40px", display: "block", marginTop: "10px" }}
                                                onClick={(e) => e.preventDefault()}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={generalData.password}
                                        onChange={handleGeneralChange}
                                        className="form_input"
                                    />
                                </div>
                            </div>
                            <div className="form_actions">
                                <button type="submit" className="btn_save">
                                    <Save size={16} /> Save
                                </button>
                                <button type="button" className="btn_cancel" onClick={() => navigate("/admin/setting")}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}
                    {/*social media  tab */}
                    {activeTabIndex === 1 && (
                        <form onSubmit={handleSocialSubmit}>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Whatsapp
                                    </label>
                                    <input
                                        type="url"
                                        name="whatsapp_link"
                                        value={socialData.whatsapp_link}
                                        onChange={handleSocialChange}
                                        className="form_input"

                                    />
                                </div>
                            </div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Facebook
                                    </label>
                                    <input
                                        type="url"
                                        name="facebook_link"
                                        value={socialData.facebook_link}
                                        onChange={handleSocialChange}
                                        className="form_input"

                                    />
                                </div>
                            </div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Instagram
                                    </label>
                                    <input
                                        type="url"
                                        name="instagram_link"
                                        value={socialData.instagram_link}
                                        onChange={handleSocialChange}
                                        className="form_input"

                                    />
                                </div>
                            </div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Twitter
                                    </label>
                                    <input
                                        type="url"
                                        name="twitter_link"
                                        value={socialData.twitter_link}
                                        onChange={handleSocialChange}
                                        className="form_input"

                                    />
                                </div>
                            </div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Youtube
                                    </label>
                                    <input
                                        type="url"
                                        name="youtube_link"
                                        value={socialData.youtube_link}
                                        onChange={handleSocialChange}
                                        className="form_input"

                                    />
                                </div>
                            </div>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Linkedin
                                    </label>
                                    <input
                                        type="url"
                                        name="linkedin_link"
                                        value={socialData.linkedin_link}
                                        onChange={handleSocialChange}
                                        className="form_input"

                                    />
                                </div>
                            </div>
                            <div className="form_actions">
                                <button type="submit" className="btn_save">
                                    <Save size={16} /> Save
                                </button>
                                <button type="button" className="btn_cancel" onClick={() => navigate("/admin/setting")}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}

                    {/*seo tab */}
                    {activeTabIndex === 2 && (
                        <form onSubmit={handleSeoSubmit}>
                            <div className="seo_sub_tabs">
                                {showTab.map((tab, index) => (
                                    <button
                                        key={tab.id}
                                        className={`seo_sub_tab ${subActiveTab === index ? "active" : ""}`}
                                        onClick={() => setSubActiveTab(index)}
                                        type="button"
                                    >
                                        {tab.title}
                                    </button>
                                ))}
                            </div>
                            {showTab[subActiveTab] && seoData && (
                                <div>
                                    <div className="form_row">
                                        <div className="form_group full_width">
                                            <label className="form_label">
                                                Page Title
                                            </label>
                                            <input
                                                type="text"
                                                name="page_title"
                                                value={seoData.page_title || ""}
                                                onChange={handleInputSeoChange}
                                                className="form_input"
                                            />
                                        </div>
                                    </div>
                                    <div className="form_row">
                                        <div className="form_group full_width">
                                            <label className="form_label">
                                                Page Keyword
                                            </label>
                                            <input
                                                type="text"
                                                name="page_keyword"
                                                onKeyDown={(e) => e.key === "Enter" && handleMetaInputChange(e)}
                                                className="form_input"
                                            />
                                        </div>
                                    </div>
                                    <div className="selected_items">
                                        <ul>
                                            {Array.isArray(seoData.page_keyword) && seoData.page_keyword.length > 0 ? (
                                                seoData.page_keyword.map((tag, index) => (
                                                    <li key={index}>
                                                        <div>{tag}</div>
                                                        <button
                                                            onClick={() => handleRemoveItem("page_keyword", tag)}
                                                            aria-label={`Remove ${tag}`}
                                                            type="button"
                                                        >
                                                            <X size={14} />
                                                        </button>
                                                    </li>
                                                ))
                                            ) : (
                                                <li>No keywords available</li>
                                            )}
                                        </ul>
                                    </div>
                                    <div className="form_row">
                                        <div className="form_group full_width">
                                            <label className="form_label">
                                                Page Description
                                            </label>
                                            <input
                                                type="text"
                                                name="page_desc"
                                                value={seoData.page_desc || ""}
                                                onChange={handleInputSeoChange}
                                                className="form_input"
                                            />
                                        </div>
                                    </div>
                                    <div className="form_row">
                                        <div className="form_group full_width">
                                            <label className="form_label">
                                                Page Canonical
                                            </label>
                                            <input
                                                type="text"
                                                name="page_canonical"
                                                value={seoData.page_canonical || ""}
                                                onChange={handleInputSeoChange}
                                                className="form_input"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div className="form_actions">
                                <button type="submit" className="btn_save">
                                    <Save size={16} /> Save
                                </button>
                                <button type="button" className="btn_cancel" onClick={() => navigate("/admin/setting")}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>

            {/*add seo tab modal */}
            {showModal && (
                <div className="modal_overlay">
                    <div className="modal_content">
                        <h3>Add New SEO Tab</h3>
                        <form onSubmit={handleSaveModal}>
                            <div className="form_row">
                                <div className="form_group full_width">
                                    <label className="form_label">
                                        Title
                                    </label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={newTabTitle.title}
                                        onChange={handleInputChange}
                                        placeholder="Enter title"
                                        className="form_input"
                                    />
                                </div>
                            </div>
                            <div className="modal_actions">
                                <button type="submit" className="btn_save">Save</button>
                                <button type="button" className="btn_cancel" onClick={handleCancelModal}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EditSetting;