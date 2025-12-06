import React from 'react';
import styles from './SecretPage.module.css';
import { useNavigate } from "react-router-dom"

function SecretPage() {
    const navigate = useNavigate()
    return (
        <div className={styles.secretContainer}>
            <h1>  Тайная Зона Квантовых Ананасов  </h1>

            <div className={styles.strangeContent}>
                <p>В параллельной вселенной ананасы летают на работу на маленьких облачках из сгущенки.</p>
                <p>Здесь время течет задом наперед, а кошки программируют на языке мяукания.</p>
                <p>Танцующие сосиски исполняют симфонию забытых воспоминаний под луной из плавленого сыра.</p>
                <p>А вы когда-нибудь задумывались, почему зеркала показывают обратное отражение? Потому что они знают правду!</p>
                <p>В этом измерении клавиатуры печатают стихи, а мыши рисуют картины хвостами.</p>
            </div>

            <div className={styles.paintingContainer}>
                <div className={styles.frame}>
                    <img
                        src="/media/ananas.jpg"
                        alt="Квантовый Ананас"
                        className={styles.pineapplePainting}
                    />
                    <div className={styles.frameDecoration}></div>
                </div>
                <p className={styles.caption}>"Ананас в стиле сюрреализма" - неизвестный художник из 5-го измерения</p>
            </div>

            <div className={styles.strangeContent}>
                <p>Легенда гласит, что тот, кто съест этот ананас, обретет способность понимать язык деревьев.</p>
                <p>Но будьте осторожны! Деревья любят рассказывать бесконечные истории о погоде.</p>
                <p>Здесь кнопки ведут не туда, куда вы думаете...</p>
            </div>

            <button
                onClick={() => navigate('/')}
                className={styles.navLink}
            >
                Вернуться в Реальность
            </button>
        </div>
    )
}

export default SecretPage
