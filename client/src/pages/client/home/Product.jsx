import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom'; // Import useLocation
import axiosInstant from '../../../utils/axiosInstant';
import swaraj from '../../../assets/images/client/swaraj-tractor.png';
import { toast } from 'react-toastify';

const API_URL = import.meta.env.VITE_API_URL;

const Product = () => {
    const [products, setProducts] = useState([]);
    const [activeTab, setActiveTab] = useState('tractor');
    const [category, setCategory] = useState(null);
    const location = useLocation();

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem("categoryData"));
        if (stored?.id) {
            const tab = stored.c_name.toLowerCase().includes('tractor') ? 'tractor' : 'truck';
            setActiveTab(tab);
            setCategory(stored);
            fetchProduct(stored.id);
        } else {
            handleTabClick('tractor');
        }
    }, [location]);

    const handleTabClick = async (type) => {
        try {
            const categoryName = type === 'tractor' ? "Tractor Parts" : "Truck Parts";
            const response = await axiosInstant.get(`${API_URL}/getCategoryByName/${categoryName.toLowerCase()}`);
            const fetchedCategory = response.data;

            localStorage.setItem("categoryData", JSON.stringify(fetchedCategory));
            setCategory(fetchedCategory);
            setActiveTab(type);
            fetchProduct(fetchedCategory.id);
        } catch (error) {
            toast.error("Error fetching category!");
            console.error("Error:", error);
        }
    };

    const fetchProduct = async (categoryId) => {
        try {
            const res = await axiosInstant.get(`${API_URL}/getCategoryBySubCategory/${categoryId}`);
            setProducts(res.data.slice(0, 4)); // Limit to 4 items
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    return (
        <section className="product-section section-spacing">
            <div className="container">
                <div className="flex-row mb-40">
                    <div className="product-intro">
                        <h3 className="mb-10">{category?.c_name || "Parts & Accessories"}</h3>
                        <p>Discover excellence in every component we craft.</p>
                    </div>
                    <div className="product-tabs">
                        <a
                            href=""
                            className={activeTab === 'tractor' ? 'active' : ''}
                            onClick={(e) => {
                                e.preventDefault();
                                handleTabClick('tractor');
                            }}
                        >
                            Tractor Parts
                        </a>
                        <span>|</span>
                        <a
                            href="#"
                            className={activeTab === 'truck' ? 'active' : ''}
                            onClick={(e) => {
                                e.preventDefault();
                                handleTabClick('truck');
                            }}
                        >
                            Truck Parts
                        </a>
                    </div>
                </div>

                <div className="tractor-models text-center">
                    {products.length > 0 ? (
                        products.map((item, index) => (
                            <NavLink
                                to={`/product/${item.id}/${item.c_title.toLowerCase().replace(/\s+/g, '-')}`}
                                key={index}
                                state={{ selectedBrand: item.brand_id || 'ALL' }}
                            >
                                <div>
                                    <img
                                        className="mb-20"
                                        src={
                                            item.c_image
                                                ? `/upload/category/${item.c_image}`
                                                : swaraj
                                        }
                                        alt={item.c_title}
                                    />
                                    <h4>{item.c_title}</h4>
                                </div>
                            </NavLink>
                        ))
                    ) : (
                        <p>No parts found for {activeTab}.</p>
                    )}
                </div>
            </div>
        </section >
    );
};

export default Product;
