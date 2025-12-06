import React from 'react';
import styles from './Cart.module.css';

const Cart = ({ cart, onRemoveFromCart, getTotalPrice }) => {
  const handleCheckout = () => {
    alert('Заказ оформлен! С вами свяжутся для подтверждения.');
  };

  return (
    <section id="cart" className="section">
      <div className="container">
        <h2>Корзина</h2>
        <div className={styles.cartItems}>
          {cart.length === 0 ? (
            <p className={styles.emptyCartMessage}>Ваша корзина пуста</p>
          ) : (
            <>
              <ul className={styles.cartList}>
                {cart.map((item, index) => (
                  <li key={index} className={styles.cartItem}>
                    <span className={styles.cartItemName}>{item.title}</span>
                    <span className={styles.cartItemPrice}>
                      {item.price} ₽ x {item.quantity}
                    </span>
                    <button 
                      onClick={() => onRemoveFromCart(index)}
                      className={styles.removeItem}
                    >
                      Удалить
                    </button>
                  </li>
                ))}
              </ul>
              <div className={styles.cartTotal}>
                <p>Итого: <span className={styles.totalPrice}>{getTotalPrice()}</span> ₽</p>
                <button 
                  onClick={handleCheckout}
                  className="btn btn-primary"
                >
                  Оформить заказ
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Cart;