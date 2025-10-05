import React, { useEffect, useState } from "react";
import {
    NavLink,
    useParams,
    useLocation,
} from "react-router-dom";
import axiosInstant from "../../../utils/axiosInstant";

const API_URL = import.meta.env.VITE_API_URL;

const Breadcrumb = () => {
    const { id: modalParamId } = useParams();
    const location = useLocation();

    const modalId = modalParamId || location?.state?.modalId;
    const productId = location?.state?.id

    const [modalName, setModalName] = useState("");
    const [productTitle, setProductTitle] = useState("");

    const category = JSON.parse(localStorage.getItem("categoryData")) || {};
    const categoryName = category?.c_name || "Products";
    const categoryId = category?.id;

    useEffect(() => {
        if (modalId) {
            fetchModalName(modalId);
        }
        if (productId) {
            fetchProductTitle(productId);
        }
    }, [modalId, productId]);

    const fetchModalName = async (modalId) => {
        try {
            const response = await axiosInstant.get(
                `${API_URL}/getCategoryBySubCategory/${categoryId}`
            );
            const modal = response.data.find((m) => m.id === parseInt(modalId));
            if (modal) {
                setModalName(modal.c_title);
            }
        } catch (error) {
            console.error("Error fetching modal name:", error);
            setModalName("Model");
        }
    };

    const fetchProductTitle = async (productId) => {
        try {
            const response = await axiosInstant.get(
                `${API_URL}/getProductById/${productId}`
            );
            if (response.data) {
                setProductTitle(response.data.p_title);
            }
        } catch (error) {
            console.error("Error fetching product title:", error);
            setProductTitle("Product");
        }
    };

    const categoryNamePath = category.c_name.toLowerCase().replace(/\s+/g, "-");

    return (
        <div className="breadcrumb-section">
            <nav className="breadcrumb container" aria-label="Breadcrumb">
                <NavLink to="/">Home</NavLink>
                <span className="breadcrumb-separator">/</span>

                <NavLink to={`/${categoryNamePath}`}>{categoryName}</NavLink >

                {modalId && (
                    <>
                        <span className="breadcrumb-separator">/</span>
                        <NavLink
                            to={`/product/${modalId}`}
                            state={{
                                selectedBrand: location?.state?.selectedBrand || "ALL",
                                modalId,
                            }}
                        >
                            {modalName || "Model"}
                        </NavLink>
                    </>
                )}

                {productId && (
                    <>
                        <span className="breadcrumb-separator">/</span>
                        <NavLink
                            // to={`/partsView?id=${productId}`}
                            state={{
                                id: productId,
                                modalId,
                                selectedBrand: location?.state?.selectedBrand || "ALL",
                            }}
                        >
                            {productTitle || "Product"}
                        </NavLink>
                    </>
                )}
            </nav>
        </div >
    );
};

export default Breadcrumb;
