import React, { createContext, useContext, useState, useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import ChatPage from './pages/ChatPage'
import AdminPage from './pages/AdminPage'
import UsernameModal from './components/UsernameModal'
import { supabase } from './supabase'

export const UserContext = createContext(null)
export const ChatContext = createContext(null)

const COLORS = [
  '#ff6b6b','#ffa94d','#ffd43b','#69db7c','#38d9a9',
  '#4dabf7','#748ffc','#da77f2','#f783ac','#ff8787',
  '#63e6be','#74c0fc','#e599f7','#ffa8a8','#ffec99',
]

export function useUser() {
  return useContext(UserContext)
}

export function useChat() {
  return useContext(ChatContext)
}

export default function App() {
  const [username, setUsername] = useState(() => localStorage.getItem('kcf_username') || '')
  const [userColor, setUserColor] = useState(() => {
    return localStorage.getItem('kcf_color') || COLORS[Math.floor(Math.random() * COLORS.length)]
  })
  const [showModal, setShowModal] = useState(false)
  const [messages, setMessages] = useState([])
  const [connected, setConnected] = useState(false)
  const channelRef = useRef(null)

  useEffect(() => {
    if (!username) setShowModal(true)
  }, [])

  // Load initial messages and subscribe to realtime
  useEffect(() => {
    const loadMessages = async () => {
      const { data } = await supabase
        .from('messages')
        .select('*')
        .order('ts', { ascending: true })
        .limit(100)
      if (data) setMessages(data)
    }

    loadMessages()

    // Subscribe to new messages via realtime
    const channel = supabase
      .channel('messages-channel')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
        },
        (payload) => {
          setMessages(prev => {
            if (prev.find(m => m.id === payload.new.id)) return prev
            return [...prev, payload.new]
          })
        }
      )
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          setConnected(true)
        }
      })

    channelRef.current = channel

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const handleSetUsername = (name) => {
    const color = COLORS[Math.floor(Math.random() * COLORS.length)]
    setUsername(name)
    setUserColor(color)
    localStorage.setItem('kcf_username', name)
    localStorage.setItem('kcf_color', color)
    setShowModal(false)
  }

  const sendMessage = async (text) => {
    if (!text.trim() || !username) return
    await supabase.from('messages').insert([{
      username: username,
      color: userColor,
      text: text.trim(),
      badges: [],
      ts: Date.now(),
    }])
  }

  return (
    <UserContext.Provider value={{ username, userColor, setShowModal }}>
      <ChatContext.Provider value={{ messages, sendMessage, connected }}>
        <BrowserRouter>
          {showModal && <UsernameModal onSet={handleSetUsername} />}
          <Routes>
            <Route path="/" element={<ChatPage />} />
            <Route path="/tv" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </ChatContext.Provider>
    </UserContext.Provider>
  )
}
