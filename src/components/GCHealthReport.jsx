import { useState, useEffect, useRef } from "react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
} from "recharts";
import {
  Activity, TrendingUp, Users, Search, ChevronRight,
  ArrowUpRight, ArrowDownRight, Calendar, Database, FileText,
  BarChart3, Heart, Shield, Eye, Brain, Bone, Pill, MapPin,
  Clock, ExternalLink, ChevronDown, Bookmark, Share2, Download,
  Filter, Zap, AlertTriangle, BookOpen, Award, Star, Thermometer,
  Sun, CloudRain, Snowflake, Leaf, Wind, Droplets, Moon, Coffee,
  Apple, Stethoscope, Baby, Flame, ChevronLeft,
} from "lucide-react";

// ─── Icon map: JSON의 string → Lucide 컴포넌트 ────────────────
const ICON_MAP = {
  Activity, TrendingUp, Users, Search, ChevronRight,
  ArrowUpRight, ArrowDownRight, Calendar, Database, FileText,
  BarChart3, Heart, Shield, Eye, Brain, Bone, Pill, MapPin,
  Clock, ExternalLink, ChevronDown, Bookmark, Share2, Download,
  Filter, Zap, AlertTriangle, BookOpen, Award, Star, Thermometer,
  Sun, CloudRain, Snowflake, Leaf, Wind, Droplets, Moon, Coffee,
  Apple, Stethoscope, Baby, Flame, ChevronLeft,
};
function resolveIcon(name) {
  return ICON_MAP[name] || Activity;
}

// ─── Constants ───────────────────────────────────────────────
const seasonColors = { winter: "#60a5fa", spring: "#a78bfa", summer: "#f59e0b", autumn: "#f97316" };
const seasonLabels = { winter: "겨울", spring: "봄", summer: "여름", autumn: "가을" };

// ─── Shared sub-components ───────────────────────────────────
function AnimatedNumber({ value, suffix = "", duration = 1500 }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = Date.now();
        const tick = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.floor(eased * value));
          if (progress < 1) requestAnimationFrame(tick);
          else setDisplay(value);
        };
        tick();
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration]);
  return <span ref={ref}>{display.toLocaleString()}{suffix}</span>;
}

function StatCard({ icon: iconName, label, value, suffix, change, changeDir, source }) {
  const Icon = resolveIcon(iconName);
  return (
    <div
      style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", borderRadius: 16, padding: "28px 24px", border: "1px solid rgba(255,255,255,0.06)", position: "relative", overflow: "hidden", transition: "transform 0.3s ease, box-shadow 0.3s ease", cursor: "default" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.3)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{ position: "absolute", top: -20, right: -20, width: 100, height: 100, borderRadius: "50%", background: "rgba(20,184,166,0.05)" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(20,184,166,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={18} color="#14b8a6" />
        </div>
        <span style={{ fontSize: 13, color: "#94a3b8", fontWeight: 500 }}>{label}</span>
      </div>
      <div style={{ fontSize: 32, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em", marginBottom: 8 }}>
        <AnimatedNumber value={value} suffix={suffix} />
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {changeDir === "up" ? <ArrowUpRight size={14} color="#14b8a6" /> : <ArrowDownRight size={14} color="#ef4444" />}
          <span style={{ fontSize: 12, color: changeDir === "up" ? "#14b8a6" : "#ef4444", fontWeight: 600 }}>{change}</span>
        </div>
        {source && <span style={{ fontSize: 10, color: "#475569", fontStyle: "italic" }}>{source}</span>}
      </div>
    </div>
  );
}

function SectionTitle({ icon: Icon, title, subtitle, action, onAction }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          {Icon && <Icon size={20} color="#14b8a6" />}
          <h2 style={{ fontSize: 22, fontWeight: 700, color: "#f1f5f9", margin: 0, letterSpacing: "-0.01em" }}>{title}</h2>
        </div>
        {subtitle && <p style={{ fontSize: 13, color: "#64748b", margin: 0, paddingLeft: 30 }}>{subtitle}</p>}
      </div>
      {action && (
        <button onClick={onAction} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, color: "#14b8a6", background: "rgba(20,184,166,0.08)", border: "1px solid rgba(20,184,166,0.2)", borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontWeight: 500, fontFamily: "'Noto Sans KR', sans-serif" }}>
          {action} <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#1e293b", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "12px 16px", boxShadow: "0 8px 24px rgba(0,0,0,0.4)" }}>
      <p style={{ margin: "0 0 6px 0", fontSize: 12, color: "#94a3b8", fontWeight: 500 }}>{label}</p>
      {payload.map((item, i) => (
        <p key={i} style={{ margin: "2px 0", fontSize: 13, color: item.color || "#e2e8f0", fontWeight: 600 }}>
          {item.name}: {typeof item.value === "number" ? item.value.toLocaleString() : item.value}
        </p>
      ))}
    </div>
  );
}

// ─── Monthly Report Modal ─────────────────────────────────────
function MonthlyReportDetail({ report, onClose }) {
  const Icon = resolveIcon(report.icon);
  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 1000, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} onClick={onClose}>
      <div style={{ background: "#0f172a", borderRadius: 20, maxWidth: 720, width: "100%", maxHeight: "90vh", overflow: "auto", border: "1px solid rgba(255,255,255,0.08)" }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: "32px 32px 24px", borderBottom: "1px solid rgba(255,255,255,0.06)", position: "relative" }}>
          <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: `radial-gradient(circle, ${report.color}15 0%, transparent 70%)` }} />
          <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, width: 32, height: 32, borderRadius: 8, background: "rgba(255,255,255,0.05)", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: `${report.color}15`, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${report.color}30` }}>
              <Icon size={24} color={report.color} />
            </div>
            <div>
              <div style={{ fontSize: 12, color: report.color, fontWeight: 600, letterSpacing: "0.05em" }}>
                {report.label} 월간 리포트 · {seasonLabels[report.season]}
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9", margin: 0 }}>{report.title}</h2>
            </div>
          </div>
          <p style={{ fontSize: 14, color: "#94a3b8", margin: 0 }}>{report.subtitle}</p>
        </div>
        <div style={{ padding: 32 }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
            {report.keywords.map((kw, i) => (
              <span key={i} style={{ fontSize: 12, color: report.color, background: `${report.color}10`, padding: "5px 14px", borderRadius: 20, border: `1px solid ${report.color}25` }}>#{kw}</span>
            ))}
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", borderRadius: 12, padding: 20, marginBottom: 24, borderLeft: `3px solid ${report.color}` }}>
            <h4 style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", margin: "0 0 8px 0" }}>리포트 개요</h4>
            <p style={{ fontSize: 14, color: "#94a3b8", margin: 0, lineHeight: 1.7 }}>{report.summary}</p>
          </div>
          <h4 style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0", marginBottom: 12 }}>수록 내용</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
            {report.sections.map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "12px 16px", background: "rgba(255,255,255,0.02)", borderRadius: 10 }}>
                <span style={{ width: 24, height: 24, borderRadius: 6, background: `${report.color}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: report.color, flexShrink: 0 }}>{i + 1}</span>
                <span style={{ fontSize: 14, color: "#cbd5e1", lineHeight: 1.5 }}>{s}</span>
              </div>
            ))}
          </div>
          <h4 style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0", marginBottom: 12 }}>활용 데이터</h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
            {report.dataSources.map((ds, i) => (
              <span key={i} style={{ fontSize: 12, color: "#94a3b8", background: "rgba(255,255,255,0.04)", padding: "6px 14px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)" }}>
                <Database size={11} style={{ verticalAlign: "middle", marginRight: 4 }} />{ds}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ flex: 1, padding: "14px 0", borderRadius: 12, background: `linear-gradient(135deg, ${report.color}, ${report.color}cc)`, border: "none", color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'Noto Sans KR', sans-serif" }}>리포트 전문 보기</button>
            <button style={{ padding: "14px 20px", borderRadius: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8", fontSize: 14, cursor: "pointer", fontFamily: "'Noto Sans KR', sans-serif", display: "flex", alignItems: "center", gap: 6 }}>
              <Download size={16} />PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Annual Report Modal ──────────────────────────────────────
function AnnualReportDetail({ report, onClose }) {
  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, zIndex: 1000, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} onClick={onClose}>
      <div style={{ background: "#0f172a", borderRadius: 20, maxWidth: 800, width: "100%", maxHeight: "90vh", overflow: "auto", border: "1px solid rgba(255,255,255,0.08)" }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: "48px 40px", position: "relative", overflow: "hidden", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: `linear-gradient(135deg, ${report.color}08, ${report.color}15, transparent)` }} />
          <div style={{ position: "absolute", top: -80, right: -80, width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, ${report.color}12 0%, transparent 70%)` }} />
          <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, width: 32, height: 32, borderRadius: 8, background: "rgba(255,255,255,0.05)", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 6, background: `${report.color}15`, border: `1px solid ${report.color}30`, marginBottom: 20 }}>
              <Award size={14} color={report.color} />
              <span style={{ fontSize: 12, color: report.color, fontWeight: 600 }}>{report.edition} · 연간보고서</span>
            </div>
            <h1 style={{ fontSize: 32, fontWeight: 900, color: "#f1f5f9", margin: "0 0 4px 0", letterSpacing: "-0.03em" }}>{report.title}</h1>
            <p style={{ fontSize: 14, color: "#64748b", margin: "0 0 16px 0" }}>{report.englishTitle}</p>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#e2e8f0", lineHeight: 1.5, padding: "16px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              "{report.theme}"
            </div>
          </div>
        </div>
        <div style={{ padding: "32px 40px" }}>
          <p style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.8, marginBottom: 32 }}>{report.coverDesc}</p>
          <div style={{ background: `${report.color}08`, borderRadius: 14, padding: 24, marginBottom: 32, border: `1px solid ${report.color}15` }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: report.color, margin: "0 0 16px 0", display: "flex", alignItems: "center", gap: 8 }}>
              <Star size={16} /> Key Findings
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {report.keyFindings.map((f, i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <span style={{ width: 22, height: 22, borderRadius: 6, background: `${report.color}20`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: report.color, flexShrink: 0 }}>{i + 1}</span>
                  <span style={{ fontSize: 14, color: "#e2e8f0", lineHeight: 1.6 }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "#e2e8f0", marginBottom: 16 }}>목차</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 32 }}>
            {report.chapters.map((ch, i) => (
              <div key={i}
                style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 18px", background: "rgba(255,255,255,0.02)", borderRadius: 10, cursor: "pointer" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.04)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.02)"}
              >
                <span style={{ fontSize: 14, fontWeight: 700, color: report.color, minWidth: 24 }}>{ch.num}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0" }}>{ch.title}</div>
                  {ch.desc && <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{ch.desc}</div>}
                </div>
                <ChevronRight size={14} color="#475569" style={{ marginLeft: "auto" }} />
              </div>
            ))}
          </div>
          {report.methodology && (
            <div style={{ background: "rgba(255,255,255,0.02)", borderRadius: 12, padding: 20, marginBottom: 32 }}>
              <h4 style={{ fontSize: 13, fontWeight: 600, color: "#94a3b8", margin: "0 0 8px 0", letterSpacing: "0.05em" }}>조사 방법론</h4>
              <p style={{ fontSize: 13, color: "#64748b", margin: 0, lineHeight: 1.7 }}>{report.methodology}</p>
            </div>
          )}
          <div style={{ display: "flex", gap: 12 }}>
            <button style={{ flex: 1, padding: "16px 0", borderRadius: 12, background: `linear-gradient(135deg, ${report.color}, ${report.color}cc)`, border: "none", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", fontFamily: "'Noto Sans KR', sans-serif", boxShadow: `0 4px 16px ${report.color}30` }}>보고서 전문 보기</button>
            <button style={{ padding: "16px 24px", borderRadius: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8", fontSize: 14, cursor: "pointer", fontFamily: "'Noto Sans KR', sans-serif", display: "flex", alignItems: "center", gap: 6 }}><Download size={16} />PDF</button>
            <button style={{ padding: "16px 24px", borderRadius: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8", fontSize: 14, cursor: "pointer", fontFamily: "'Noto Sans KR', sans-serif", display: "flex", alignItems: "center", gap: 6 }}><Share2 size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────
export default function GCHealthReport({ data }) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [searchOpen, setSearchOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [selectedAnnual, setSelectedAnnual] = useState(null);
  const [seasonFilter, setSeasonFilter] = useState("all");

  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);

  const {
    meta,
    stats,
    monthlyCheckupTrend,
    diseasePrevalence,
    ageGroupData,
    searchTrendData,
    regionalData,
    radarData,
    weeklyReports,
    monthlyReports,
    annualReports,
    dataSources,
  } = data;

  const tabs = [
    { id: "dashboard", label: "대시보드",    icon: BarChart3  },
    { id: "monthly",   label: "월간 리포트", icon: Calendar   },
    { id: "annual",    label: "연간 보고서", icon: BookOpen   },
    { id: "trends",    label: "트렌드",      icon: TrendingUp },
    { id: "data",      label: "데이터 소스", icon: Database   },
  ];

  const filteredMonthly = seasonFilter === "all"
    ? monthlyReports
    : monthlyReports.filter(r => r.season === seasonFilter);

  return (
    <div style={{ fontFamily: "'Noto Sans KR', sans-serif", background: "#0f172a", minHeight: "100vh", color: "#e2e8f0", opacity: loaded ? 1 : 0, transition: "opacity 0.6s ease" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      `}</style>

      {/* Modals */}
      {selectedMonth !== null && (
        <MonthlyReportDetail
          report={monthlyReports[selectedMonth]}
          onClose={() => setSelectedMonth(null)}
        />
      )}
      {selectedAnnual !== null && (
        <AnnualReportDetail
          report={annualReports[selectedAnnual]}
          onClose={() => setSelectedAnnual(null)}
        />
      )}

      {/* ── Header ── */}
      <header style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(15,23,42,0.85)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg, #14b8a6, #0ea5e9)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(20,184,166,0.3)" }}>
              <Heart size={18} color="#fff" strokeWidth={2.5} />
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9", lineHeight: 1.2 }}>{meta.reportTitle}</div>
              <div style={{ fontSize: 10, color: "#14b8a6", fontWeight: 500, letterSpacing: "0.05em" }}>{meta.reportSubtitle}</div>
            </div>
          </div>
          <nav style={{ display: "flex", gap: 2 }}>
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8, border: "none",
                background: activeTab === tab.id ? "rgba(20,184,166,0.12)" : "transparent",
                color: activeTab === tab.id ? "#14b8a6" : "#94a3b8",
                fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "'Noto Sans KR', sans-serif", transition: "all 0.2s",
              }}><tab.icon size={15} />{tab.label}</button>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button onClick={() => setSearchOpen(!searchOpen)} style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <Search size={16} color="#94a3b8" />
            </button>
            <button style={{ padding: "8px 20px", borderRadius: 8, background: "linear-gradient(135deg, #14b8a6, #0ea5e9)", border: "none", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Noto Sans KR', sans-serif" }}>구독하기</button>
          </div>
        </div>
      </header>

      {/* ── Main ── */}
      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 24px" }}>

        {/* ════════ DASHBOARD TAB ════════ */}
        {activeTab === "dashboard" && (
          <>
            {/* Hero */}
            <section style={{ position: "relative", overflow: "hidden", marginBottom: 48 }}>
              <div style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(20,184,166,0.08) 0%, transparent 70%)", filter: "blur(40px)" }} />
              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 20, background: "rgba(20,184,166,0.08)", border: "1px solid rgba(20,184,166,0.15)", marginBottom: 24 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#14b8a6", animation: "pulse 2s infinite" }} />
                  <span style={{ fontSize: 12, color: "#14b8a6", fontWeight: 500 }}>실시간 업데이트 · {meta.lastUpdated}</span>
                </div>
                <h1 style={{ fontSize: 40, fontWeight: 900, color: "#f1f5f9", lineHeight: 1.3, marginBottom: 16, letterSpacing: "-0.03em", maxWidth: 700 }}>
                  데이터로 보는<br />
                  <span style={{ background: "linear-gradient(135deg, #14b8a6, #0ea5e9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>대한민국 건강 인사이트</span>
                </h1>
                <p style={{ fontSize: 16, color: "#94a3b8", lineHeight: 1.7, maxWidth: 600, marginBottom: 32 }}>
                  {meta.heroDescription}
                </p>
              </div>
            </section>

            {/* Stat Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 48 }}>
              {stats.map((s, i) => <StatCard key={i} {...s} />)}
            </div>

            {/* Charts Row */}
            <SectionTitle icon={BarChart3} title="건강 데이터 현황" subtitle="GC케어 건강검진 및 공공데이터 기반 분석" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 48 }}>
              {/* Area Chart */}
              <div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", borderRadius: 16, padding: 24, border: "1px solid rgba(255,255,255,0.06)" }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: "#e2e8f0", margin: "0 0 4px 0" }}>월별 건강검진 수검 추이</h3>
                <p style={{ fontSize: 11, color: "#64748b", margin: "0 0 20px 0" }}>출처: GC케어 건강검진 데이터</p>
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={monthlyCheckupTrend}>
                    <defs>
                      <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#14b8a6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="abnGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="total"    name="전체 수검자" stroke="#14b8a6" fill="url(#totalGrad)" strokeWidth={2} />
                    <Area type="monotone" dataKey="abnormal" name="이상소견"    stroke="#ef4444" fill="url(#abnGrad)"  strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              {/* Disease Bar */}
              <div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", borderRadius: 16, padding: 24, border: "1px solid rgba(255,255,255,0.06)" }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: "#e2e8f0", margin: "0 0 4px 0" }}>주요 질환별 이상소견율</h3>
                <p style={{ fontSize: 11, color: "#64748b", margin: "0 0 20px 0" }}>출처: GC케어 건강검진 데이터</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {diseasePrevalence.map((d, i) => (
                    <div key={i}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 500 }}>{d.name}</span>
                        <span style={{ fontSize: 13, color: d.color, fontWeight: 700 }}>{d.value}%</span>
                      </div>
                      <div style={{ height: 8, background: "rgba(255,255,255,0.04)", borderRadius: 4, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${d.value}%`, background: `linear-gradient(90deg, ${d.color}, ${d.color}88)`, borderRadius: 4 }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Latest Reports */}
            <SectionTitle icon={FileText} title="최신 리포트" subtitle="주간·월간·연간 리포트 최신호" action="전체 보기" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 48 }}>
              {weeklyReports.map(report => (
                <div key={report.id}
                  style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", borderRadius: 14, padding: 24, border: "1px solid rgba(255,255,255,0.06)", transition: "all 0.3s", cursor: "pointer" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(20,184,166,0.3)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                    <span style={{ fontSize: 11, color: "#64748b" }}>{report.date}</span>
                    <span style={{ fontSize: 11, color: "#94a3b8", background: "rgba(255,255,255,0.05)", padding: "2px 8px", borderRadius: 4 }}>{report.category}</span>
                    {report.badge && <span style={{ fontSize: 10, fontWeight: 700, color: "#14b8a6", background: "rgba(20,184,166,0.12)", padding: "2px 8px", borderRadius: 4 }}>{report.badge}</span>}
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: "#e2e8f0", margin: "0 0 10px 0", lineHeight: 1.5 }}>{report.title}</h3>
                  <p style={{ fontSize: 13, color: "#94a3b8", margin: "0 0 14px 0", lineHeight: 1.6 }}>{report.summary}</p>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {report.tags.map((tag, i) => <span key={i} style={{ fontSize: 11, color: "#14b8a6", background: "rgba(20,184,166,0.08)", padding: "3px 10px", borderRadius: 20, border: "1px solid rgba(20,184,166,0.15)" }}>#{tag}</span>)}
                  </div>
                </div>
              ))}
            </div>

            {/* Annual teaser */}
            <div onClick={() => setSelectedAnnual(0)}
              style={{ background: "linear-gradient(135deg, rgba(20,184,166,0.06) 0%, rgba(14,165,233,0.06) 100%)", borderRadius: 20, padding: "36px 40px", border: "1px solid rgba(20,184,166,0.12)", cursor: "pointer", position: "relative", overflow: "hidden", marginBottom: 48, transition: "all 0.3s" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(20,184,166,0.3)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(20,184,166,0.12)"}
            >
              <div style={{ position: "absolute", top: -60, right: -60, width: 250, height: 250, borderRadius: "50%", background: "radial-gradient(circle, rgba(20,184,166,0.1) 0%, transparent 70%)" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <Award size={18} color="#14b8a6" />
                <span style={{ fontSize: 13, color: "#14b8a6", fontWeight: 600 }}>연간보고서 제1호 · {meta.currentYear}</span>
              </div>
              <h2 style={{ fontSize: 24, fontWeight: 800, color: "#f1f5f9", margin: "0 0 8px 0" }}>{annualReports[0].title}</h2>
              <p style={{ fontSize: 14, color: "#94a3b8", margin: "0 0 16px 0", maxWidth: 600, lineHeight: 1.6 }}>"{annualReports[0].theme}"</p>
              <span style={{ fontSize: 13, color: "#14b8a6", fontWeight: 500, display: "flex", alignItems: "center", gap: 4 }}>자세히 보기 <ChevronRight size={14} /></span>
            </div>
          </>
        )}

        {/* ════════ MONTHLY TAB ════════ */}
        {activeTab === "monthly" && (
          <>
            <SectionTitle icon={Calendar} title="월간 건강 리포트 캘린더" subtitle="매월 계절·시의성에 맞는 심층 건강 분석 리포트를 발행합니다" />
            <div style={{ display: "flex", gap: 8, marginBottom: 32, flexWrap: "wrap" }}>
              {[
                { id: "all",    label: "전체 (12개월)",  color: "#94a3b8" },
                { id: "spring", label: "봄 (3~5월)",     color: seasonColors.spring  },
                { id: "summer", label: "여름 (6~8월)",   color: seasonColors.summer  },
                { id: "autumn", label: "가을 (9~11월)",  color: seasonColors.autumn  },
                { id: "winter", label: "겨울 (12~2월)",  color: seasonColors.winter  },
              ].map(f => (
                <button key={f.id} onClick={() => setSeasonFilter(f.id)} style={{
                  padding: "8px 18px", borderRadius: 20,
                  border: `1px solid ${seasonFilter === f.id ? f.color : "rgba(255,255,255,0.08)"}`,
                  background: seasonFilter === f.id ? `${f.color}15` : "transparent",
                  color: seasonFilter === f.id ? f.color : "#64748b",
                  fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "'Noto Sans KR', sans-serif", transition: "all 0.2s",
                }}>{f.label}</button>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16, marginBottom: 48 }}>
              {filteredMonthly.map((report) => {
                const Icon = resolveIcon(report.icon);
                const isCurrentMonth = report.month === meta.currentMonth;
                return (
                  <div key={report.month} onClick={() => setSelectedMonth(report.month - 1)}
                    style={{
                      background: isCurrentMonth ? `linear-gradient(135deg, ${report.color}08, ${report.color}12)` : "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
                      borderRadius: 16, padding: 24,
                      border: isCurrentMonth ? `1px solid ${report.color}30` : "1px solid rgba(255,255,255,0.06)",
                      cursor: "pointer", transition: "all 0.3s", position: "relative", overflow: "hidden",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 12px 32px ${report.color}15`; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    {isCurrentMonth && (
                      <div style={{ position: "absolute", top: 12, right: 12, fontSize: 10, fontWeight: 700, color: "#fff", background: report.color, padding: "3px 10px", borderRadius: 4 }}>이번 달</div>
                    )}
                    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                      <div style={{ width: 48, height: 48, borderRadius: 14, background: `${report.color}12`, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${report.color}20` }}>
                        <Icon size={22} color={report.color} />
                      </div>
                      <div>
                        <div style={{ fontSize: 11, color: seasonColors[report.season], fontWeight: 600, letterSpacing: "0.05em", marginBottom: 2 }}>{report.label} · {seasonLabels[report.season]}</div>
                        <h3 style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9", margin: 0 }}>{report.title}</h3>
                      </div>
                    </div>
                    <p style={{ fontSize: 13, color: "#94a3b8", margin: "0 0 16px 0", lineHeight: 1.6 }}>{report.subtitle}</p>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {report.keywords.map((kw, i) => (
                        <span key={i} style={{ fontSize: 11, color: report.color, background: `${report.color}10`, padding: "3px 10px", borderRadius: 20, border: `1px solid ${report.color}20` }}>#{kw}</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* ════════ ANNUAL TAB ════════ */}
        {activeTab === "annual" && (
          <>
            <SectionTitle icon={BookOpen} title="연간 보고서" subtitle="매년 발행되는 GC케어 국민건강 종합 보고서" />
            <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 48 }}>
              {annualReports.map((report, i) => (
                <div key={i} onClick={() => setSelectedAnnual(i)}
                  style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", borderRadius: 20, padding: "32px 36px", border: "1px solid rgba(255,255,255,0.06)", cursor: "pointer", position: "relative", overflow: "hidden", transition: "all 0.3s" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `${report.color}30`; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "40%", background: `linear-gradient(90deg, transparent, ${report.color}05)` }} />
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 24 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: report.color, background: `${report.color}15`, padding: "4px 12px", borderRadius: 6, border: `1px solid ${report.color}25` }}>{report.edition}</span>
                        <span style={{ fontSize: 11, color: "#64748b" }}>{report.year}</span>
                      </div>
                      <h2 style={{ fontSize: 24, fontWeight: 800, color: "#f1f5f9", margin: "0 0 8px 0", letterSpacing: "-0.02em" }}>{report.title}</h2>
                      <p style={{ fontSize: 13, color: "#64748b", margin: "0 0 16px 0" }}>{report.englishTitle}</p>
                      <p style={{ fontSize: 14, color: "#94a3b8", margin: 0, maxWidth: 600, lineHeight: 1.6 }}>"{report.theme}"</p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12, flexShrink: 0 }}>
                      <div style={{ width: 56, height: 56, borderRadius: 16, background: `${report.color}12`, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${report.color}20` }}>
                        <BookOpen size={24} color={report.color} />
                      </div>
                      <span style={{ fontSize: 13, color: report.color, fontWeight: 500, display: "flex", alignItems: "center", gap: 4 }}>자세히 보기 <ChevronRight size={14} /></span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ════════ TRENDS TAB ════════ */}
        {activeTab === "trends" && (
          <>
            <SectionTitle icon={TrendingUp} title="건강 트렌드 분석" subtitle="검색 데이터와 진료 데이터로 분석한 건강 관심 트렌드" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 48 }}>
              <div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", borderRadius: 16, padding: 24, border: "1px solid rgba(255,255,255,0.06)" }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: "#e2e8f0", margin: "0 0 4px 0" }}>건강 키워드 검색 트렌드</h3>
                <p style={{ fontSize: 11, color: "#64748b", margin: "0 0 20px 0" }}>출처: 네이버 검색트렌드</p>
                <ResponsiveContainer width="100%" height={240}>
                  <LineChart data={searchTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="week" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="건강검진" stroke="#14b8a6" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="당뇨"     stroke="#0ea5e9" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="혈압"     stroke="#8b5cf6" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="다이어트" stroke="#f59e0b" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", borderRadius: 16, padding: 24, border: "1px solid rgba(255,255,255,0.06)" }}>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: "#e2e8f0", margin: "0 0 4px 0" }}>연령대·성별 이상소견율</h3>
                <p style={{ fontSize: 11, color: "#64748b", margin: "0 0 20px 0" }}>출처: GC케어 + 심평원</p>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={ageGroupData} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="age"  tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} unit="%" />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="male"   name="남성" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="female" name="여성" fill="#ec4899" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <SectionTitle icon={MapPin} title="권역별 건강 지수" subtitle="광역시·도 건강검진 이상소견율 기반" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, marginBottom: 48 }}>
              {regionalData.map((r, i) => (
                <div key={i} style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", borderRadius: 14, padding: "20px 16px", textAlign: "center", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ fontSize: 13, color: "#94a3b8", fontWeight: 500, marginBottom: 8 }}>{r.region}</div>
                  <div style={{ fontSize: 28, fontWeight: 700, color: r.score >= 75 ? "#14b8a6" : r.score >= 70 ? "#f59e0b" : "#ef4444", marginBottom: 6 }}>{r.score}</div>
                  <div style={{ height: 4, background: "rgba(255,255,255,0.04)", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${r.score}%`, background: r.score >= 75 ? "#14b8a6" : r.score >= 70 ? "#f59e0b" : "#ef4444", borderRadius: 2 }} />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ════════ DATA SOURCES TAB ════════ */}
        {activeTab === "data" && (
          <>
            <SectionTitle icon={Database} title="데이터 소스" subtitle="국민건강리포트의 신뢰성을 담보하는 데이터 출처" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 48 }}>
              {dataSources.map((ds, i) => {
                const DSIcon = resolveIcon(ds.icon);
                return (
                  <div key={i}
                    style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)", borderRadius: 16, padding: 24, border: "1px solid rgba(255,255,255,0.06)", transition: "all 0.3s" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = `${ds.color}40`}
                    onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, background: `${ds.color}12`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <DSIcon size={20} color={ds.color} />
                      </div>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: "#e2e8f0" }}>{ds.name}</div>
                        <div style={{ fontSize: 12, color: "#64748b" }}>{ds.desc}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", borderRadius: 14, padding: 24, border: "1px solid rgba(255,255,255,0.06)" }}>
              <h4 style={{ fontSize: 14, fontWeight: 600, color: "#e2e8f0", marginBottom: 12 }}>데이터 거버넌스 원칙</h4>
              <p style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.8 }}>
                모든 건강검진 데이터는 개인정보보호법 및 보건의료 데이터 활용 가이드라인에 따라 비식별화 처리됩니다.
                통계 산출 시 최소 집단 크기(k-익명성)를 준수하며, 데이터심의위원회(DRB)의 사전 승인을 거쳐 분석됩니다.
                외부 공공데이터는 각 기관의 공식 공개 API 또는 공식 통계를 활용합니다.
              </p>
            </div>
          </>
        )}

        {/* ── Newsletter CTA ── */}
        <div style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #1a1a2e 100%)", borderRadius: 20, padding: "48px 40px", textAlign: "center", border: "1px solid rgba(255,255,255,0.06)", marginTop: 48, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -80, left: "50%", transform: "translateX(-50%)", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(20,184,166,0.06) 0%, transparent 70%)" }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <h2 style={{ fontSize: 26, fontWeight: 800, color: "#f1f5f9", marginBottom: 12 }}>매주 건강 인사이트를 받아보세요</h2>
            <p style={{ fontSize: 14, color: "#94a3b8", marginBottom: 28, maxWidth: 480, marginLeft: "auto", marginRight: "auto", lineHeight: 1.6 }}>
              GC케어 국민건강리포트를 이메일로 구독하세요. 주간·월간 리포트와 연간 보고서 발간 소식을 가장 먼저 받아보실 수 있습니다.
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", maxWidth: 460, margin: "0 auto" }}>
              <input type="email" placeholder="이메일 주소를 입력하세요" style={{ flex: 1, padding: "14px 20px", borderRadius: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#e2e8f0", fontSize: 14, outline: "none", fontFamily: "'Noto Sans KR', sans-serif" }} />
              <button style={{ padding: "14px 28px", borderRadius: 12, background: "linear-gradient(135deg, #14b8a6, #0ea5e9)", border: "none", color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'Noto Sans KR', sans-serif" }}>구독</button>
            </div>
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "40px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 32 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg, #14b8a6, #0ea5e9)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Heart size={14} color="#fff" />
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9" }}>{meta.reportTitle}</span>
              </div>
              <p style={{ fontSize: 12, color: "#64748b", lineHeight: 1.7, maxWidth: 300 }}>GC케어는 대한민국 국민의 건강한 삶을 위해 신뢰할 수 있는 건강 데이터와 인사이트를 제공합니다.</p>
            </div>
            <div>
              <h4 style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", marginBottom: 12, letterSpacing: "0.05em" }}>리포트</h4>
              {["주간 리포트", "월간 심층분석", "연간 보고서", "특별 리포트"].map((item, i) => (
                <a key={i} href="#" style={{ display: "block", fontSize: 13, color: "#64748b", textDecoration: "none", padding: "4px 0" }}>{item}</a>
              ))}
            </div>
            <div>
              <h4 style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", marginBottom: 12, letterSpacing: "0.05em" }}>데이터</h4>
              {["건강검진 통계", "검색 트렌드", "오픈 데이터"].map((item, i) => (
                <a key={i} href="#" style={{ display: "block", fontSize: 13, color: "#64748b", textDecoration: "none", padding: "4px 0" }}>{item}</a>
              ))}
            </div>
            <div>
              <h4 style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", marginBottom: 12, letterSpacing: "0.05em" }}>About</h4>
              {["GC케어 소개", "데이터 정책", "이용약관", "문의하기"].map((item, i) => (
                <a key={i} href="#" style={{ display: "block", fontSize: 13, color: "#64748b", textDecoration: "none", padding: "4px 0" }}>{item}</a>
              ))}
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.04)", paddingTop: 20, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <span style={{ fontSize: 11, color: "#475569" }}>© {meta.currentYear} GC케어. All rights reserved. 녹십자홀딩스 계열</span>
            <span style={{ fontSize: 11, color: "#475569" }}>본 리포트의 데이터는 비식별화 처리되어 개인정보보호법을 준수합니다.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
