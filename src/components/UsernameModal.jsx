import React, { useState } from 'react'
import styles from './UsernameModal.module.css'

export default function UsernameModal({ onSet }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = () => {
    const name = value.trim()
    if (!name) return setError('Enter a username to continue.')
    if (name.length < 2) return setError('At least 2 characters.')
    if (name.length > 20) return setError('Max 20 characters.')
    if (!/^[a-zA-Z0-9_]+$/.test(name)) return setError('Letters, numbers and _ only.')
    onSet(name)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.glow} />
        <div className={styles.trophy}>🏆</div>
        <div className={styles.eventLabel}>KC/F BANQUET</div>
        <h1 className={styles.title}>STREAMER AWARDS</h1>
        <p className={styles.subtitle}>Join the live chat to celebrate the best streamers of the year.</p>
        <div className={styles.inputWrap}>
          <input
            className={styles.input}
            type="text"
            placeholder="Enter your username..."
            value={value}
            onChange={e => { setValue(e.target.value); setError('') }}
            onKeyDown={handleKey}
            maxLength={20}
            autoFocus
          />
          {error && <span className={styles.error}>{error}</span>}
        </div>
        <button className={styles.btn} onClick={handleSubmit}>
          <span>JOIN THE CHAT</span>
          <span className={styles.btnArrow}>→</span>
        </button>
        <p className={styles.hint}>No account needed • Just pick a name</p>
      </div>
    </div>
  )
}
