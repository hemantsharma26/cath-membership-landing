import { BrandMark } from '@/components/ui/BrandMark';
import { ButtonLink } from '@/components/ui/Button';
import { site } from '@/config/site';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <a className={styles.brand} href="#top">
          <BrandMark />
          <span>{site.name}</span>
        </a>
        <nav className={styles.nav} aria-label="Sections">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <ButtonLink href="#apply" compact>
          Apply now
        </ButtonLink>
      </div>
    </header>
  );
}
