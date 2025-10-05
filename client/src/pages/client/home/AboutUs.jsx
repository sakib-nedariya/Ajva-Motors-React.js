import React from 'react'
import About from '../../../assets/images/client/about-us-image.png';
import { NavLink } from 'react-router-dom';

const AboutUs = () => {
    return (
        <section className="container flex-row about-us-section section-spacing">
            <div className="about-image">
                <img src={About} alt="" />
            </div>
            <div className="about-texts">
                <h2 className="mb-20"><span>About</span><br />Ajva Motors</h2>
                <p className="mb-30">Ajva Motors takes pride in providing the best quality products to exceed the expectations of its customers and enables its valuable employees to take up new opportunities. We started with an objective to provide durable products and reliable services. Our commitment has not changed and we are slowly moving towards achieving our goal of being a world class manufacturer.</p>
                <button className="primary-btn"><NavLink to="/about">Learn More About Us</NavLink></button>
            </div>
        </section>
    )
}

export default AboutUs