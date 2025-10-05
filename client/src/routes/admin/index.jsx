import React from 'react'
import BrandRoute from './brand/BrandRoute'
import DashboardRoute from './dashboard/DashboardRoute'
import ProductRoute from './product/ProductRoute'
import CategoryRoutes from './category/CategoryRoute'
import SettingRoute from './setting/SettinngRoute'
import LoginRoute from './login/LoginRoute'
import ContactRoute from './contact/ContactRoute'
import BlogCategoryRoute from './blogCategory/BlogCategoryRoute'
import BlogRoute from './blog/BlogRoute'
import GalleryRoute from './gallery/GalleryRoute'
import TestimonialRoute from './testimonial/TestimonialRoute'

const index = () => {
    return (
        <>
            <LoginRoute />
            <DashboardRoute />
            <BrandRoute />
            <CategoryRoutes />
            <ProductRoute />
            <BlogCategoryRoute />
            <BlogRoute />
            <TestimonialRoute />
            <GalleryRoute />
            <ContactRoute />
            <SettingRoute />
        </>
    )
}

export default index