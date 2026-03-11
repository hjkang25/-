import { useState, useEffect } from "react";
import GCHealthReport from "./components/GCHealthReport.jsx";

// ─────────────────────────────────────────────────────────────
// App: 데이터를 public/data/report-data.json에서 fetch하여
//      GCHealthReport 컴포넌트에 props로 전달합니다.
//
// 매주 업데이트할 파일: public/data/report-data.json
// 디자인 수정 파일: src/components/GCHealthReport.jsx
// ─────────────────────────────────────────────────────────────

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/data/report-data.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setData)
      .catch((err) => {
        console.error("데이터 로드 실패:", err);
        setError(err.message);
      });
  }, []);

  if (error) {
    return (
      <div style={{
        fontFamily: "'Noto Sans KR', sans-serif",
        background: "#0f172a",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#ef4444",
        fontSize: 14,
      }}>
        ⚠️ 데이터 로드 오류: {error}
      </div>
    );
  }

  if (!data) {
    return (
      <div style={{
        fontFamily: "'Noto Sans KR', sans-serif",
        background: "#0f172a",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#14b8a6",
        fontSize: 14,
        gap: 10,
      }}>
        <span style={{ fontSize: 20, animation: "spin 1s linear infinite" }}>⟳</span>
        데이터를 불러오는 중...
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return <GCHealthReport data={data} />;
}
