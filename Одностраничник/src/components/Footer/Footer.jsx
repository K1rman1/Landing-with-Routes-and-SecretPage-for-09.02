import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className={styles.mainFooter}>
      <div className="container">
        <p className={styles.copyright}>&copy; {new Date().getFullYear()} Harmony Music Studio. Все права защищены.</p>
        <nav className={styles.footerNav}>
          <ul>
            {['about', 'services', 'pricing', 'contact'].map(section => (
              <li key={section}>
                <button 
                  onClick={() => scrollToSection(section)}
                  className={styles.footerLink}
                >
                  {section === 'about' && 'О нас'}
                  {section === 'services' && 'Услуги'}
                  {section === 'pricing' && 'Цены'}
                  {section === 'contact' && 'Контакты'}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;