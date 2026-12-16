import { useState, type FormEvent } from 'react';
import type { ApplicationErrors } from '@/domain/application';
import { cx } from '@/lib/cx';
import { Checkbox, TextAreaField, TextField } from './controls';
import { PhotoField } from './PhotoField';
import styles from './ApplicationForm.module.css';

const INTERESTS = ['Travel', 'Thinktank', 'Music', 'Literature'] as const;

/** Keeps letters and symbols out of the mobile field as they are typed or pasted. */
const onlyPhoneCharacters = (event: FormEvent<HTMLInputElement>) => {
  const input = event.currentTarget;
  const cleaned = input.value.replace(/[^\d+\s()-]/g, '');
  if (cleaned !== input.value) input.value = cleaned;
};

export function PersonalDetailsFieldset({ errors }: { errors: ApplicationErrors }) {
  const [hasOther, setHasOther] = useState(false);

  return (
    <fieldset className={styles.fieldset}>
      <legend>Personal details</legend>
      <div className={styles.fields}>
        <TextField fullWidth label="Name" name="name" autoComplete="name" error={errors.name} />
        <TextField label="Date of birth" name="dob" type="date" autoComplete="bday" error={errors.dob} />
        <TextField label="Anniversary date (if married)" name="anniversary" type="date" />
        <TextField label="Spouse's name (if married)" name="spouseName" />
        <TextField label="Occupation" name="occupation" error={errors.occupation} />
        <TextField label="Nationality" name="nationality" error={errors.nationality} />
        <TextField
          label="Mobile"
          name="mobile"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={18}
          placeholder="98765 43210"
          onInput={onlyPhoneCharacters}
          error={errors.mobile}
        />
        <TextField
          fullWidth
          label="E-mail"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          error={errors.email}
        />
        <TextAreaField
          fullWidth
          label="Address"
          name="address"
          rows={2}
          autoComplete="street-address"
          error={errors.address}
        />
        <TextField fullWidth label="GST number (optional)" name="gst" />
        <PhotoField className={styles.full} />
      </div>
      <p className={styles.subheading}>Interests</p>
      <div className={styles.checks}>
        {INTERESTS.map((interest) => (
          <Checkbox key={interest} name="interest" value={interest}>
            {interest}
          </Checkbox>
        ))}
        <Checkbox
          name="hasOtherInterest"
          checked={hasOther}
          onChange={(event) => setHasOther(event.target.checked)}
          aria-controls="other-interest"
        >
          Other
        </Checkbox>
      </div>
      <div id="other-interest">
        {hasOther && (
          <div className={cx(styles.fields, styles.spaced, styles.reveal)}>
            <TextField
              fullWidth
              autoFocus
              label="Your other interest"
              name="otherInterests"
              maxLength={80}
              error={errors.otherInterests}
            />
          </div>
        )}
      </div>
    </fieldset>
  );
}
