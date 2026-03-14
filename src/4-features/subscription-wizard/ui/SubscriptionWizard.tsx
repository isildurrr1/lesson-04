import { useActionState } from 'react'
import styles from './SubscriptionWizard.module.css'

type WizardState =
  | { step: 1; status: 'idle' | 'error'; message?: string }
  | { step: 2; email: string; status: 'idle' | 'error' | 'success'; message?: string }

const initialState: WizardState = { step: 1, status: 'idle' }

async function wizardAction(
  prevState: WizardState,
  formData: FormData,
): Promise<WizardState> {
  if (prevState.step === 1) {
    const email = formData.get('email') as string

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { step: 1, status: 'error', message: 'Введите корректный email' }
    }

    return { step: 2, email, status: 'idle' }
  }

  // Шаг 2 — имитация отправки
  await new Promise((r) => setTimeout(r, 800))
  return { step: 2, email: prevState.email, status: 'success' }
}

export const SubscriptionWizard = () => {
  const [state, action, isPending] = useActionState(wizardAction, initialState)

  return (
    <div className={styles.wizard}>
      <div className={styles.steps}>
        <span className={`${styles.step} ${state.step >= 1 ? styles.active : ''}`}>1</span>
        <span className={styles.line} />
        <span className={`${styles.step} ${state.step >= 2 ? styles.active : ''}`}>2</span>
      </div>

      {state.step === 1 && (
        <>
          <h2>Введите email</h2>
          <form action={action}>
            <div className={styles.field}>
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                disabled={isPending}
              />
              {state.status === 'error' && (
                <span className={styles.error}>{state.message}</span>
              )}
            </div>
            <button type="submit" className={styles.btn} disabled={isPending}>
              {isPending ? 'Проверяем...' : 'Далее →'}
            </button>
          </form>
        </>
      )}

      {state.step === 2 && state.status !== 'success' && (
        <>
          <h2>Подтверждение подписки</h2>
          <p className={styles.emailHint}>{state.email}</p>
          <form action={action}>
            <p className={styles.confirm}>
              Подтвердите, что хотите подписаться на рассылку.
            </p>
            <button type="submit" className={styles.btn} disabled={isPending}>
              {isPending ? 'Отправляем...' : 'Подтвердить подписку'}
            </button>
          </form>
        </>
      )}

      {state.step === 2 && state.status === 'success' && (
        <div className={styles.success}>
          <span className={styles.checkmark}>✓</span>
          <p>Вы успешно подписались!</p>
          <p className={styles.emailHint}>{state.email}</p>
        </div>
      )}
    </div>
  )
}
