import React from 'react';
import mahindra from '../../../assets/images/client/mahindra.png';
import eicher from '../../../assets/images/client/eicher.png';
import johndeere from '../../../assets/images/client/johndeere.png';
import swaraj from '../../../assets/images/client/swaraj.png';
import bharatbenz from '../../../assets/images/client/bharatbenz.png';
import hmt from '../../../assets/images/client/hmt.png';

const Brand = () => {
    const images = [
        { src: mahindra, alt: 'Mahindra' },
        { src: eicher, alt: 'Eicher' },
        { src: johndeere, alt: 'John Deere' },
        { src: swaraj, alt: 'Swaraj' },
        { src: bharatbenz, alt: 'Bharat Benz' },
        { src: hmt, alt: 'HMT' },
    ];

    return (
        <section className="container-fluid brand-section">
            <div className="container marquee-wrapper">
                {/* Render two marquee tracks for seamless infinite effect */}
                <ul className="marquee-track">
                    {images.map((image, index) => (
                        <li key={index}>
                            <img src={image.src} alt={image.alt} />
                        </li>
                    ))}
                </ul>
                {/* Duplicate track for infinite scroll */}
                <ul className="marquee-track" aria-hidden="true">
                    {images.map((image, index) => (
                        <li key={index}>
                            <img src={image.src} alt={image.alt} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Brand;
