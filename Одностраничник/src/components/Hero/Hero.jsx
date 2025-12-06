import React from 'react';
import styles from './Hero.module.css';

const Hero = ({ scrollToSection }) => {
  return (
    <section id="hero" className={styles.heroSection}>
      <div className="container">
        <h2>Раскрой свой музыкальный талант</h2>
        <p>Профессиональное обучение музыке для всех возрастов и уровней</p>
        <button onClick={() => scrollToSection('contact')} className="btn btn-primary">
          Записаться на пробный урок
        </button>
      </div>
    </section>
  );
};

export default Hero;