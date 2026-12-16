import type { ApplicationErrors } from '@/domain/application';
import { cx } from '@/lib/cx';
import { Checkbox, TextAreaField, TextField } from './controls';
import { PhotoField } from './PhotoField';
import styles from './ApplicationForm.module.css';

const INTERESTS = ['Travel', 'Thinktank', 'Music', 'Literature'] as const;

export function PersonalDetailsFieldset({ errors }: { errors: ApplicationErrors }) {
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
        <TextField label="Mobile" name="mobile" type="tel" autoComplete="tel" error={errors.mobile} />
        <TextField fullWidth label="E-mail" name="email" type="email" autoComplete="email" error={errors.email} />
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
      </div>
      <div className={cx(styles.fields, styles.spaced)}>
        <TextField fullWidth label="Others" name="otherInterests" />
      </div>
    </fieldset>
  );
}
