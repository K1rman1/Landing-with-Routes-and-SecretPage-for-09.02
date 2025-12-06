import React from 'react';
import styles from './ServiceCard.module.css';


const ServiceCard = ({ image, title, description }) => {


  return (
    <div className={styles.serviceCard}>
      <picture>
        <source srcSet={image} media="(max-width: 480px)" />
        <img src={image} alt={title} loading="lazy" />
      </picture>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default ServiceCard;