import React, { useEffect, useState } from 'react';
import { NavLink, useParams, useNavigate, useLocation } from 'react-router-dom';
import axiosInstant from '../../../utils/axiosInstant';

const API_URL = import.meta.env.VITE_API_URL;

const Modal = () => {
    const { id, slug } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    // State variables
    const [modalData, setModalData] = useState([]);
    const [brands, setBrands] = useState([]);
    const [modals, setModals] = useState([]);
    const [selectedBrand, setSelectedBrand] = useState('ALL');
    const [isBrandListOpen, setIsBrandListOpen] = useState(false);

    let category;
    try {
        const storedData = localStorage.getItem("categoryData");
        if (storedData) {
            category = JSON.parse(storedData);
        } else {
            throw new Error("No category data found in localStorage");
        }
    } catch (error) {
        console.error('Error retrieving category data:', error);
        navigate('/');
        return null;
    }

    const categoryId = category?.id;

    useEffect(() => {
        if (!categoryId) {
            navigate('/');
            return;
        }

        // Set selectedBrand from location.state or fallback to 'ALL'
        const brandFromState = location.state?.selectedBrand;
        setSelectedBrand(brandFromState || 'ALL');

        fetchBrands(categoryId);
        fetchModals(categoryId);
    }, [categoryId, location.state, navigate]);

    // Fetch product data when modal ID changes
    useEffect(() => {
        if (id) {
            fetchModalProduct(id);
        }
    }, [id]);

    // Fetch brands by subcategory ID
    const fetchBrands = async (id) => {
        try {
            const res = await axiosInstant.get(`${API_URL}/getBrandsBySubCategory/${id}`);
            setBrands(res.data);
        } catch (err) {
            console.error('Error fetching brands:', err);
        }
    };

    // Fetch modals by subcategory ID
    const fetchModals = async (id) => {
        try {
            const res = await axiosInstant.get(`${API_URL}/getCategoryBySubCategory/${id}`);
            setModals(res.data);
        } catch (err) {
            console.error('Error fetching modals:', err);
        }
    };

    // Fetch products for a specific modal ID
    const fetchModalProduct = async (id) => {
        try {
            const response = await axiosInstant.get(`${API_URL}/getProductByModalId/${id}`);
            setModalData(response.data);
        } catch (error) {
            console.error('Error fetching parts:', error);
        }
    };

    // Handle brand selection and navigation
    const handleBrandSelect = (brandId) => {
        if (category && category.c_name) {
            const categorySlug = category.c_name.toLowerCase().replace(/\s+/g, '-');
            const path = `/${categorySlug}`; // e.g., /tractor-parts
            navigate(path, { state: { selectedBrand: brandId } });
        } else {
            console.error('Category name is missing');
            navigate('/');
        }
    };
    // Toggle brand list dropdown
    const toggleBrandList = () => {
        setIsBrandListOpen(!isBrandListOpen);
    };

    // Filter modals based on selected brand
    const filtered = selectedBrand === 'ALL'
        ? modals
        : modals.filter((p) => p.brand_id === selectedBrand);

    return (
        <section className="container section-spacing">
            {/* Header */}
            <div className="catalog-section-heading mb-60">
                <h1 className="mb-10">{category.c_name || 'catalogue'}</h1>
                <p>Discover our premium selection of {category?.c_name || 'tractor'} components – quality and reliability you can depend on.</p>
            </div>

            {/* Main Content */}
            <div className="main-content">
                {/* Sidebar with Brand Filters */}
                <aside className="sidebar">
                    <h4 className="filter-toggle" onClick={toggleBrandList}>
                        Select {category.c_name || 'Category'}
                        <i className={`fa-solid ${isBrandListOpen ? 'fa-caret-up' : 'fa-caret-down'}`}></i>
                    </h4>
                    <div className={`brand-list ${isBrandListOpen ? 'open' : ''}`}>
                        {/* "ALL" option */}
                        <div className="brand-item mb-10">
                            <input
                                type="checkbox"
                                id="all"
                                checked={selectedBrand === 'ALL'}
                                onChange={() => handleBrandSelect('ALL')}
                            />
                            <label htmlFor="all">ALL</label>
                        </div>
                        {/* Brand list */}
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

                {/* Products Section */}
                <div className="products-section">
                    {/* Category/Modals Grid */}
                    <div className="product-sorting" style={{ marginBottom: '30px' }}>
                        <div className="product-category">
                            <h4 className="mb-10">Browse by Category</h4>
                                <div className="category-grid" id="tabs">
                                    {filtered.length > 0 ? (
                                        filtered.map((modal) => (
                                            <NavLink
                                                to={`/product/${modal.id}/${modal.c_title.toLowerCase().replace(/\s+/g, '-')}`} key={modal.id}
                                                state={{ selectedBrand }}
                                            >
                                                <div className="category-card">
                                                    <img
                                                        className="category-visual"
                                                        src={`/upload/category/${modal.c_image}`}
                                                        alt={modal.c_title}
                                                    />
                                                    <a>{modal.c_title}</a>
                                                </div>
                                            </NavLink>
                                        ))
                                    ) : (
                                        <p>No products found for this brand.</p>
                                    )}
                                </div>
                        </div>
                    </div>

                    {/* Products Grid */}
                    <div className="products-grid mb-30">
                        {modalData.length > 0 ? (
                            modalData.map((product) => (
                                <NavLink to={`/productView`} state={{ id: product.id, modalId: id }} key={product.id}>
                                    <div className="product-card">
                                        <img
                                            src={`/upload/product/${product.p_thumbnail}`}
                                            alt={product.p_title}
                                        />
                                        <p>{product.p_title}</p>
                                    </div>
                                </NavLink>
                            ))
                        ) : (
                            <p>No parts found for this modal.</p>
                        )}
                    </div>
                </div>
            </div>
        </section >
    );
};

export default Modal;