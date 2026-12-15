import Image from 'next/image';
import { site } from '@/config/site';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <h4>{site.name}</h4>
            <p>
              {site.property}
              <br />
              Dining membership since {site.since}
            </p>
          </div>
          <div>
            <h4>Call the desk</h4>
            {site.phones.map((phone) => (
              <a key={phone.dial} href={`tel:${phone.dial}`}>
                {phone.label}
              </a>
            ))}
          </div>
          <div>
            <h4>Write or follow</h4>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer">
              {site.instagram.handle}
            </a>
            <p>HyattRegencyDelhi on LinkedIn and Facebook</p>
          </div>
          <div className={styles.qr}>
            <Image
              src="/qr.png"
              alt={`QR code for the ${site.property} Instagram page`}
              width={128}
              height={128}
              unoptimized
            />
            Scan for Instagram
          </div>
        </div>
        <div className={styles.legal}>
          <span>
            {site.name} is a property specific membership valid only at {site.property}.
          </span>
          <span>Terms and conditions apply.</span>
        </div>
      </div>
    </footer>
  );
}
