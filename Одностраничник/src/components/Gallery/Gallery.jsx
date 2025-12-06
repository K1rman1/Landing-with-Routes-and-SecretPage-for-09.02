import React from 'react';
import styles from './Gallery.module.css';

const Gallery = () => {
  const images = [
    { src: '/media/study lesson.png', alt: 'Занятие в студии' },
    { src: '/media/concert.jpg', alt: 'Концерт учеников' },
    { src: '/media/certificate.jpeg', alt: 'Сертификат' }
  ];

  return (
    <section id="gallery" className="section">
      <div className="container">
        <h2>Галерея</h2>
        <div className={styles.galleryGrid}>
          {images.map((image, index) => (
            <img 
              key={index}
              src={image.src} 
              alt={image.alt} 
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
