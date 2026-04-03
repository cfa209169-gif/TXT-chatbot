import { useState, useEffect, useRef } from 'react'
import { PERSONAS } from '../data.js'
import styles from './ChatScreen.module.css'

export default function ChatScreen({ member, onBack, onStatsUpdate }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState([])
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    setMessages([{ id: 1, who: 'bot', text: member.greeting }])
    setHistory([])
    inputRef.current?.focus()
  }, [member])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const send = async () => {
    const text = input.trim()
    if (!text || loading) return
    setInput('')
    setLoading(true)

    const userMsg = { id: Date.now(), who: 'user', text }
    setMessages(prev => [...prev, userMsg])

    const newHistory = [...history, { role: 'user', content: text }]

    try {
      const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 500,
          system: PERSONAS[member.id],
          messages: newHistory,
        }),
      })

      const data = await res.json()
      const reply = data.content?.[0]?.text || '잠깐 연결이 끊겼어. 다시 말해줄래?'

      const topicMatch = reply.match(/\[주제:([^\]]+)\]/)
      if (topicMatch) {
        const topic = topicMatch[1].trim()
        onStatsUpdate(member.name, topic)
      }

      const clean = reply.replace(/\[주제:[^\]]+\]/g, '').trim()
      setHistory([...newHistory, { role: 'assistant', content: clean }])
      setMessages(prev => [...prev, { id: Date.now() + 1, who: 'bot', text: clean }])
    } catch {
      setMessages(prev => [...prev, { id: Date.now() + 1, who: 'bot', text: '잠깐 연결이 끊겼어. 다시 말해줄래?' }])
    }

    setLoading(false)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={onBack}>←</button>
        <div className={styles.avatar} style={{ background: member.bg }}>
          <span>{member.emoji}</span>
        </div>
        <div className={styles.info}>
          <div className={styles.name}>{member.name}</div>
          <div className={styles.online}>● 온라인</div>
        </div>
      </header>

      <div className={styles.messages}>
        {messages.map(msg => (
          <div key={msg.id} className={`${styles.row} ${msg.who === 'user' ? styles.userRow : ''}`}>
            {msg.who === 'bot' && (
              <div className={styles.botAvatar} style={{ background: member.bg }}>
                {member.emoji}
              </div>
            )}
            <div
              className={`${styles.bubble} ${msg.who === 'user' ? styles.userBubble : styles.botBubble}`}
              style={msg.who === 'user' ? { background: member.color } : {}}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className={styles.row}>
            <div className={styles.botAvatar} style={{ background: member.bg }}>{member.emoji}</div>
            <div className={styles.typing}>
              <span className={styles.dot} />
              <span className={styles.dot} />
              <span className={styles.dot} />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className={styles.inputArea}>
        <textarea
          ref={inputRef}
          className={styles.input}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="고민을 편하게 이야기해요..."
          rows={1}
          disabled={loading}
        />
        <button
          className={styles.sendBtn}
          onClick={send}
          disabled={!input.trim() || loading}
          style={{ background: member.color }}
        >
          전송
        </button>
      </div>
    </div>
  )
}
