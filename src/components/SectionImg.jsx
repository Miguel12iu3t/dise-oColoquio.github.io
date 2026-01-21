import React from 'react';

function SectionImg({ title = '', images = [], circle = false, id = '' }) {
  return (
    <section id={id} className="section">
      {title && <h2 className="section-title">{title}</h2>}

      <div className="image-container">
        {images.map((image, index) => (
          <div key={index} className="image-item">
            {image.src && (
              <img
                src={image.src}
                alt={image.label || `Image ${index + 1}`}
                className={`${circle ? 'rounded-full' : ''}`}
              />
            )}
            {image.label && <p className="image-label">{image.label}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export default SectionImg;