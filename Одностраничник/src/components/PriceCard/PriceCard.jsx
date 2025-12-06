import React from 'react';
import styles from './PriceCard.module.css';

const PriceCard = ({ title, price, features, featured = false, onAddToCart }) => {
  const handleAddToCart = () => {
    onAddToCart({
      title,
      price: parseInt(price.replace(/\D/g, ''))
    });
  };

  return (
    <div className={`${styles.priceCard} ${featured ? styles.featured : ''}`}>
      <h3>{title}</h3>
      <p className={styles.price}>{price}</p>
      <ul>
        {features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
      <button 
        onClick={handleAddToCart}
        className={`btn ${featured ? 'btn-primary' : 'btn-secondary'}`}
      >
        Записаться
      </button>
    </div>
  );
};

export default PriceCard;