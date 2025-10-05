import React, { useEffect, useState } from "react";
import axiosInstant from "../../../utils/axiosInstant";
import { NavLink, useLocation } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

const PartsView = () => {
    const location = useLocation();
    const productId = location?.state?.id;

    const [PartsData, setPartsData] = useState(null);
    const [proImages, setProImages] = useState([]);
    const [mainImage, setMainImage] = useState("");
    const [proSpecification, setProSpecification] = useState([]);
    const [activeTab, setActiveTab] = useState("description");

    useEffect(() => {
        if (productId) {
            fetchPartsProduct(productId);
            fetchProductSpecification(productId);
            fetchPartsProductImages(productId);
        }
    }, [productId]);

    const fetchPartsProduct = async (id) => {
        try {
            const res = await axiosInstant.get(`${API_URL}/getProductById/${id}`);
            setPartsData(res.data);
            setMainImage(`/upload/product/${res.data.p_thumbnail}`);
        } catch (err) {
            console.error("Error fetching product:", err);
        }
    };
    const fetchProductSpecification = async (id) => {
        try {
            const res = await axiosInstant.get(
                `${API_URL}/getProductSpecificationById/${id}`
            );
            setProSpecification(res.data);
        } catch (err) {
            console.error("Error fetching product:", err);
        }
    };

    const fetchPartsProductImages = async (id) => {
        try {
            const res = await axiosInstant.get(`${API_URL}/getProductImageById/${id}`);
            setProImages(res.data);
        } catch (err) {
            console.error("Error fetching product images:", err);
        }
    };

    if (!PartsData) return <div>Loading...</div>;

    return (
        <div className="container section-spacing">
            {/* Product Image and Info */}
            <div className="flex-row">
                <div className="product-image">
                    <img src={mainImage} alt={PartsData.p_title} />
                    <div className="more-images">
                        {[
                            `/upload/product/${PartsData.p_thumbnail}`,
                            ...proImages.map((img) => `/upload/product/${img.p_image}`),
                        ].map((imgPath, idx) => (
                            <img
                                key={idx}
                                src={imgPath}
                                alt={`Image ${idx}`}
                                onClick={() => setMainImage(imgPath)}
                                className={mainImage === imgPath ? "active-image" : ""}
                            />
                        ))}
                    </div>
                </div>

                <div className="product-info">
                    <h1 className="mb-20">{PartsData.p_title}</h1>
                    <div className="price mb-20">{PartsData.brand_name}</div>

                    <div
                        className="features mb-30"
                        dangerouslySetInnerHTML={{ __html: PartsData.p_short_desc }}
                    ></div>

                    <div className="buttons">
                        <button className="primary-btn">
                            <NavLink to="/contact">Get Quote</NavLink>
                        </button>
                        {PartsData.p_brochure && PartsData.p_brochure !== "null" && (
                            <button
                                className="secondary-btn"
                                onClick={() => window.open(`/upload/product/${PartsData.p_brochure}`, '_blank')}
                            >
                                Download Brochure
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Tabs Section */}
            <div className="tabs container section-spacing">
                <div className="tab-buttons mb-30">
                    <button
                        className={`tab-btn ${activeTab === "description" ? "active" : ""}`}
                        onClick={() => setActiveTab("description")}
                    >
                        Description
                    </button>
                    <button
                        className={`tab-btn ${activeTab === "specs" ? "active" : ""}`}
                        onClick={() => setActiveTab("specs")}
                    >
                        Specifications
                    </button>
                </div >

                <div className="tab-content">
                    {activeTab === "description" && (
                        <div id="description" className="tab-pane active">
                            <h3 className="mb-20">Product Description</h3>

                            {PartsData.p_long_desc ? (
                                <div
                                    className="product-description"
                                    dangerouslySetInnerHTML={{
                                        __html: PartsData.p_long_desc,
                                    }}
                                />
                            ) : (
                                <p>No description available.</p>
                            )}
                            
                            {PartsData.suitable_key && PartsData.suitable_value && (
                                <div style={{ margin: "50px 0px" }}>
                                    <h2 className="mb-20">Suitable For Make/Model</h2>
                                    <div className="specs-grid">
                                        {PartsData.suitable_key && PartsData.suitable_value ? (
                                            <div className="spec-item">
                                                <strong className="mb-10">{PartsData.suitable_key}</strong> {PartsData.suitable_value}
                                            </div>
                                        ) : (
                                            <p>No suitable make/model information available.</p>
                                        )}
                                    </div>
                                </div>
                            )}
                            
                            {PartsData.oem_key && PartsData.oem_value && (
                                <div style={{ margin: "50px 0px" }}>
                                    <h2 className="mb-20">OEM Part Numbers</h2>
                                    <div className="specs-grid">
                                        {PartsData.oem_key && PartsData.oem_value ? (
                                            <div className="spec-item">
                                                <strong className="mb-10">{PartsData.oem_key}</strong> {PartsData.oem_value}
                                            </div>
                                        ) : (
                                            <p>No OEM part number available.</p>
                                        )}
                                    </div>
                                </div>
                            )}

                        </div>
                    )}

                    {activeTab === "specs" && (
                        <div id="specs" className="tab-pane active">
                            <h3 className="mb-20">Specifications</h3>
                            {proSpecification.length > 0 ? (
                                <div className="specs-grid">
                                    {proSpecification.map((spec, index) => (
                                        <div key={index} className="spec-item">
                                            <strong className="mb-10">{spec.spe_key}</strong> {spec.spe_value}
                                            <span className="spec-value"></span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p>No specifications available.</p>
                            )}
                        </div>
                    )}

                </div>
            </div >
        </div >
    );
};

export default PartsView;
