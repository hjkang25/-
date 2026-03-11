# GC 국민건강리포트

GC케어 × 녹십자 국민건강리포트 프론트엔드 프로젝트

---

## 📁 프로젝트 구조

```
gc-health-report/
├── public/
│   └── data/
│       └── report-data.json   ← ✅ 매주 이 파일만 업데이트
├── src/
│   ├── App.jsx                ← 데이터 fetch 담당
│   ├── main.jsx
│   └── components/
│       └── GCHealthReport.jsx ← 디자인 엔진 (건드리지 않아도 됨)
├── index.html
├── package.json
└── vite.config.js
```

---

## 🔄 매주 업데이트 방법 (GitHub 웹에서)

1. GitHub 저장소 → `public/data/report-data.json` 파일 클릭
2. 우측 상단 연필(✏️) 아이콘 클릭
3. 업데이트할 필드 수정 (아래 참고)
4. **Commit changes** 클릭
5. Vercel이 자동으로 배포 완료 (~1분 소요)

### 주요 업데이트 필드

| 필드 | 위치 | 설명 |
|------|------|------|
| `meta.lastUpdated` | 최상단 | 업데이트 날짜 표시 |
| `weeklyReports` | 배열 | 최신 주간 리포트 카드 (최신 항목에 `"badge": "NEW"`) |
| `stats` | 배열 | 상단 4개 지표 숫자 |
| `monthlyCheckupTrend` | 배열 | 월별 수검 차트 데이터 |
| `diseasePrevalence` | 배열 | 질환별 이상소견율 바 |

---

## 💻 로컬 개발 (VS Code)

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

---

## 🚀 Vercel 배포 설정

| 항목 | 값 |
|------|-----|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

> GitHub 저장소 연결 후 main 브랜치에 push할 때마다 자동 배포됩니다.

---

## 🔌 백엔드 연결 (추후)

데이터를 API로 받아오려면 `src/App.jsx`의 fetch URL만 변경하면 됩니다:

```js
// 현재 (정적 JSON)
fetch("/data/report-data.json")

// 추후 백엔드 API 연결 시
fetch("https://api.gccare.co.kr/v1/health-report/latest")
```

컴포넌트(`GCHealthReport.jsx`)는 전혀 수정 불필요합니다.
