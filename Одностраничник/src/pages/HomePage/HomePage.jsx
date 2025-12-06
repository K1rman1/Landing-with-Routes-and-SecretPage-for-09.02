import React, { useState } from 'react';
import Header from '../../components/Header/Header';
import Hero from '../../components/Hero/Hero';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import PriceCard from '../../components/PriceCard/PriceCard';
import Cart from '../../components/Cart/Cart';
import Gallery from '../../components/Gallery/Gallery';
import Footer from '../../components/Footer/Footer';
import styles from './HomePage.module.css';

const HomePage = () => {
  const [cart, setCart] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: 'piano'
  });

  const teachers = [
    {
      name: 'Анна Смирнова',
      specialization: 'Фортепиано',
      experience: '12 лет',
      education: 'Московская консерватория'
    },
    {
      name: 'Иван Петров',
      specialization: 'Гитара',
      experience: '8 лет',
      education: 'РАМ им. Гнесиных'
    },
    {
      name: 'Елена Ковалева',
      specialization: 'Вокал',
      experience: '10 лет',
      education: 'Санкт-Петербургская консерватория'
    }
  ];

  const services = [
    {
      image: '/media/piano.jpg',
      title: 'Фортепиано',
      description: 'Обучение игре на фортепиано для всех уровней'
    },
    {
      image: '/media/guitar.jpg',
      title: 'Гитара',
      description: 'Классическая, акустическая и электрогитара'
    },
    {
      image: '/media/hes singing.jpg',
      title: 'Вокал',
      description: 'Постановка голоса и развитие вокальных данных'
    }
  ];

  const pricingPlans = [
    {
      title: 'Разовое занятие',
      price: '1 500 ₽',
      features: ['60 минут', 'Индивидуально', 'Любое направление'],
      featured: false
    },
    {
      title: 'Абонемент (8 занятий)',
      price: '10 000 ₽',
      features: ['60 минут каждое', 'Индивидуально', 'Срок действия 2 месяца', '1 направление'],
      featured: true
    },
    {
      title: 'Групповые занятия',
      price: '800 ₽',
      features: ['90 минут', 'Группа 3-5 человек', 'Теория музыки'],
      featured: false
    }
  ];

  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.title === item.title);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.title === item.title
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (index) => {
    setCart(prevCart => prevCart.filter((_, i) => i !== index));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert(`Спасибо, ${formData.name}! Мы свяжемся с вами в ближайшее время.`);
    setFormData({ name: '', phone: '', course: 'piano' });
  };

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
    <div className={styles.home}>
      <Header scrollToSection={scrollToSection} />
      <Hero scrollToSection={scrollToSection} />
      
      <section id="about" className="section">
        <div className="container">
          <h2>О нашей студии</h2>
          <div className={styles.aboutContent}>
            <div className={styles.aboutImgWrapper}>
              <img src="/media/Без названия.jpg" alt="Интерьер студии" className={styles.aboutImg} />
            </div>
            <div className={styles.aboutText}>
              <p>Harmony Music Studio - это современная музыкальная школа, где каждый найдет подходящее
                направление для творческого развития.</p>
              <ul className={styles.featuresList}>
                <li>Профессиональные преподаватели</li>
                <li>Индивидуальный подход</li>
                <li>Комфортные классы</li>
                <li>Гибкий график занятий</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section dark-bg">
        <div className="container">
          <h2>Наши услуги</h2>
          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                image={service.image}
                title={service.title}
                description={service.description}
              />
            ))}
          </div>
        </div>
      </section>

      <Gallery />

      <section id="teachers" className="section">
        <div className="container">
          <h2>Наши преподаватели</h2>
          <table className={styles.teachersTable}>
            <thead>
              <tr>
                <th>Имя</th>
                <th>Специализация</th>
                <th>Опыт</th>
                <th>Образование</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((teacher, index) => (
                <tr key={index}>
                  <td>{teacher.name}</td>
                  <td>{teacher.specialization}</td>
                  <td>{teacher.experience}</td>
                  <td>{teacher.education}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="pricing" className="section dark-bg">
        <div className="container">
          <h2>Стоимость занятий</h2>
          <div className={styles.pricingCards}>
            {pricingPlans.map((plan, index) => (
              <PriceCard
                key={index}
                title={plan.title}
                price={plan.price}
                features={plan.features}
                featured={plan.featured}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </div>
      </section>

      <Cart cart={cart} onRemoveFromCart={removeFromCart} getTotalPrice={getTotalPrice} />

      <section id="contact" className="section">
        <div className="container">
          <h2>Контакты</h2>
          <div className={styles.contactContent}>
            <div className={styles.contactInfo}>
              <p><strong>Адрес:</strong> г. Урюпинск, ул. Титушкина, 40</p>
              <p><strong>Телефон:</strong> <a href="tel:+74951234567">+7 (495) 123-45-67</a></p>
              <p><strong>Email:</strong> <a href="mailto:info@harmony-music.ru">info@harmony-music.ru</a></p>
              <div className={styles.socialLinks}>
                <a href="#" className="fa fa-vk"></a>
                <a href="#" className="fa fa-instagram"></a>
                <a href="#" className="fa fa-youtube"></a>
              </div>
            </div>
            <form onSubmit={handleFormSubmit} className={styles.contactForm}>
              <h3>Записаться на занятие</h3>
              <div className={styles.formGroup}>
                <label htmlFor="name">Ваше имя:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="phone">Телефон:</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleFormChange}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="course">Направление:</label>
                <select
                  id="course"
                  name="course"
                  value={formData.course}
                  onChange={handleFormChange}
                >
                  <option value="piano">Фортепиано</option>
                  <option value="guitar">Гитара</option>
                  <option value="vocal">Вокал</option>
                  <option value="other">Другое</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary">Отправить заявку</button>
            </form>
          </div>
        </div>
      </section>

      <Footer scrollToSection={scrollToSection} />
    </div>
  );
};

export default HomePage;
