import React, { useState, useRef, useEffect } from 'react'
import { useChat } from '../App'
import styles from './AdminPage.module.css'

export default function AdminPage() {
  const { messages } = useChat()
  const [visibleMessages, setVisibleMessages] = useState([])
  const bottomRef = useRef(null)
  const prevLen = useRef(0)

  useEffect(() => {
    if (messages.length > prevLen.current) {
      setVisibleMessages(messages.slice(-20))
    } else {
      setVisibleMessages(messages.slice(-20))
    }
    prevLen.current = messages.length
    setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
  }, [messages])

  return (
    <div className={styles.page}>
      {/* Gold top bar */}
      <div className={styles.topBar}>
        <span className={styles.topBarLine} />
        <span className={styles.topBarTitle}>KC/F BANQUET — STREAMER AWARDS</span>
        <span className={styles.topBarLine} />
      </div>

      {/* Chat feed */}
      <div className={styles.feed}>
        {visibleMessages.map((msg, i) => (
          <div key={msg.id || i} className={styles.msg}>
            <span className={styles.username} style={{ color: msg.color }}>
              {msg.username}
            </span>
            <span className={styles.colon}>: </span>
            <span className={styles.text}>{msg.text}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Gold bottom bar */}
      <div className={styles.bottomBar}>
        <span className={styles.bottomBarLine} />
        <span className={styles.liveDot} />
        <span className={styles.bottomBarLabel}>LIVE CHAT</span>
        <span className={styles.liveDot} />
        <span className={styles.bottomBarLine} />
      </div>
    </div>
  )
}
