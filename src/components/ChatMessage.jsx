import React from 'react'
import styles from './ChatMessage.module.css'

const BADGE_ICONS = {
  staff: { icon: '🔧', label: 'Staff', color: '#8b5cf6' },
  vip: { icon: '💎', label: 'VIP', color: '#f59e0b' },
  sub: { icon: '⭐', label: 'Sub', color: '#06b6d4' },
}

export default function ChatMessage({ msg, isNew }) {
  const time = new Date(msg.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <div className={`${styles.msg} ${isNew ? styles.newMsg : ''}`}>
      <div className={styles.meta}>
        {msg.badges?.map(b => (
          <span
            key={b}
            className={styles.badge}
            style={{ background: BADGE_ICONS[b]?.color + '22', border: `1px solid ${BADGE_ICONS[b]?.color}44` }}
            title={BADGE_ICONS[b]?.label}
          >
            {BADGE_ICONS[b]?.icon}
          </span>
        ))}
        <span className={styles.username} style={{ color: msg.color }}>
          {msg.username}
        </span>
        <span className={styles.time}>{time}</span>
      </div>
      <p className={styles.text}>{msg.text}</p>
    </div>
  )
}
