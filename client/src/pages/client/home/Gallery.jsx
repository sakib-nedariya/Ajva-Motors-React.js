import React, { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/thumbnails.css';

import gallery1 from '../../../assets/images/client/gallery-1.png';                                  
import gallery2 from '../../../assets/images/client/gallery-2.png';
import gallery3 from '../../../assets/images/client/gallery-3.png';
import gallery4 from '../../../assets/images/client/gallery-4.png';

const images = [
    { src: gallery1 },
    { src: gallery2 },
    { src: gallery3 },
    { src: gallery4 },
];

const Gallery = () => {
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);

    return (
        <section className="container section-spacing">
            <div className="text-center">
                <h3 className="mb-20">Explore Our Craftsmanship</h3>
                <p className="mb-50">
                    Discover a visual journey showcasing our precision and quality in every component.
                </p>
            </div>

            <div className="images-grid mb-50">
                {images.map((img, i) => (
                    <img
                        key={i}
                        src={img.src}
                        alt={`gallery-${i}`}
                        onClick={() => {
                            setIndex(i);
                            setOpen(true);
                        }}
                    />
                ))}
            </div>

            <Lightbox
                open={open}
                close={() => setOpen(false)}
                slides={images}
                index={index}
                on={{ view: ({ index }) => setIndex(index) }}
                plugins={[Zoom, Thumbnails]}
            />
        </section>
    );
};

export default Gallery;
