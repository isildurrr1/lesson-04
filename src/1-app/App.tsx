import { useState } from 'react'
import { RegistrationPage } from '2-pages/registration'
import { WizardPage } from '2-pages/wizard'
import styles from './App.module.css'

const TABS = [
  { id: 'registration', label: 'Регистрация' },
  { id: 'wizard', label: 'Подписка' },
] as const

type TabId = (typeof TABS)[number]['id']

export const App = () => {
  const [activeTab, setActiveTab] = useState<TabId>('registration')

  return (
    <div className={styles.layout}>
      <nav className={styles.nav}>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main className={styles.main}>
        {activeTab === 'registration' && <RegistrationPage />}
        {activeTab === 'wizard' && <WizardPage />}
      </main>
    </div>
  )
}
