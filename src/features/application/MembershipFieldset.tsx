import { PLAN_COPY } from '@/content/plans';
import { membershipTotal, PLAN_IDS, PLANS, type PlanId } from '@/domain/membership';
import { formatRupees } from '@/lib/format';
import { Checkbox } from './controls';
import styles from './ApplicationForm.module.css';

interface Props {
  planId: PlanId;
  onPlanChange: (planId: PlanId) => void;
  withSpouseCard: boolean;
  onSpouseCardChange: (withSpouseCard: boolean) => void;
}

export function MembershipFieldset({ planId, onPlanChange, withSpouseCard, onSpouseCardChange }: Props) {
  const { spousePrice, spouseVouchers } = PLANS[planId];
  const spouseLabel = spouseVouchers ? `Spouse card with ${spouseVouchers} vouchers` : 'Spouse card';

  return (
    <fieldset className={styles.fieldset}>
      <legend>Your membership</legend>
      <div className={styles.choice}>
        {PLAN_IDS.map((id) => (
          <label key={id}>
            <input type="radio" name="plan" value={id} checked={planId === id} onChange={() => onPlanChange(id)} />
            <span>
              <strong>
                {PLANS[id].name}
                <span className={styles.dot}> · </span>
                <span className={styles.choicePrice}>{formatRupees(PLANS[id].price)}</span>
              </strong>
              <small>{PLAN_COPY[id].formNote}</small>
            </span>
          </label>
        ))}
      </div>
      <p className={styles.subheading}>Add on</p>
      <div className={styles.checks}>
        <Checkbox checked={withSpouseCard} onChange={(event) => onSpouseCardChange(event.target.checked)}>
          {spouseLabel}, {formatRupees(spousePrice)}
        </Checkbox>
      </div>
      <p className={styles.total}>
        <span>Membership amount</span>
        <output>{formatRupees(membershipTotal(planId, withSpouseCard))}</output>
      </p>
    </fieldset>
  );
}
