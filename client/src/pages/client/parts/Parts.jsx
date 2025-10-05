import React, { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import axiosInstant from '../../../utils/axiosInstant';
import { Helmet } from 'react-helmet';

const API_URL = import.meta.env.VITE_API_URL;

const Parts = () => {
    const [brands, setBrands] = useState([]);
    console.log("brands", brands)
    const [modals, setModal] = useState([]);
    const [selectedBrand, setSelectedBrand] = useState('ALL');
    const [isBrandListOpen, setIsBrandListOpen] = useState(false);

    const navigate = useNavigate();
    const location = useLocation(); // To access navigation state

    const category = JSON.parse(localStorage.getItem("categoryData"));
    const categoryId = category?.id;

    useEffect(() => {
        if (!categoryId) {
            navigate('/');
            return;
        }

        // Check if selectedBrand is passed in navigation state
        const brandFromState = location.state?.selectedBrand;
        setSelectedBrand(brandFromState || 'ALL');

        fetchBrands(categoryId);
        fetchModal(categoryId);
    }, [categoryId, location.state, navigate]);

    const fetchBrands = async (id) => {
        try {
            const res = await axiosInstant.get(`${API_URL}/getBrandsBySubCategory/${id}`);
            setBrands(res.data);
        } catch (err) {
            console.error('Error fetching brands:', err);
        }
    };

    const fetchModal = async (id) => {
        try {
            const res = await axiosInstant.get(`${API_URL}/getCategoryBySubCategory/${id}`);
            setModal(res.data);
        } catch (err) {
            console.error('Error fetching modals:', err);
        }
    };

    const handleBrandSelect = (brandId) => {
        setSelectedBrand(brandId);
    };

    const toggleBrandList = () => {
        setIsBrandListOpen(!isBrandListOpen);
    };

    const filtered =
        selectedBrand === 'ALL' ? modals : modals.filter((p) => p.brand_id === selectedBrand);

    return (
        <>



            <section className="container section-spacing">
                <div className="catalog-section-heading mb-30">
                    <h1 className="mb-10">{category.c_name} catalogue</h1>
                    <p>Discover our premium selection of {category.c_name || 'tractor'} components – quality and reliability you can depend on.</p>
                </div>

                <div className="main-content">
                    <aside className="sidebar">
                        <h4 className="filter-toggle" onClick={toggleBrandList}>
                            Select {category.c_name}
                            <i className={`fa-solid ${isBrandListOpen ? 'fa-caret-up' : 'fa-caret-down'}`}></i>
                        </h4>

                        <div className={`brand-list ${isBrandListOpen ? 'open' : ''}`}>
                            <div className="brand-item mb-10">
                                <input
                                    type="checkbox"
                                    id="all"
                                    checked={selectedBrand === 'ALL'}
                                    onChange={() => handleBrandSelect('ALL')}
                                />
                                <label htmlFor="all">ALL</label>
                            </div>

                            {brands.map((brand) => (
                                <div className="brand-item mb-10" key={brand.id}>
                                    <input
                                        type="checkbox"
                                        id={`brand-${brand.id}`}
                                        checked={selectedBrand === brand.id}
                                        onChange={() => handleBrandSelect(brand.id)}
                                    />
                                    <label htmlFor={`brand-${brand.id}`}>{brand.b_name}</label>
                                    <img src={`/upload/brand/${brand.b_image}`} alt={brand.b_name || 'Brand'}
                                        style={{
                                            maxWidth: "40px",
                                            maxHeight: "27px"
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                    </aside>

                    <div className="products-section">
                        <div className="products-grid mb-30">
                            {filtered.length > 0 ? (
                                filtered.map((modal) => (
                                    <NavLink
                                        to={`/product/${modal.id}/${modal.c_title.toLowerCase().replace(/\s+/g, '-')}`} state={{ selectedBrand }}
                                        key={modal.id}
                                    >
                                        <div className="product-card">
                                            <img src={`/upload/category/${modal.c_image}`} alt={modal.c_title} />
                                            <p>{modal.c_title}</p>
                                        </div>
                                    </NavLink>
                                ))
                            ) : (
                                <p>No products found for this brand.</p>
                            )}
                        </div>
                    </div>
                </div>
            </section >
        </>
    );
};

export default Parts;