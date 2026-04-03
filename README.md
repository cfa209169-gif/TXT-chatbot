# TXT 고민 상담소 🌙

TXT 멤버와 함께하는 청소년 마음 건강 챗봇 프로토타입

## 시작하기

### 1. 패키지 설치
```bash
npm install
```

### 2. API 키 설정
`.env.example` 파일을 복사해서 `.env` 파일을 만들고 Anthropic API 키를 입력하세요.

```bash
cp .env.example .env
```

`.env` 파일 열고:
```
VITE_ANTHROPIC_API_KEY=sk-ant-여기에_실제_키_입력
```

### 3. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

## 기능

- **멤버 선택**: 연준, 수빈, 범규, 태현, 휴닝카이 중 선택
- **1:1 상담**: 각 멤버의 고유한 말투와 성격으로 대화
- **고민 통계**: 주제별(학업/교우관계/가족/진로/연애/기타), 멤버별 상담 수 집계
- **데이터 저장**: 브라우저 localStorage에 통계 자동 저장 (새로고침 후에도 유지)

## 폴더 구조

```
src/
├── App.jsx              # 메인 앱, 화면 전환 로직
├── data.js              # 멤버 정보, 페르소나, 통계 초기값
├── index.css            # 글로벌 스타일
├── main.jsx             # 진입점
└── components/
    ├── MemberSelect.jsx  # 멤버 선택 화면
    ├── ChatScreen.jsx    # 채팅 화면
    └── StatsScreen.jsx   # 통계 화면
```

## 다음 단계 (프로토타입 이후)

- [ ] 백엔드 DB 연동 (Supabase/Firebase) — 여러 사용자 통계 누적
- [ ] 고민 키워드 텍스트 마이닝
- [ ] 관리자 대시보드
- [ ] 모바일 앱 (React Native로 변환)
