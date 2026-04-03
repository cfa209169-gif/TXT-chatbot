import { MEMBERS } from '../data.js'
import styles from './MemberSelect.module.css'

export default function MemberSelect({ selected, onSelect, onStart, onStats }) {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.badge}>TXT × 청소년 마음 건강 프로젝트</div>
        <h1 className={styles.title}>고민 상담소</h1>
        <p className={styles.sub}>TXT 멤버와 함께 마음을 나눠요</p>
      </div>

      <div className={styles.grid}>
        {MEMBERS.map(m => (
          <button
            key={m.id}
            className={`${styles.card} ${selected?.id === m.id ? styles.selected : ''}`}
            style={selected?.id === m.id ? { borderColor: m.color, background: m.bg } : {}}
            onClick={() => onSelect(m)}
          >
            <div className={styles.avatar} style={{ background: m.bg }}>
              <span className={styles.emoji}>{m.emoji}</span>
            </div>
            <div className={styles.name}>{m.name}</div>
            <div className={styles.desc}>{m.desc}</div>
            {selected?.id === m.id && (
              <div className={styles.check} style={{ background: m.color }}>✓</div>
            )}
          </button>
        ))}
      </div>

      <button
        className={styles.startBtn}
        disabled={!selected}
        onClick={onStart}
        style={selected ? { background: selected.color } : {}}
      >
        {selected ? `${selected.name}과 이야기 시작하기` : '멤버를 선택해주세요'}
      </button>

      <button className={styles.statsLink} onClick={onStats}>
        📊 고민 통계 보기
      </button>
    </div>
  )
}
