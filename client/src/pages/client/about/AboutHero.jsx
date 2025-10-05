import React from 'react'
import aboutHero from '../../../assets/images/client/about-page-hero-section-image.png';

const AboutHero = () => {
    return (
        <section className="container section-spacing flex-row">
            <div className="about-hero-texts">
                <h1 className="mb-10">About Ajva Motors</h1>
                <p className="mb-20 brand-motive">Driving Excellence in Manufacturing</p>
                <p>At Ajva Motors, excellence is our foundation. We take immense pride in delivering the highest quality products
                    that consistently exceed our customers' expectations. Our journey began with a singular objective: to provide
                    durable and reliable components. This commitment remains unshaken as we gradually progress towards our vision of
                    becoming a world-class manufacturer.</p>
            </div>
            <div className="about-hero-image">
                <img src={aboutHero} alt="" />
            </div>
        </section>)
}

export default AboutHero