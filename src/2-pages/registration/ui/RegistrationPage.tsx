import { RegistrationForm } from '4-features/registration-form'
import styles from './RegistrationPage.module.css'

export const RegistrationPage = () => {
  return (
    <div className={styles.wrapper}>
      <h1>Регистрация</h1>
      <RegistrationForm />
    </div>
  )
}
