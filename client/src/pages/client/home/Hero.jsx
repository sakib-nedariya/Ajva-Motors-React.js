import React from 'react'
import hero from '../../../assets/images/client/hero-image.png';
import { NavLink } from 'react-router-dom';

const Hero = () => {
    return (
        <section>
            <div className="container flex-row section-spacing">
                <div className="hero-texts">
                    <h1 className="mb-20">Tailoring <span>Quality Parts to Your Specifications</span>, Trusted By A World of Customers.
                    </h1>
                    <p className="mb-30">Transforming visions into reality, Ajva Motors delivers quality and innovation worldwide.</p>
                    <button className="primary-btn"><NavLink to="/contact">Inquiry Now</NavLink></button>
                </div>
                <div className="hero-image">
                    <img src={hero} alt="Hero Image" />
                </div>
            </div>
        </section>
    )
}

export default Hero