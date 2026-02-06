import { qrCode } from '../shared/assets';
import styles from './App.module.css';

function App() {
  return (
    <main className={styles.page}>
      <article className={styles.card}>
        <figure className={styles.card__figure}>
          <img className={styles.card__img} src={qrCode} alt='QR code to Frontend Mentor' />
        </figure>
        <h2 className={styles.card__title}>Improve your front-end skills by building projects</h2>
        <p className={styles.card__text}>Scan the QR code to visit Frontend Mentor and take your coding skills to the next level</p>
      </article>
    </main>
  );
}

export default App
