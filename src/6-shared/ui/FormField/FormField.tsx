import styles from './FormField.module.css'

interface FormFieldProps {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}

export const FormField = ({ id, label, error, children }: FormFieldProps) => {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <span className={styles.error}>{error}</span>}
    </div>
  )
}
