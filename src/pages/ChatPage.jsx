import React, { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useUser, useChat } from '../App'
import ChatMessage from '../components/ChatMessage'
import styles from './ChatPage.module.css'

const EMOTES = ['PogChamp', 'The MCs are SO funny', 'The great I AM', 'OMEGALUL' ]

export default function ChatPage() {
  const { username, userColor, setShowModal } = useUser()
  const { messages, sendMessage, connected } = useChat()
  const [input, setInput] = useState('')
  const [showEmotes, setShowEmotes] = useState(false)
  const [newMsgIds, setNewMsgIds] = useState(new Set())
  const [userCount] = useState(Math.floor(Math.random() * 400) + 150)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)
  const prevLen = useRef(messages.length)

  useEffect(() => {
    if (messages.length > prevLen.current) {
      const newIds = new Set(messages.slice(prevLen.current).map(m => m.id))
      setNewMsgIds(newIds)
      setTimeout(() => setNewMsgIds(new Set()), 600)
    }
    prevLen.current = messages.length
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return
    sendMessage(input)
    setInput('')
    setShowEmotes(false)
    inputRef.current?.focus()
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const insertEmote = (emote) => {
    setInput(prev => prev + (prev ? ' ' : '') + emote + ' ')
    setShowEmotes(false)
    inputRef.current?.focus()
  }

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.liveDot} />
          <span className={styles.liveLabel}>LIVE</span>
          <span className={styles.headerDivider}>|</span>
          <div className={styles.eventInfo}>
            <span className={styles.eventTitle}>KC/F BANQUET</span>
            <span className={styles.eventSub}>Streamer Awards</span>
          </div>
        </div>
        <div className={styles.headerRight}>
          <div className={styles.viewerCount}>
            <span className={styles.viewerIcon}>👥</span>
            <span>{userCount.toLocaleString()}</span>
          </div>
          <div className={styles.connDot} title={connected ? 'Connected' : 'Connecting...'} style={{ background: connected ? '#22c55e' : '#f59e0b' }} />
          <Link to="/tv" className={styles.tvBtn} title="TV/Display View">
            📺
          </Link>
        </div>
      </header>

      {/* Category Banner */}
      <div className={styles.banner}>
        <span className={styles.bannerIcon}>🏆</span>
        <span className={styles.bannerText}>NOW PRESENTING: Best Variety Streamer</span>
        <span className={styles.bannerIcon}>🏆</span>
      </div>

      {/* Chat area */}
      <div className={styles.chatArea}>
        <div className={styles.messages}>
          {messages.map((msg) => (
            <ChatMessage key={msg.id} msg={msg} isNew={newMsgIds.has(msg.id)} />
          ))}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input area */}
      <div className={styles.inputSection}>
        {showEmotes && (
          <div className={styles.emotePanel}>
            {EMOTES.map(e => (
              <button key={e} className={styles.emoteBtn} onClick={() => insertEmote(e)}>
                {e}
              </button>
            ))}
          </div>
        )}
        <div className={styles.inputRow}>
          <button
            className={styles.emoteToggle}
            onClick={() => setShowEmotes(v => !v)}
            title="Emotes"
          >
            😂
          </button>
          <input
            ref={inputRef}
            className={styles.input}
            type="text"
            placeholder={username ? `Chat as ${username}...` : 'Set username to chat...'}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            maxLength={500}
            disabled={!username}
          />
          <button
            className={styles.sendBtn}
            onClick={handleSend}
            disabled={!input.trim() || !username}
          >
            <span className={styles.sendIcon}>↑</span>
          </button>
        </div>
        <div className={styles.inputFooter}>
          <button
            className={styles.usernameTag}
            onClick={() => setShowModal(true)}
            style={{ color: userColor }}
          >
            {username || 'Set username'}
          </button>
          <span className={styles.charCount}>{input.length}/500</span>
        </div>
      </div>
    </div>
  )
}
