import { SubscriptionWizard } from '4-features/subscription-wizard'
import styles from './WizardPage.module.css'

export const WizardPage = () => {
  return (
    <div className={styles.wrapper}>
      <h1>Подписка</h1>
      <SubscriptionWizard />
    </div>
  )
}
