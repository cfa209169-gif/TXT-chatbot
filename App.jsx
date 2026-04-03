import { useState, useEffect } from 'react'
import MemberSelect from './components/MemberSelect.jsx'
import ChatScreen from './components/ChatScreen.jsx'
import StatsScreen from './components/StatsScreen.jsx'
import { INITIAL_STATS, TOPICS } from './data.js'

const STATS_KEY = 'txt_chatbot_stats'

function loadStats() {
  try {
    const saved = localStorage.getItem(STATS_KEY)
    if (saved) return JSON.parse(saved)
  } catch {}
  return JSON.parse(JSON.stringify(INITIAL_STATS))
}

function saveStats(stats) {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats))
  } catch {}
}

export default function App() {
  const [screen, setScreen] = useState('select') // 'select' | 'chat' | 'stats'
  const [selectedMember, setSelectedMember] = useState(null)
  const [stats, setStats] = useState(loadStats)

  const handleStatsUpdate = (memberName, topic) => {
    setStats(prev => {
      const next = {
        total: prev.total + 1,
        topics: { ...prev.topics },
        members: { ...prev.members },
      }
      const validTopic = TOPICS.includes(topic) ? topic : '기타'
      next.topics[validTopic] = (next.topics[validTopic] || 0) + 1
      next.members[memberName] = (next.members[memberName] || 0) + 1
      saveStats(next)
      return next
    })
  }

  const startChat = () => {
    if (selectedMember) setScreen('chat')
  }

  return (
    <>
      {screen === 'select' && (
        <MemberSelect
          selected={selectedMember}
          onSelect={setSelectedMember}
          onStart={startChat}
          onStats={() => setScreen('stats')}
        />
      )}
      {screen === 'chat' && selectedMember && (
        <ChatScreen
          member={selectedMember}
          onBack={() => setScreen('select')}
          onStatsUpdate={handleStatsUpdate}
        />
      )}
      {screen === 'stats' && (
        <StatsScreen
          stats={stats}
          onBack={() => setScreen('select')}
        />
      )}
    </>
  )
}
