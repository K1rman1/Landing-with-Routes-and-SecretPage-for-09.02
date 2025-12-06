import React from 'react';
import styles from './Header.module.css';
import { useNavigate } from "react-router-dom"

const Header = ({ scrollToSection }) => {
  const navigate = useNavigate()
  return (
    <header className={styles.mainHeader}>
      <div className={styles.container}>
        <div className={styles.headerLeft}>
          <h1>HMS</h1>
        </div>
        <div className={styles.headerRight}>
          <nav className={styles.mainNav}>
            <ul>
              {['about', 'services', 'teachers', 'pricing', 'cart', 'contact'].map(section => (
                <li key={section}>
                  <button 
                    onClick={() => scrollToSection(section)}
                    className={styles.navLink}
                  >
                    {section === 'about' && 'О нас'}
                    {section === 'services' && 'Услуги'}
                    {section === 'teachers' && 'Преподаватели'}
                    {section === 'pricing' && 'Цены'}
                    {section === 'cart' && 'Корзина'}
                    {section === 'contact' && 'Контакты'}
                  </button>
                </li>
              ))}
              <li>
                <button 
                  onClick={() => navigate('/secret')} 
                  className={styles.navLink}
                >
                  Секретная страница
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;