import { site } from '@/config/site';
import { DELIVERY_OPTIONS } from '@/domain/application';
import { cx } from '@/lib/cx';
import { Checkbox, TextField } from './controls';
import styles from './ApplicationForm.module.css';

const UPDATE_CHANNELS = ['SMS / WhatsApp', 'Instagram', 'E-mail'] as const;

export function PreferencesFieldset() {
  return (
    <fieldset className={styles.fieldset}>
      <legend>Delivery and updates</legend>
      <p className={styles.subheading}>I want to receive my CATH package via</p>
      <div className={styles.checks}>
        {DELIVERY_OPTIONS.map((option, index) => (
          <label key={option}>
            <input type="radio" name="delivery" value={option} defaultChecked={index === 0} />
            <span>{option}</span>
          </label>
        ))}
      </div>
      <p className={styles.subheading}>Send me {site.property} updates through</p>
      <div className={styles.checks}>
        {UPDATE_CHANNELS.map((channel) => (
          <Checkbox key={channel} name="updates" value={channel}>
            {channel}
          </Checkbox>
        ))}
      </div>
      <p className={styles.subheading}>As a valued member of the CATH family</p>
      <div className={cx(styles.checks, styles.stacked)}>
        <Checkbox name="follow">
          I&apos;ll follow {site.instagram.handle} on Instagram, and tag you in my posts and stories
        </Checkbox>
        <Checkbox name="followBack">You may follow me on Instagram too</Checkbox>
      </div>
      <div className={cx(styles.fields, styles.spaced)}>
        <TextField fullWidth label="Your Instagram handle" name="instagram" placeholder="@" />
      </div>
    </fieldset>
  );
}
