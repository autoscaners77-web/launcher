"use client";
const projects = [
  { name: "ПланФакт", desc: "План-факт анализ продаж", icon: "P", url: "https://planfact-gold.vercel.app", color: "#3b82f6", active: true },
  { name: "Проект 2", desc: "Описание будущего проекта", icon: "2", url: "", color: "#a855f7", active: false },
  { name: "Проект 3", desc: "Описание будущего проекта", icon: "3", url: "", color: "#10b981", active: false },
];
export default function Home() {
  return (
    <div style={{ minHeight:"100vh", background:"#0f1117", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"system-ui,sans-serif" }}>
      <div style={{ textAlign:"center", padding:40 }}>
        <div style={{ fontSize:14, fontWeight:600, letterSpacing:4, textTransform:"uppercase", color:"rgba(255,255,255,0.35)", marginBottom:12 }}>Aton Tools</div>
        <h1 style={{ fontSize:42, fontWeight:800, color:"#fff", marginBottom:8 }}>Панель проектов</h1>
        <p style={{ fontSize:16, color:"rgba(255,255,255,0.4)", marginBottom:56 }}>Выберите проект для работы</p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24, maxWidth:780 }}>
          {projects.map((p,i) => (
            <div key={i} onClick={() => p.active && p.url ? window.open(p.url,"_blank") : alert(p.name+" не подключен")}
              style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:20, padding:"40px 28px 36px", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:16 }}>
              <div style={{ width:56, height:56, borderRadius:16, background:p.color+"25", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, fontWeight:800, color:p.color }}>{p.icon}</div>
              <div style={{ fontSize:18, fontWeight:800, color:"#fff" }}>{p.name}</div>
              <div style={{ fontSize:13, color:"rgba(255,255,255,0.4)", lineHeight:1.5 }}>{p.desc}</div>
              <div style={{ fontSize:11, fontWeight:600, letterSpacing:1, textTransform:"uppercase", padding:"4px 12px", borderRadius:100, background: p.active ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.08)", color: p.active ? "#34d399" : "rgba(255,255,255,0.35)" }}>
                {p.active ? "Активен" : "Скоро"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}