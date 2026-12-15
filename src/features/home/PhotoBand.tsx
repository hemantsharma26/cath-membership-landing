import Image from 'next/image';
import styles from './PhotoBand.module.css';

export function PhotoBand() {
  return (
    <div className={styles.band}>
      <Image
        src="/table-for-two.jpg"
        alt="Two diners raising glasses of red wine over a shared meal"
        fill
        loading="eager"
        sizes="100vw"
        quality={90}
      />
      <div className={`container ${styles.caption}`}>
        <p>Long lunches, late dinners and the people you want across the table.</p>
      </div>
    </div>
  );
}
