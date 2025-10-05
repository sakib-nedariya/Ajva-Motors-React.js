import React from 'react'
import { NavLink } from 'react-router-dom'

const Cta = () => {
    return (
        <section className="container-fluid cta-section">
            <div className="container section-spacing flex-row">
                <h3>Crafting Parts to Your Exact Specifications.</h3>
                <button className="secondary-btn"><NavLink to="/contact">Inquiry Now</NavLink></button>
            </div>
        </section>
    )
}

export default Cta