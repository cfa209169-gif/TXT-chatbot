import { MEMBERS, TOPICS } from '../data.js'
import styles from './StatsScreen.module.css'

export default function StatsScreen({ stats, onBack }) {
  const maxTopic = Math.max(...Object.values(stats.topics), 1)
  const topTopic = Object.entries(stats.topics).sort((a, b) => b[1] - a[1])[0]
  const topMember = Object.entries(stats.members).sort((a, b) => b[1] - a[1])[0]

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button className={styles.backBtn} onClick={onBack}>←</button>
        <h2 className={styles.title}>고민 통계 현황</h2>
      </header>

      <div className={styles.cards}>
        <div className={styles.card}>
          <div className={styles.cardLabel}>총 상담 횟수</div>
          <div className={styles.cardValue}>{stats.total}<span className={styles.unit}>회</span></div>
        </div>
        <div className={styles.card}>
          <div className={styles.cardLabel}>가장 많은 고민</div>
          <div className={styles.cardValue} style={{ fontSize: 20 }}>
            {topTopic[1] > 0 ? topTopic[0] : '-'}
          </div>
        </div>
        <div className={styles.card}>
          <div className={styles.cardLabel}>인기 멤버</div>
          <div className={styles.cardValue} style={{ fontSize: 20 }}>
            {topMember[1] > 0 ? topMember[0] : '-'}
          </div>
        </div>
      </div>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>주제별 분포</h3>
        <div className={styles.topicList}>
          {TOPICS.map(t => (
            <div key={t} className={styles.topicRow}>
              <span className={styles.topicLabel}>{t}</span>
              <div className={styles.barWrap}>
                <div
                  className={styles.bar}
                  style={{ width: `${Math.round((stats.topics[t] / maxTopic) * 100)}%` }}
                />
              </div>
              <span className={styles.topicCount}>{stats.topics[t]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>멤버별 상담 수</h3>
        <div className={styles.memberList}>
          {MEMBERS.map(m => (
            <div key={m.id} className={styles.memberRow} style={{ borderColor: m.color + '40' }}>
              <div className={styles.memberAvatar} style={{ background: m.bg }}>{m.emoji}</div>
              <span className={styles.memberName}>{m.name}</span>
              <span className={styles.memberCount} style={{ color: m.color }}>
                {stats.members[m.name]}회
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
