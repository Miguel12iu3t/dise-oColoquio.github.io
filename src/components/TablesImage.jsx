import React from 'react';

function TableImage({ images, circle = false }) {
  if (!images || images.length === 0) {
    return <div className="table-image-placeholder"></div>;
  }

  return (
    <div className="table-image-container">
      {images.map((image, index) => (
        <img
          key={index}
          src={image.src}
          alt={image.label || 'Imagen'}
          className={circle ? 'circle-image' : 'regular-image'}
        />
      ))}
    </div>
  );
}

export default TableImage;