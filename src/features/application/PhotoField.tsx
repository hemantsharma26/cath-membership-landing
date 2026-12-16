'use client';

import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { cx } from '@/lib/cx';
import styles from './PhotoField.module.css';

interface Photo {
  name: string;
  sizeKb: number;
  url: string;
}

/**
 * Passport photo picker with a preview. The real file input is stretched invisibly over the tile,
 * so tapping, keyboard use and drag-and-drop all keep their native behaviour.
 */
export function PhotoField({ className }: { className?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [error, setError] = useState('');

  // an object URL holds the file in memory until it is released
  useEffect(() => () => void (photo && URL.revokeObjectURL(photo.url)), [photo]);

  const clear = () => {
    if (input.current) input.current.value = '';
    setPhoto(null);
  };

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && !file.type.startsWith('image/')) {
      clear();
      setError('Please choose a picture file, such as JPG or PNG.');
      return;
    }
    setError('');
    setPhoto(
      file
        ? { name: file.name, sizeKb: Math.max(1, Math.round(file.size / 1024)), url: URL.createObjectURL(file) }
        : null,
    );
  };

  return (
    <div className={className}>
      <span className={styles.label}>Passport size photo</span>
      <div className={cx(styles.tile, photo && styles.filled)}>
        <input
          ref={input}
          type="file"
          name="photo"
          accept="image/*"
          aria-label="Passport size photo"
          aria-describedby="photo-note"
          onChange={onChange}
        />
        <span className={styles.frame} style={photo ? { backgroundImage: `url(${photo.url})` } : undefined}>
          {!photo && (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="9" r="3.6" />
              <path d="M5 20c.8-3.6 3.6-5.4 7-5.4s6.2 1.8 7 5.4" />
            </svg>
          )}
        </span>
        <span className={styles.text}>
          <strong>{photo ? photo.name : 'Add your photo'}</strong>
          <small>{photo ? `${photo.sizeKb} KB · tap to change` : 'JPG or PNG, face clearly visible'}</small>
        </span>
        <span className={styles.action} aria-hidden="true">
          {photo ? 'Change' : 'Browse'}
        </span>
      </div>
      {photo && (
        <button type="button" className={styles.remove} onClick={clear}>
          Remove photo
        </button>
      )}
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      <p id="photo-note" className={styles.note}>
        The photo is not uploaded from this page. Attach it to your WhatsApp or e-mail message when you send the form.
      </p>
    </div>
  );
}
