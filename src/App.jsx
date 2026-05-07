import { useState, useEffect, useCallback } from "react";

// ─── DATA: Exercise Library ───────────────────────────────────────────────────
const EXERCISE_LIBRARY = {
  "Pecho": [
    { id: "press_banca", name: "Press de Banca", type: "fuerza", muscle: "Pecho" },
    { id: "press_banca_inc", name: "Press de Banca Inclinado", type: "fuerza", muscle: "Pecho" },
    { id: "press_banca_dec", name: "Press de Banca Declinado", type: "fuerza", muscle: "Pecho" },
    { id: "aperturas", name: "Aperturas con Mancuernas", type: "fuerza", muscle: "Pecho" },
    { id: "press_mancuernas", name: "Press con Mancuernas", type: "fuerza", muscle: "Pecho" },
    { id: "fondos_pecho", name: "Fondos (Dips) para Pecho", type: "fuerza", muscle: "Pecho" },
    { id: "crossover", name: "Crossover en Polea", type: "fuerza", muscle: "Pecho" },
    { id: "pullover", name: "Pullover con Mancuerna", type: "fuerza", muscle: "Pecho" },
  ],
  "Espalda": [
    { id: "dominadas", name: "Dominadas (Pull-ups)", type: "fuerza", muscle: "Espalda" },
    { id: "remo_barra", name: "Remo con Barra", type: "fuerza", muscle: "Espalda" },
    { id: "remo_mancuerna", name: "Remo con Mancuerna", type: "fuerza", muscle: "Espalda" },
    { id: "jalon_polea", name: "Jalón al Pecho en Polea", type: "fuerza", muscle: "Espalda" },
    { id: "peso_muerto", name: "Peso Muerto (Deadlift)", type: "fuerza", muscle: "Espalda" },
    { id: "hiperextensiones", name: "Hiperextensiones", type: "fuerza", muscle: "Espalda" },
    { id: "remo_polea", name: "Remo en Polea Baja", type: "fuerza", muscle: "Espalda" },
    { id: "face_pull", name: "Face Pull en Polea", type: "fuerza", muscle: "Espalda" },
  ],
  "Hombros": [
    { id: "press_militar", name: "Press Militar", type: "fuerza", muscle: "Hombros" },
    { id: "press_arnold", name: "Press Arnold", type: "fuerza", muscle: "Hombros" },
    { id: "elevaciones_lat", name: "Elevaciones Laterales", type: "fuerza", muscle: "Hombros" },
    { id: "elevaciones_front", name: "Elevaciones Frontales", type: "fuerza", muscle: "Hombros" },
    { id: "pajaros", name: "Pájaros (Posterior)", type: "fuerza", muscle: "Hombros" },
    { id: "upright_row", name: "Remo al Mentón", type: "fuerza", muscle: "Hombros" },
  ],
  "Bíceps": [
    { id: "curl_barra", name: "Curl con Barra", type: "fuerza", muscle: "Bíceps" },
    { id: "curl_mancuernas", name: "Curl con Mancuernas", type: "fuerza", muscle: "Bíceps" },
    { id: "curl_martillo", name: "Curl Martillo", type: "fuerza", muscle: "Bíceps" },
    { id: "curl_concentrado", name: "Curl Concentrado", type: "fuerza", muscle: "Bíceps" },
    { id: "curl_polea", name: "Curl en Polea", type: "fuerza", muscle: "Bíceps" },
    { id: "curl_predicador", name: "Curl en Predicador (Scott)", type: "fuerza", muscle: "Bíceps" },
  ],
  "Tríceps": [
    { id: "fondos_triceps", name: "Fondos (Dips) para Tríceps", type: "fuerza", muscle: "Tríceps" },
    { id: "press_frances", name: "Press Francés (Skullcrusher)", type: "fuerza", muscle: "Tríceps" },
    { id: "extension_polea", name: "Extensión en Polea Alta", type: "fuerza", muscle: "Tríceps" },
    { id: "patada_triceps", name: "Patada de Tríceps", type: "fuerza", muscle: "Tríceps" },
    { id: "extension_mancuerna", name: "Extensión sobre Cabeza", type: "fuerza", muscle: "Tríceps" },
    { id: "press_cerrado", name: "Press de Banca Cerrado", type: "fuerza", muscle: "Tríceps" },
  ],
  "Piernas": [
    { id: "sentadilla", name: "Sentadilla (Squat)", type: "fuerza", muscle: "Piernas" },
    { id: "sentadilla_sumo", name: "Sentadilla Sumo", type: "fuerza", muscle: "Piernas" },
    { id: "prensa", name: "Prensa de Pierna", type: "fuerza", muscle: "Piernas" },
    { id: "extensiones_cuad", name: "Extensión de Cuádriceps", type: "fuerza", muscle: "Piernas" },
    { id: "curl_femoral", name: "Curl Femoral (Isquio)", type: "fuerza", muscle: "Piernas" },
    { id: "peso_muerto_rumano", name: "Peso Muerto Rumano", type: "fuerza", muscle: "Piernas" },
    { id: "estocada", name: "Estocadas (Lunges)", type: "fuerza", muscle: "Piernas" },
    { id: "hip_thrust", name: "Hip Thrust (Glúteos)", type: "fuerza", muscle: "Piernas" },
    { id: "sentadilla_bulgara", name: "Sentadilla Búlgara", type: "fuerza", muscle: "Piernas" },
    { id: "elevacion_gemelos", name: "Elevación de Gemelos (Calf Raise)", type: "fuerza", muscle: "Piernas" },
  ],
  "Abdomen": [
    { id: "crunch", name: "Crunch Abdominal", type: "fuerza", muscle: "Abdomen" },
    { id: "plancha", name: "Plancha (Plank)", type: "tiempo", muscle: "Abdomen" },
    { id: "elevacion_piernas", name: "Elevación de Piernas", type: "fuerza", muscle: "Abdomen" },
    { id: "russian_twist", name: "Russian Twist", type: "fuerza", muscle: "Abdomen" },
    { id: "ab_wheel", name: "Rueda Abdominal (Ab Wheel)", type: "fuerza", muscle: "Abdomen" },
    { id: "mountain_climber", name: "Mountain Climbers", type: "tiempo", muscle: "Abdomen" },
    { id: "sit_up", name: "Sit-Ups", type: "fuerza", muscle: "Abdomen" },
  ],
  "Cardio": [
    { id: "caminadora", name: "Caminadora (Treadmill)", type: "cardio", muscle: "Cardio" },
    { id: "bicicleta", name: "Bicicleta Estática", type: "cardio", muscle: "Cardio" },
    { id: "eliptica", name: "Elíptica", type: "cardio", muscle: "Cardio" },
    { id: "remo_cardio", name: "Máquina de Remo", type: "cardio", muscle: "Cardio" },
    { id: "saltar_cuerda", name: "Saltar la Cuerda", type: "cardio", muscle: "Cardio" },
    { id: "hiit", name: "HIIT (Intervalos de Alta Intensidad)", type: "cardio", muscle: "Cardio" },
    { id: "natacion", name: "Natación", type: "cardio", muscle: "Cardio" },
    { id: "running", name: "Carrera / Running", type: "cardio", muscle: "Cardio" },
  ],
};

const ALL_EXERCISES = Object.values(EXERCISE_LIBRARY).flat();

const GOALS = [
  {
    id: "hipertrofia",
    name: "Hipertrofia Muscular",
    subtitle: "Ganar masa muscular",
    icon: "💪",
    color: "#E8472A",
    tips: ["Prioriza series de 8-12 repeticiones", "Progresión de carga semanal", "Descanso 60-90 seg entre series", "Consume 1.6-2.2g proteína por kg de peso"],
    reps: "8-12",
    sets: "4",
    rest: "60-90 seg",
  },
  {
    id: "perdida_grasa",
    name: "Pérdida de Grasa",
    subtitle: "Definición y corte",
    icon: "🔥",
    color: "#F59E0B",
    tips: ["Combina cardio y pesas", "Series de 12-20 repeticiones", "Descanso corto 30-45 seg", "Déficit calórico controlado"],
    reps: "12-20",
    sets: "3-4",
    rest: "30-45 seg",
  },
  {
    id: "tonificacion",
    name: "Tonificación",
    subtitle: "Cuerpo firme y definido",
    icon: "⚡",
    color: "#10B981",
    tips: ["Pesos moderados con buena técnica", "Series de 10-15 repeticiones", "Incluye cardio 3x semana", "Balance entre fuerza y resistencia"],
    reps: "10-15",
    sets: "3",
    rest: "45-60 seg",
  },
  {
    id: "fuerza",
    name: "Fuerza Máxima",
    subtitle: "Powerlifting y rendimiento",
    icon: "🏋️",
    color: "#6366F1",
    tips: ["Series de 1-5 repeticiones", "Cargas máximas 85-100% RM", "Descanso 3-5 minutos", "Enfoca en movimientos compuestos"],
    reps: "1-5",
    sets: "5",
    rest: "3-5 min",
  },
  {
    id: "resistencia",
    name: "Resistencia Muscular",
    subtitle: "Aguante y resistencia",
    icon: "🏃",
    color: "#3B82F6",
    tips: ["Series de 15-25 repeticiones", "Pesos ligeros con control", "Descanso mínimo 20-30 seg", "Incluye entrenamiento funcional"],
    reps: "15-25",
    sets: "3-4",
    rest: "20-30 seg",
  },
];

// ─── STORAGE ──────────────────────────────────────────────────────────────────
const storage = {
  get: (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
  set: (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} },
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const todayStr = () => new Date().toISOString().split("T")[0];
const weekDays = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const formatDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("es-CO", { day: "2-digit", month: "short" });

function getLast7Days() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split("T")[0];
  });
}

function getLast4Weeks(logs) {
  const weeks = [];
  for (let w = 3; w >= 0; w--) {
    let count = 0;
    for (let d = 0; d < 7; d++) {
      const date = new Date();
      date.setDate(date.getDate() - w * 7 - d);
      const ds = date.toISOString().split("T")[0];
      if (logs[ds]?.length > 0) count++;
    }
    weeks.push(count);
  }
  return weeks;
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function BottomNav({ tab, setTab }) {
  const tabs = [
    { id: "home", label: "Inicio", icon: "🏠" },
    { id: "workout", label: "Entreno", icon: "🏋️" },
    { id: "progress", label: "Progreso", icon: "📈" },
    { id: "profile", label: "Perfil", icon: "👤" },
  ];
  return (
    <nav style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#0f0f14", borderTop: "1px solid #1e1e2e", display: "flex", zIndex: 100, paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
      {tabs.map((t) => (
        <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, border: "none", background: "transparent", padding: "12px 0 8px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <span style={{ fontSize: 22, filter: tab === t.id ? "none" : "grayscale(1) opacity(0.4)" }}>{t.icon}</span>
          <span style={{ fontSize: 10, color: tab === t.id ? "#E8472A" : "#555", fontWeight: tab === t.id ? 700 : 400, letterSpacing: 0.5 }}>{t.label}</span>
        </button>
      ))}
    </nav>
  );
}

function WeightBadge({ w }) {
  if (!w) return null;
  return <span style={{ background: "#E8472A22", color: "#E8472A", borderRadius: 6, padding: "2px 8px", fontSize: 12, fontWeight: 700 }}>{w} kg</span>;
}

function MiniBar({ val, max, color = "#E8472A" }) {
  const pct = Math.min(100, (val / (max || 1)) * 100);
  return (
    <div style={{ height: 6, borderRadius: 3, background: "#1e1e2e", overflow: "hidden" }}>
      <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 3, transition: "width 0.6s ease" }} />
    </div>
  );
}

// ─── SCREEN: ONBOARDING ───────────────────────────────────────────────────────
function OnboardingScreen({ onDone }) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState({ name: "", age: "", weight: "", height: "", goal: "" });

  const valid = () => {
    if (step === 0) return profile.name.trim().length > 1;
    if (step === 1) return profile.goal !== "";
    if (step === 2) return profile.weight && profile.height && profile.age;
    return true;
  };

  const next = () => {
    if (step < 2) setStep(step + 1);
    else onDone(profile);
  };

  const selectedGoal = GOALS.find((g) => g.id === profile.goal);

  return (
    <div style={{ minHeight: "100vh", background: "#080810", display: "flex", flexDirection: "column", padding: "0 20px" }}>
      {/* Header */}
      <div style={{ paddingTop: 60, paddingBottom: 40, textAlign: "center" }}>
        <div style={{ fontSize: 52, marginBottom: 8 }}>🏋️</div>
        <div style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif", fontSize: 36, color: "#fff", letterSpacing: 4 }}>GYMTRACK</div>
        <div style={{ color: "#555", fontSize: 13, marginTop: 4, letterSpacing: 2 }}>TU ENTRENADOR PERSONAL</div>
      </div>

      {/* Steps indicator */}
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 40 }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ height: 4, width: i === step ? 32 : 16, borderRadius: 2, background: i <= step ? "#E8472A" : "#1e1e2e", transition: "all 0.3s" }} />
        ))}
      </div>

      {step === 0 && (
        <div>
          <div style={{ color: "#fff", fontSize: 26, fontWeight: 800, marginBottom: 8, lineHeight: 1.2 }}>¿Cómo te<br />llamamos? 👋</div>
          <div style={{ color: "#666", fontSize: 14, marginBottom: 32 }}>Personaliza tu experiencia de entrenamiento</div>
          <input
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            placeholder="Tu nombre"
            style={{ width: "100%", padding: "16px 20px", borderRadius: 14, border: "1.5px solid #1e1e2e", background: "#0f0f14", color: "#fff", fontSize: 18, fontWeight: 600, boxSizing: "border-box", outline: "none" }}
          />
        </div>
      )}

      {step === 1 && (
        <div>
          <div style={{ color: "#fff", fontSize: 26, fontWeight: 800, marginBottom: 8, lineHeight: 1.2 }}>¿Cuál es tu<br />objetivo? 🎯</div>
          <div style={{ color: "#666", fontSize: 14, marginBottom: 24 }}>Te daremos recomendaciones personalizadas</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {GOALS.map((g) => (
              <button
                key={g.id}
                onClick={() => setProfile({ ...profile, goal: g.id })}
                style={{
                  border: `2px solid ${profile.goal === g.id ? g.color : "#1e1e2e"}`,
                  background: profile.goal === g.id ? g.color + "15" : "#0f0f14",
                  borderRadius: 14,
                  padding: "14px 18px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  textAlign: "left",
                  transition: "all 0.2s",
                }}
              >
                <span style={{ fontSize: 28 }}>{g.icon}</span>
                <div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>{g.name}</div>
                  <div style={{ color: "#888", fontSize: 12 }}>{g.subtitle}</div>
                </div>
                {profile.goal === g.id && <span style={{ marginLeft: "auto", color: g.color, fontSize: 20 }}>✓</span>}
              </button>
            ))}
          </div>

          {selectedGoal && (
            <div style={{ marginTop: 20, background: selectedGoal.color + "12", border: `1px solid ${selectedGoal.color}33`, borderRadius: 14, padding: "14px 16px" }}>
              <div style={{ color: selectedGoal.color, fontWeight: 700, fontSize: 13, marginBottom: 8 }}>💡 Recomendaciones para {selectedGoal.name}</div>
              {selectedGoal.tips.map((t, i) => (
                <div key={i} style={{ color: "#aaa", fontSize: 12, marginBottom: 4 }}>• {t}</div>
              ))}
              <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                {[["Series", selectedGoal.sets], ["Reps", selectedGoal.reps], ["Descanso", selectedGoal.rest]].map(([l, v]) => (
                  <div key={l} style={{ flex: 1, background: "#0f0f14", borderRadius: 8, padding: "8px", textAlign: "center" }}>
                    <div style={{ color: selectedGoal.color, fontSize: 11, fontWeight: 700 }}>{l}</div>
                    <div style={{ color: "#fff", fontSize: 13, fontWeight: 800 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {step === 2 && (
        <div>
          <div style={{ color: "#fff", fontSize: 26, fontWeight: 800, marginBottom: 8, lineHeight: 1.2 }}>Tu información<br />corporal 📊</div>
          <div style={{ color: "#666", fontSize: 14, marginBottom: 32 }}>Para calcular tu progreso y recomendaciones</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { key: "age", label: "Edad", placeholder: "Ej: 25", suffix: "años", type: "number" },
              { key: "weight", label: "Peso actual", placeholder: "Ej: 75.5", suffix: "kg", type: "number" },
              { key: "height", label: "Estatura", placeholder: "Ej: 175", suffix: "cm", type: "number" },
            ].map(({ key, label, placeholder, suffix, type }) => (
              <div key={key}>
                <div style={{ color: "#888", fontSize: 12, fontWeight: 600, letterSpacing: 1, marginBottom: 6 }}>{label.toUpperCase()}</div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input
                    type={type}
                    value={profile[key]}
                    onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
                    placeholder={placeholder}
                    style={{ flex: 1, padding: "14px 16px", borderRadius: 12, border: "1.5px solid #1e1e2e", background: "#0f0f14", color: "#fff", fontSize: 18, fontWeight: 600, outline: "none", boxSizing: "border-box" }}
                  />
                  <span style={{ color: "#666", fontSize: 14, fontWeight: 600, minWidth: 30 }}>{suffix}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginTop: "auto", paddingTop: 32, paddingBottom: 50 }}>
        <button
          onClick={next}
          disabled={!valid()}
          style={{
            width: "100%",
            padding: "18px",
            borderRadius: 16,
            border: "none",
            background: valid() ? "#E8472A" : "#1e1e2e",
            color: valid() ? "#fff" : "#444",
            fontSize: 16,
            fontWeight: 800,
            cursor: valid() ? "pointer" : "not-allowed",
            letterSpacing: 1,
            transition: "all 0.2s",
          }}
        >
          {step < 2 ? "CONTINUAR →" : "¡EMPEZAR A ENTRENAR!"}
        </button>
      </div>
    </div>
  );
}

// ─── SCREEN: HOME ─────────────────────────────────────────────────────────────
function HomeScreen({ profile, logs, bodyWeights }) {
  const today = todayStr();
  const last7 = getLast7Days();
  const last4w = getLast4Weeks(logs);
  const todayLogs = logs[today] || [];
  const goal = GOALS.find((g) => g.id === profile.goal);

  const streak = (() => {
    let s = 0;
    const d = new Date();
    while (true) {
      const ds = d.toISOString().split("T")[0];
      if (logs[ds]?.length > 0) { s++; d.setDate(d.getDate() - 1); }
      else break;
    }
    return s;
  })();

  const thisWeekDays = last7.filter((d) => logs[d]?.length > 0).length;
  const lastWeight = bodyWeights[bodyWeights.length - 1];
  const firstWeight = bodyWeights[0];
  const weightChange = lastWeight && firstWeight && lastWeight !== firstWeight
    ? (lastWeight.weight - firstWeight.weight).toFixed(1)
    : null;

  return (
    <div style={{ padding: "0 20px", paddingBottom: 100 }}>
      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 60, paddingBottom: 28 }}>
        <div>
          <div style={{ color: "#666", fontSize: 13 }}>Buenos días,</div>
          <div style={{ color: "#fff", fontSize: 24, fontWeight: 800 }}>{profile.name} 👋</div>
        </div>
        <div style={{ background: goal?.color + "22", border: `1px solid ${goal?.color}44`, borderRadius: 20, padding: "6px 14px", display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 16 }}>{goal?.icon}</span>
          <span style={{ color: goal?.color, fontSize: 11, fontWeight: 700 }}>{goal?.subtitle}</span>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 24 }}>
        {[
          { label: "Racha", value: `${streak}d`, icon: "🔥", color: "#F59E0B" },
          { label: "Esta semana", value: `${thisWeekDays}/7`, icon: "📅", color: "#10B981" },
          { label: "Sesiones", value: Object.keys(logs).filter((k) => logs[k]?.length > 0).length, icon: "💪", color: "#6366F1" },
        ].map(({ label, value, icon, color }) => (
          <div key={label} style={{ background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 14, padding: "14px 10px", textAlign: "center" }}>
            <div style={{ fontSize: 20, marginBottom: 4 }}>{icon}</div>
            <div style={{ color: color, fontSize: 20, fontWeight: 800 }}>{value}</div>
            <div style={{ color: "#555", fontSize: 10, marginTop: 2, letterSpacing: 0.5 }}>{label.toUpperCase()}</div>
          </div>
        ))}
      </div>

      {/* Weekly consistency */}
      <div style={{ background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 16, padding: "18px", marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>Consistencia Semanal</div>
          <div style={{ color: "#E8472A", fontSize: 12, fontWeight: 700 }}>{thisWeekDays}/7 días</div>
        </div>
        <div style={{ display: "flex", gap: 6, justifyContent: "space-between" }}>
          {last7.map((date, i) => {
            const hasLog = logs[date]?.length > 0;
            const isToday = date === today;
            const day = new Date(date + "T00:00:00");
            return (
              <div key={date} style={{ flex: 1, textAlign: "center" }}>
                <div style={{ fontSize: 9, color: isToday ? "#E8472A" : "#444", marginBottom: 6, fontWeight: isToday ? 700 : 400 }}>
                  {weekDays[day.getDay()]}
                </div>
                <div style={{
                  height: 36,
                  borderRadius: 8,
                  background: hasLog ? "#E8472A" : isToday ? "#1e1e2e" : "#0a0a12",
                  border: isToday ? "1.5px solid #E8472A55" : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                }}>
                  {hasLog ? "✓" : isToday ? "·" : ""}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Monthly progress */}
      <div style={{ background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 16, padding: "18px", marginBottom: 20 }}>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Actividad Mensual</div>
        <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 60 }}>
          {last4w.map((days, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div style={{ width: "100%", background: "#E8472A", borderRadius: 4, height: `${Math.max(4, (days / 7) * 52)}px`, opacity: 0.4 + (i / 4) * 0.6, transition: "height 0.5s" }} />
              <div style={{ color: "#444", fontSize: 9 }}>S{i + 1}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
          <span style={{ color: "#555", fontSize: 11 }}>Días activos por semana</span>
          <span style={{ color: "#E8472A", fontSize: 11, fontWeight: 700 }}>{last4w.reduce((a, b) => a + b, 0)} días/mes</span>
        </div>
      </div>

      {/* Body weight tracker */}
      {lastWeight && (
        <div style={{ background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 16, padding: "18px", marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>⚖️ Peso Corporal</div>
            {weightChange && (
              <span style={{ background: parseFloat(weightChange) < 0 ? "#10B98122" : "#E8472A22", color: parseFloat(weightChange) < 0 ? "#10B981" : "#E8472A", borderRadius: 8, padding: "3px 10px", fontSize: 12, fontWeight: 700 }}>
                {parseFloat(weightChange) > 0 ? "+" : ""}{weightChange} kg
              </span>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <div style={{ color: "#fff", fontSize: 36, fontWeight: 800 }}>{lastWeight.weight}</div>
            <div style={{ color: "#666", fontSize: 16 }}>kg</div>
          </div>
          <div style={{ color: "#555", fontSize: 11 }}>Última actualización: {formatDate(lastWeight.date)}</div>
        </div>
      )}

      {/* Today's workout */}
      <div style={{ background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 16, padding: "18px" }}>
        <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Hoy · {formatDate(today)}</div>
        {todayLogs.length === 0 ? (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>🎯</div>
            <div style={{ color: "#666", fontSize: 13 }}>No has registrado ejercicios hoy</div>
            <div style={{ color: "#E8472A", fontSize: 12, marginTop: 4, fontWeight: 600 }}>¡Empieza tu entrenamiento!</div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {todayLogs.slice(0, 4).map((ex, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < Math.min(todayLogs.length, 4) - 1 ? "1px solid #1e1e2e" : "none" }}>
                <div style={{ width: 6, height: 6, borderRadius: 3, background: "#E8472A" }} />
                <div style={{ flex: 1, color: "#ddd", fontSize: 13 }}>{ex.name}</div>
                {ex.type === "cardio" ? (
                  <div style={{ color: "#F59E0B", fontSize: 12, fontWeight: 700 }}>{ex.duration} min</div>
                ) : (
                  <div style={{ color: "#E8472A", fontSize: 12, fontWeight: 700 }}>{ex.sets}×{ex.reps} {ex.weight ? `· ${ex.weight}kg` : ""}</div>
                )}
              </div>
            ))}
            {todayLogs.length > 4 && (
              <div style={{ color: "#555", fontSize: 12, textAlign: "center", paddingTop: 4 }}>+{todayLogs.length - 4} ejercicios más</div>
            )}
          </div>
        )}
      </div>

      {/* Tip card */}
      {goal && (
        <div style={{ background: goal.color + "12", border: `1px solid ${goal.color}30`, borderRadius: 16, padding: "16px", marginTop: 20 }}>
          <div style={{ color: goal.color, fontWeight: 700, fontSize: 12, letterSpacing: 1, marginBottom: 8 }}>💡 CONSEJO DEL DÍA · {goal.name.toUpperCase()}</div>
          <div style={{ color: "#bbb", fontSize: 13, lineHeight: 1.5 }}>
            {goal.tips[new Date().getDay() % goal.tips.length]}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── SCREEN: WORKOUT LOG ──────────────────────────────────────────────────────
function WorkoutScreen({ logs, setLogs }) {
  const [selectedDate, setSelectedDate] = useState(todayStr());
  const [showAddExercise, setShowAddExercise] = useState(false);
  const [showBodyWeight, setShowBodyWeight] = useState(false);
  const [bodyWeight, setBodyWeight] = useState("");
  const [bodyWeights, setBodyWeights] = useState(() => storage.get("bodyWeights") || []);
  const [searchEx, setSearchEx] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [editingEx, setEditingEx] = useState(null);

  const categories = ["Todos", ...Object.keys(EXERCISE_LIBRARY)];
  const dayLogs = logs[selectedDate] || [];

  const filteredExercises = (selectedCategory === "Todos" ? ALL_EXERCISES : EXERCISE_LIBRARY[selectedCategory] || [])
    .filter((e) => e.name.toLowerCase().includes(searchEx.toLowerCase()));

  const saveBodyWeight = () => {
    if (!bodyWeight || isNaN(parseFloat(bodyWeight))) return;
    const updated = [...bodyWeights.filter((b) => b.date !== selectedDate), { date: selectedDate, weight: parseFloat(bodyWeight) }].sort((a, b) => a.date.localeCompare(b.date));
    setBodyWeights(updated);
    storage.set("bodyWeights", updated);
    setBodyWeight("");
    setShowBodyWeight(false);
  };

  const addExercise = (ex) => {
    const newEx = {
      id: Date.now(),
      exerciseId: ex.id,
      name: ex.name,
      type: ex.type,
      muscle: ex.muscle,
      sets: "4",
      reps: "12",
      weight: "",
      duration: "30",
      notes: "",
      date: selectedDate,
    };
    setEditingEx(newEx);
    setShowAddExercise(false);
    setSearchEx("");
  };

  const saveExercise = (ex) => {
    const updated = { ...logs };
    if (!updated[selectedDate]) updated[selectedDate] = [];
    const idx = updated[selectedDate].findIndex((e) => e.id === ex.id);
    if (idx >= 0) updated[selectedDate][idx] = ex;
    else updated[selectedDate].push(ex);
    setLogs(updated);
    storage.set("workoutLogs", updated);
    setEditingEx(null);
  };

  const removeExercise = (id) => {
    const updated = { ...logs };
    updated[selectedDate] = (updated[selectedDate] || []).filter((e) => e.id !== id);
    setLogs(updated);
    storage.set("workoutLogs", updated);
  };

  const last7 = getLast7Days();

  return (
    <div style={{ paddingBottom: 120 }}>
      {/* Date selector */}
      <div style={{ padding: "60px 20px 20px", position: "sticky", top: 0, background: "#080810", zIndex: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ color: "#fff", fontSize: 22, fontWeight: 800 }}>Entrenamiento</div>
          <button onClick={() => setShowBodyWeight(true)} style={{ background: "#1e1e2e", border: "none", borderRadius: 10, padding: "8px 14px", color: "#aaa", fontSize: 12, cursor: "pointer" }}>
            ⚖️ Peso corporal
          </button>
        </div>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
          {last7.map((date) => {
            const day = new Date(date + "T00:00:00");
            const isSelected = date === selectedDate;
            const hasLog = logs[date]?.length > 0;
            return (
              <button key={date} onClick={() => setSelectedDate(date)} style={{ flexShrink: 0, border: `2px solid ${isSelected ? "#E8472A" : "#1e1e2e"}`, background: isSelected ? "#E8472A15" : "transparent", borderRadius: 12, padding: "8px 12px", cursor: "pointer", textAlign: "center", position: "relative" }}>
                <div style={{ color: isSelected ? "#E8472A" : "#555", fontSize: 10, fontWeight: 700 }}>{weekDays[day.getDay()]}</div>
                <div style={{ color: isSelected ? "#fff" : "#888", fontSize: 16, fontWeight: 800 }}>{day.getDate()}</div>
                {hasLog && <div style={{ width: 5, height: 5, borderRadius: 3, background: "#E8472A", margin: "2px auto 0" }} />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body weight modal */}
      {showBodyWeight && (
        <div style={{ position: "fixed", inset: 0, background: "#000a", zIndex: 200, display: "flex", alignItems: "flex-end" }}>
          <div style={{ width: "100%", background: "#0f0f14", borderRadius: "24px 24px 0 0", padding: "28px 24px 48px", boxSizing: "border-box" }}>
            <div style={{ color: "#fff", fontWeight: 800, fontSize: 18, marginBottom: 20 }}>⚖️ Registrar Peso Corporal</div>
            <input
              type="number"
              value={bodyWeight}
              onChange={(e) => setBodyWeight(e.target.value)}
              placeholder="Ej: 75.5"
              autoFocus
              style={{ width: "100%", padding: "16px", borderRadius: 12, border: "1.5px solid #E8472A55", background: "#080810", color: "#fff", fontSize: 22, fontWeight: 700, textAlign: "center", boxSizing: "border-box", outline: "none" }}
            />
            <div style={{ color: "#555", fontSize: 12, textAlign: "center", margin: "8px 0 24px" }}>kg · {formatDate(selectedDate)}</div>
            <div style={{ display: "flex", gap: 12 }}>
              <button onClick={() => setShowBodyWeight(false)} style={{ flex: 1, padding: 14, borderRadius: 12, border: "1px solid #1e1e2e", background: "transparent", color: "#aaa", fontSize: 15, cursor: "pointer" }}>Cancelar</button>
              <button onClick={saveBodyWeight} style={{ flex: 2, padding: 14, borderRadius: 12, border: "none", background: "#E8472A", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>Guardar</button>
            </div>
          </div>
        </div>
      )}

      {/* Exercise list */}
      <div style={{ padding: "0 20px" }}>
        {dayLogs.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🏋️</div>
            <div style={{ color: "#666", fontSize: 15 }}>Sin ejercicios registrados</div>
            <div style={{ color: "#444", fontSize: 13, marginTop: 4 }}>Agrega tu primer ejercicio</div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {dayLogs.map((ex) => (
              <ExerciseCard key={ex.id} ex={ex} onEdit={() => setEditingEx(ex)} onDelete={() => removeExercise(ex.id)} />
            ))}
          </div>
        )}

        <button onClick={() => setShowAddExercise(true)} style={{ width: "100%", marginTop: 20, padding: "16px", borderRadius: 14, border: "2px dashed #E8472A55", background: "transparent", color: "#E8472A", fontSize: 15, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <span style={{ fontSize: 20 }}>+</span> Agregar Ejercicio
        </button>
      </div>

      {/* Add Exercise Modal */}
      {showAddExercise && (
        <div style={{ position: "fixed", inset: 0, background: "#000c", zIndex: 200, display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 1, overflowY: "auto", background: "#080810" }}>
            <div style={{ padding: "20px 20px 0", display: "flex", alignItems: "center", gap: 12 }}>
              <button onClick={() => { setShowAddExercise(false); setSearchEx(""); }} style={{ background: "#1e1e2e", border: "none", borderRadius: 10, padding: "8px 12px", color: "#aaa", fontSize: 13, cursor: "pointer" }}>← Volver</button>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Elegir Ejercicio</div>
            </div>
            <div style={{ padding: "16px 20px" }}>
              <input
                value={searchEx}
                onChange={(e) => setSearchEx(e.target.value)}
                placeholder="🔍 Buscar ejercicio..."
                style={{ width: "100%", padding: "12px 16px", borderRadius: 12, border: "1px solid #1e1e2e", background: "#0f0f14", color: "#fff", fontSize: 15, outline: "none", boxSizing: "border-box" }}
              />
            </div>
            <div style={{ padding: "0 20px", display: "flex", gap: 8, overflowX: "auto", paddingBottom: 12 }}>
              {categories.map((cat) => (
                <button key={cat} onClick={() => setSelectedCategory(cat)} style={{ flexShrink: 0, padding: "6px 14px", borderRadius: 20, border: `1px solid ${cat === selectedCategory ? "#E8472A" : "#1e1e2e"}`, background: cat === selectedCategory ? "#E8472A" : "transparent", color: cat === selectedCategory ? "#fff" : "#666", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                  {cat}
                </button>
              ))}
            </div>
            <div style={{ padding: "0 20px", display: "flex", flexDirection: "column", gap: 8 }}>
              {filteredExercises.map((ex) => (
                <button key={ex.id} onClick={() => addExercise(ex)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px", background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 12, cursor: "pointer", textAlign: "left" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: ex.type === "cardio" ? "#F59E0B22" : ex.type === "tiempo" ? "#10B98122" : "#E8472A22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                    {ex.type === "cardio" ? "🏃" : ex.type === "tiempo" ? "⏱️" : "🏋️"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>{ex.name}</div>
                    <div style={{ color: "#555", fontSize: 11 }}>{ex.muscle} · {ex.type === "cardio" ? "Cardio" : ex.type === "tiempo" ? "Por tiempo" : "Fuerza"}</div>
                  </div>
                  <span style={{ color: "#444", fontSize: 18 }}>→</span>
                </button>
              ))}
            </div>
            <div style={{ height: 40 }} />
          </div>
        </div>
      )}

      {/* Edit Exercise Modal */}
      {editingEx && (
        <ExerciseEditModal ex={editingEx} onSave={saveExercise} onClose={() => setEditingEx(null)} />
      )}
    </div>
  );
}

function ExerciseCard({ ex, onEdit, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const typeColor = ex.type === "cardio" ? "#F59E0B" : ex.type === "tiempo" ? "#10B981" : "#E8472A";

  return (
    <div style={{ background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 14, overflow: "hidden" }}>
      <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 4, height: 40, borderRadius: 2, background: typeColor, flexShrink: 0 }} />
        <div style={{ flex: 1, cursor: "pointer" }} onClick={() => setExpanded(!expanded)}>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{ex.name}</div>
          <div style={{ color: "#555", fontSize: 11, marginTop: 2 }}>{ex.muscle}</div>
        </div>
        {ex.type === "cardio" || ex.type === "tiempo" ? (
          <div style={{ background: typeColor + "22", borderRadius: 8, padding: "4px 10px" }}>
            <div style={{ color: typeColor, fontSize: 12, fontWeight: 800 }}>{ex.duration} min</div>
          </div>
        ) : (
          <div style={{ textAlign: "right" }}>
            <div style={{ color: typeColor, fontSize: 14, fontWeight: 800 }}>{ex.sets} × {ex.reps}</div>
            {ex.weight && <div style={{ color: "#888", fontSize: 11 }}>{ex.weight} kg</div>}
          </div>
        )}
        <div style={{ display: "flex", gap: 8 }}>
          <button onClick={onEdit} style={{ background: "#1e1e2e", border: "none", borderRadius: 8, padding: "6px 10px", color: "#aaa", cursor: "pointer", fontSize: 12 }}>✏️</button>
          <button onClick={onDelete} style={{ background: "#E8472A22", border: "none", borderRadius: 8, padding: "6px 10px", color: "#E8472A", cursor: "pointer", fontSize: 12 }}>✕</button>
        </div>
      </div>
      {expanded && ex.notes && (
        <div style={{ padding: "0 16px 12px", borderTop: "1px solid #1e1e2e", paddingTop: 10 }}>
          <div style={{ color: "#666", fontSize: 12 }}>📝 {ex.notes}</div>
        </div>
      )}
    </div>
  );
}

function ExerciseEditModal({ ex, onSave, onClose }) {
  const [form, setForm] = useState({ ...ex });

  return (
    <div style={{ position: "fixed", inset: 0, background: "#000d", zIndex: 300, display: "flex", alignItems: "flex-end" }}>
      <div style={{ width: "100%", background: "#0f0f14", borderRadius: "24px 24px 0 0", padding: "28px 24px 60px", boxSizing: "border-box", maxHeight: "90vh", overflowY: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <div style={{ color: "#fff", fontWeight: 800, fontSize: 16 }}>Registrar Ejercicio</div>
          <button onClick={onClose} style={{ background: "#1e1e2e", border: "none", borderRadius: 8, padding: "6px 12px", color: "#aaa", cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ color: "#E8472A", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{form.muscle}</div>
        <div style={{ color: "#fff", fontSize: 18, fontWeight: 800, marginBottom: 24 }}>{form.name}</div>

        {(form.type === "cardio" || form.type === "tiempo") ? (
          <div>
            <Label>Duración (minutos)</Label>
            <input
              type="number"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              style={inputStyle}
            />
            {form.type === "cardio" && (
              <>
                <Label>Distancia (km) — opcional</Label>
                <input type="number" value={form.distance || ""} onChange={(e) => setForm({ ...form, distance: e.target.value })} style={inputStyle} placeholder="Ej: 5.2" />
                <Label>Velocidad promedio (km/h) — opcional</Label>
                <input type="number" value={form.speed || ""} onChange={(e) => setForm({ ...form, speed: e.target.value })} style={inputStyle} placeholder="Ej: 9.0" />
              </>
            )}
          </div>
        ) : (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div>
                <Label>Series</Label>
                <div style={{ display: "flex", gap: 6 }}>
                  {["3", "4", "5", "6"].map((v) => (
                    <button key={v} onClick={() => setForm({ ...form, sets: v })} style={{ flex: 1, padding: "12px 0", borderRadius: 10, border: `1.5px solid ${form.sets === v ? "#E8472A" : "#1e1e2e"}`, background: form.sets === v ? "#E8472A20" : "transparent", color: form.sets === v ? "#E8472A" : "#888", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>{v}</button>
                  ))}
                </div>
              </div>
              <div>
                <Label>Repeticiones</Label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {["6", "8", "10", "12", "15", "20"].map((v) => (
                    <button key={v} onClick={() => setForm({ ...form, reps: v })} style={{ padding: "10px 12px", borderRadius: 10, border: `1.5px solid ${form.reps === v ? "#E8472A" : "#1e1e2e"}`, background: form.reps === v ? "#E8472A20" : "transparent", color: form.reps === v ? "#E8472A" : "#888", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>{v}</button>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ marginTop: 16 }}>
              <Label>Peso (kg)</Label>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button onClick={() => setForm({ ...form, weight: Math.max(0, (parseFloat(form.weight) || 0) - 2.5).toFixed(1) })} style={{ width: 44, height: 44, borderRadius: 10, border: "1px solid #1e1e2e", background: "#0a0a12", color: "#fff", fontSize: 20, cursor: "pointer" }}>−</button>
                <input
                  type="number"
                  value={form.weight}
                  onChange={(e) => setForm({ ...form, weight: e.target.value })}
                  placeholder="0.0"
                  style={{ ...inputStyle, textAlign: "center", flex: 1, margin: 0, fontSize: 22, fontWeight: 800 }}
                />
                <button onClick={() => setForm({ ...form, weight: ((parseFloat(form.weight) || 0) + 2.5).toFixed(1) })} style={{ width: 44, height: 44, borderRadius: 10, border: "1px solid #1e1e2e", background: "#0a0a12", color: "#fff", fontSize: 20, cursor: "pointer" }}>+</button>
              </div>
              <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                {["5", "10", "20", "30", "40", "50", "60", "80", "100"].map((v) => (
                  <button key={v} onClick={() => setForm({ ...form, weight: v })} style={{ padding: "6px 12px", borderRadius: 8, border: `1px solid ${form.weight === v ? "#E8472A" : "#1e1e2e"}`, background: "transparent", color: form.weight === v ? "#E8472A" : "#666", fontSize: 12, cursor: "pointer" }}>{v}</button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div style={{ marginTop: 16 }}>
          <Label>Notas — opcional</Label>
          <textarea
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Técnica usada, sensaciones, etc."
            rows={2}
            style={{ ...inputStyle, resize: "none", lineHeight: 1.5 }}
          />
        </div>

        <button onClick={() => onSave(form)} style={{ width: "100%", marginTop: 24, padding: "18px", borderRadius: 14, border: "none", background: "#E8472A", color: "#fff", fontSize: 16, fontWeight: 800, cursor: "pointer", letterSpacing: 0.5 }}>
          ✓ Guardar Ejercicio
        </button>
      </div>
    </div>
  );
}

const Label = ({ children }) => <div style={{ color: "#666", fontSize: 11, fontWeight: 700, letterSpacing: 1, marginBottom: 8, marginTop: 16 }}>{children}</div>;
const inputStyle = { width: "100%", padding: "14px 16px", borderRadius: 12, border: "1px solid #1e1e2e", background: "#080810", color: "#fff", fontSize: 16, outline: "none", boxSizing: "border-box" };

// ─── SCREEN: PROGRESS ─────────────────────────────────────────────────────────
function ProgressScreen({ logs, bodyWeights }) {
  const [view, setView] = useState("ejercicios");
  const [selectedExercise, setSelectedExercise] = useState(null);

  // Exercise progress: find all logs for a given exercise
  const exerciseProgress = {};
  Object.entries(logs).forEach(([date, exercises]) => {
    (exercises || []).forEach((ex) => {
      if (!exerciseProgress[ex.exerciseId]) exerciseProgress[ex.exerciseId] = [];
      exerciseProgress[ex.exerciseId].push({ date, ...ex });
    });
  });

  const exercisesWithData = Object.entries(exerciseProgress)
    .filter(([, logs]) => logs.some((l) => l.weight))
    .map(([id, logs]) => {
      const sorted = logs.sort((a, b) => a.date.localeCompare(b.date));
      const lastWeight = parseFloat(sorted[sorted.length - 1].weight);
      const firstWeight = parseFloat(sorted[0].weight);
      const improvement = lastWeight - firstWeight;
      return { id, name: sorted[0].name, logs: sorted, lastWeight, improvement };
    })
    .sort((a, b) => b.logs.length - a.logs.length);

  const selected = selectedExercise ? exerciseProgress[selectedExercise]?.sort((a, b) => a.date.localeCompare(b.date)) : null;

  return (
    <div style={{ paddingBottom: 120 }}>
      <div style={{ padding: "60px 20px 20px" }}>
        <div style={{ color: "#fff", fontSize: 22, fontWeight: 800, marginBottom: 20 }}>Progreso</div>
        <div style={{ display: "flex", gap: 8, background: "#0f0f14", borderRadius: 12, padding: 4 }}>
          {["ejercicios", "peso"].map((v) => (
            <button key={v} onClick={() => setView(v)} style={{ flex: 1, padding: "10px", borderRadius: 10, border: "none", background: view === v ? "#E8472A" : "transparent", color: view === v ? "#fff" : "#555", fontWeight: 700, fontSize: 13, cursor: "pointer", textTransform: "capitalize" }}>
              {v === "ejercicios" ? "🏋️ Ejercicios" : "⚖️ Peso Corporal"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 20px" }}>
        {view === "peso" && (
          <div>
            {bodyWeights.length < 2 ? (
              <EmptyState icon="⚖️" text="Registra tu peso en 'Entreno' para ver tu evolución" />
            ) : (
              <div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
                  <StatCard label="Peso Inicial" value={`${bodyWeights[0].weight} kg`} sub={formatDate(bodyWeights[0].date)} color="#6366F1" />
                  <StatCard label="Peso Actual" value={`${bodyWeights[bodyWeights.length - 1].weight} kg`} sub={formatDate(bodyWeights[bodyWeights.length - 1].date)} color="#E8472A" />
                </div>
                <div style={{ background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 16, padding: 18, marginBottom: 16 }}>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Evolución del Peso</div>
                  <MiniLineChart data={bodyWeights.map((b) => ({ label: formatDate(b.date), value: b.weight }))} color="#E8472A" />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[...bodyWeights].reverse().slice(0, 10).map((b, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 10, padding: "12px 14px" }}>
                      <div style={{ color: "#888", fontSize: 13 }}>{formatDate(b.date)}</div>
                      <div style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}>{b.weight} kg</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {view === "ejercicios" && (
          <div>
            {selectedExercise && selected ? (
              <div>
                <button onClick={() => setSelectedExercise(null)} style={{ background: "#1e1e2e", border: "none", borderRadius: 10, padding: "8px 16px", color: "#aaa", cursor: "pointer", marginBottom: 20, fontSize: 13 }}>← Volver</button>
                <div style={{ color: "#fff", fontWeight: 800, fontSize: 18, marginBottom: 4 }}>{selected[0].name}</div>
                <div style={{ color: "#666", fontSize: 13, marginBottom: 20 }}>{selected.length} sesiones registradas</div>

                {selected.some((s) => s.weight) && (
                  <div style={{ background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 16, padding: 18, marginBottom: 16 }}>
                    <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 16 }}>📈 Progresión de Peso</div>
                    <MiniLineChart data={selected.filter((s) => s.weight).map((s) => ({ label: formatDate(s.date), value: parseFloat(s.weight) }))} color="#E8472A" unit="kg" />
                  </div>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[...selected].reverse().map((s, i) => (
                    <div key={i} style={{ background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 10, padding: "12px 14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <div style={{ color: "#888", fontSize: 12 }}>{formatDate(s.date)}</div>
                        {s.weight && <WeightBadge w={s.weight} />}
                      </div>
                      {s.type !== "cardio" && s.type !== "tiempo" && (
                        <div style={{ color: "#fff", fontSize: 15, fontWeight: 700 }}>{s.sets} × {s.reps}</div>
                      )}
                      {(s.type === "cardio" || s.type === "tiempo") && (
                        <div style={{ color: "#F59E0B", fontSize: 15, fontWeight: 700 }}>{s.duration} min</div>
                      )}
                      {s.notes && <div style={{ color: "#555", fontSize: 11, marginTop: 4 }}>{s.notes}</div>}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                {exercisesWithData.length === 0 ? (
                  <EmptyState icon="📊" text="Registra ejercicios con peso para ver tu progresión" />
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {exercisesWithData.map(({ id, name, logs: eLogs, lastWeight, improvement }) => (
                      <button key={id} onClick={() => setSelectedExercise(id)} style={{ display: "flex", alignItems: "center", gap: 14, background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 14, padding: "14px 16px", cursor: "pointer", textAlign: "left" }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{name}</div>
                          <div style={{ color: "#555", fontSize: 11, marginTop: 2 }}>{eLogs.length} sesiones</div>
                          <div style={{ marginTop: 8 }}>
                            <MiniBar val={eLogs.length} max={20} color="#E8472A" />
                          </div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ color: "#fff", fontSize: 18, fontWeight: 800 }}>{lastWeight}<span style={{ fontSize: 11, color: "#555" }}>kg</span></div>
                          {improvement !== 0 && (
                            <div style={{ color: improvement > 0 ? "#10B981" : "#E8472A", fontSize: 11, fontWeight: 700 }}>
                              {improvement > 0 ? "+" : ""}{improvement.toFixed(1)} kg
                            </div>
                          )}
                        </div>
                        <span style={{ color: "#333", fontSize: 18 }}>›</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function MiniLineChart({ data, color = "#E8472A", unit = "" }) {
  if (data.length < 2) return <div style={{ color: "#555", fontSize: 13, textAlign: "center", padding: "20px 0" }}>Se necesitan más datos</div>;
  const vals = data.map((d) => d.value);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const range = max - min || 1;
  const W = 320, H = 80;
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * (W - 20) + 10;
    const y = H - ((d.value - min) / range) * (H - 20) - 10;
    return { x, y, ...d };
  });
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H + 30}`} style={{ width: "100%", overflow: "visible" }}>
        <path d={path} fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" />
        {pts.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={i === pts.length - 1 ? 5 : 3} fill={i === pts.length - 1 ? color : "#0f0f14"} stroke={color} strokeWidth={2} />
          </g>
        ))}
        {[pts[0], pts[pts.length - 1]].map((p, i) => (
          <text key={i} x={p.x} y={H + 24} textAnchor="middle" fill="#555" fontSize="10">{p.label}</text>
        ))}
      </svg>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
        <div style={{ color: "#555", fontSize: 11 }}>Mín: {min}{unit}</div>
        <div style={{ color: color, fontSize: 11, fontWeight: 700 }}>Máx: {max}{unit}</div>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, color }) {
  return (
    <div style={{ background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 14, padding: "14px 16px" }}>
      <div style={{ color: "#555", fontSize: 11, letterSpacing: 1, marginBottom: 4 }}>{label.toUpperCase()}</div>
      <div style={{ color: color, fontSize: 20, fontWeight: 800 }}>{value}</div>
      <div style={{ color: "#555", fontSize: 11, marginTop: 2 }}>{sub}</div>
    </div>
  );
}

function EmptyState({ icon, text }) {
  return (
    <div style={{ textAlign: "center", padding: "60px 20px" }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>{icon}</div>
      <div style={{ color: "#555", fontSize: 14, lineHeight: 1.6 }}>{text}</div>
    </div>
  );
}

// ─── SCREEN: PROFILE ─────────────────────────────────────────────────────────
function ProfileScreen({ profile, setProfile, logs, bodyWeights }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...profile });
  const goal = GOALS.find((g) => g.id === profile.goal);
  const totalSessions = Object.keys(logs).filter((k) => logs[k]?.length > 0).length;
  const totalExercises = Object.values(logs).reduce((a, b) => a + (b?.length || 0), 0);
  const lastWeight = bodyWeights[bodyWeights.length - 1];

  const bmi = profile.weight && profile.height
    ? (parseFloat(profile.weight) / Math.pow(parseFloat(profile.height) / 100, 2)).toFixed(1)
    : null;
  const bmiLabel = bmi ? (bmi < 18.5 ? "Bajo peso" : bmi < 25 ? "Normal" : bmi < 30 ? "Sobrepeso" : "Obesidad") : "";
  const bmiColor = bmi ? (bmi < 18.5 ? "#6366F1" : bmi < 25 ? "#10B981" : bmi < 30 ? "#F59E0B" : "#E8472A") : "";

  const save = () => {
    setProfile(form);
    storage.set("profile", form);
    setEditing(false);
  };

  return (
    <div style={{ padding: "0 20px", paddingBottom: 120 }}>
      <div style={{ paddingTop: 60, paddingBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ color: "#fff", fontSize: 22, fontWeight: 800 }}>Mi Perfil</div>
        <button onClick={() => setEditing(!editing)} style={{ background: "#1e1e2e", border: "none", borderRadius: 10, padding: "8px 16px", color: "#aaa", fontSize: 13, cursor: "pointer" }}>
          {editing ? "Cancelar" : "✏️ Editar"}
        </button>
      </div>

      {/* Avatar + Name */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
        <div style={{ width: 70, height: 70, borderRadius: 20, background: goal?.color + "22", border: `2px solid ${goal?.color || "#E8472A"}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>
          {goal?.icon || "💪"}
        </div>
        <div>
          <div style={{ color: "#fff", fontSize: 24, fontWeight: 800 }}>{profile.name}</div>
          <div style={{ color: goal?.color || "#E8472A", fontSize: 13, fontWeight: 600 }}>{goal?.name || "Sin objetivo"}</div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 24 }}>
        {[
          { label: "Sesiones", value: totalSessions, color: "#E8472A" },
          { label: "Ejercicios", value: totalExercises, color: "#6366F1" },
          { label: "Días activo", value: totalSessions, color: "#10B981" },
        ].map(({ label, value, color }) => (
          <div key={label} style={{ background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 12, padding: "12px 8px", textAlign: "center" }}>
            <div style={{ color, fontSize: 22, fontWeight: 800 }}>{value}</div>
            <div style={{ color: "#555", fontSize: 10, letterSpacing: 0.5 }}>{label.toUpperCase()}</div>
          </div>
        ))}
      </div>

      {!editing ? (
        <div>
          {/* Body metrics */}
          <div style={{ background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 16, padding: "18px", marginBottom: 16 }}>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 14 }}>📊 Métricas Corporales</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { label: "Peso", value: `${lastWeight?.weight || profile.weight} kg`, icon: "⚖️" },
                { label: "Estatura", value: `${profile.height} cm`, icon: "📏" },
                { label: "Edad", value: `${profile.age} años`, icon: "🎂" },
                { label: "IMC", value: bmi, icon: "🩺", sub: bmiLabel, color: bmiColor },
              ].filter((m) => m.value && m.value !== "undefined").map(({ label, value, icon, sub, color }) => (
                <div key={label} style={{ background: "#0a0a12", borderRadius: 10, padding: "12px" }}>
                  <div style={{ color: "#555", fontSize: 11, marginBottom: 4 }}>{icon} {label}</div>
                  <div style={{ color: color || "#fff", fontSize: 18, fontWeight: 700 }}>{value}</div>
                  {sub && <div style={{ color, fontSize: 11, marginTop: 2, fontWeight: 600 }}>{sub}</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Goal details */}
          {goal && (
            <div style={{ background: goal.color + "10", border: `1px solid ${goal.color}30`, borderRadius: 16, padding: "18px", marginBottom: 16 }}>
              <div style={{ color: goal.color, fontWeight: 700, fontSize: 14, marginBottom: 12 }}>{goal.icon} {goal.name}</div>
              <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
                {[["Series", goal.sets], ["Reps", goal.reps], ["Descanso", goal.rest]].map(([l, v]) => (
                  <div key={l} style={{ flex: 1, background: "#080810", borderRadius: 8, padding: "8px", textAlign: "center" }}>
                    <div style={{ color: goal.color, fontSize: 10, fontWeight: 700 }}>{l}</div>
                    <div style={{ color: "#fff", fontSize: 12, fontWeight: 800 }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ color: "#999", fontWeight: 700, fontSize: 11, letterSpacing: 1, marginBottom: 8 }}>CONSEJOS</div>
              {goal.tips.map((t, i) => (
                <div key={i} style={{ color: "#777", fontSize: 12, marginBottom: 5 }}>• {t}</div>
              ))}
            </div>
          )}

          {/* Change goal */}
          <div style={{ background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 16, padding: "18px" }}>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 14 }}>🎯 Cambiar Objetivo</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {GOALS.map((g) => (
                <button key={g.id} onClick={() => { const p = { ...profile, goal: g.id }; setProfile(p); storage.set("profile", p); }} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", border: `1.5px solid ${profile.goal === g.id ? g.color : "#1e1e2e"}`, background: profile.goal === g.id ? g.color + "15" : "transparent", borderRadius: 12, cursor: "pointer", textAlign: "left" }}>
                  <span style={{ fontSize: 20 }}>{g.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{g.name}</div>
                    <div style={{ color: "#555", fontSize: 11 }}>{g.subtitle}</div>
                  </div>
                  {profile.goal === g.id && <span style={{ color: g.color }}>✓</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ background: "#0f0f14", border: "1px solid #1e1e2e", borderRadius: 16, padding: "18px" }}>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, marginBottom: 20 }}>✏️ Editar Perfil</div>
          {[
            { key: "name", label: "Nombre", type: "text" },
            { key: "age", label: "Edad", type: "number" },
            { key: "weight", label: "Peso (kg)", type: "number" },
            { key: "height", label: "Estatura (cm)", type: "number" },
          ].map(({ key, label, type }) => (
            <div key={key} style={{ marginBottom: 16 }}>
              <Label>{label}</Label>
              <input
                type={type}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                style={{ ...inputStyle }}
              />
            </div>
          ))}
          <button onClick={save} style={{ width: "100%", padding: "16px", borderRadius: 12, border: "none", background: "#E8472A", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
            Guardar Cambios
          </button>
        </div>
      )}
    </div>
  );
}

// ─── APP ROOT ────────────────────────────────────────────────────────────────
export default function App() {
  const [profile, setProfile] = useState(() => storage.get("profile") || null);
  const [logs, setLogs] = useState(() => storage.get("workoutLogs") || {});
  const [bodyWeights, setBodyWeights] = useState(() => storage.get("bodyWeights") || []);
  const [tab, setTab] = useState("home");

  const handleOnboardingDone = (p) => {
    const initialWeight = p.weight ? [{ date: todayStr(), weight: parseFloat(p.weight) }] : [];
    setProfile(p);
    setBodyWeights(initialWeight);
    storage.set("profile", p);
    storage.set("bodyWeights", initialWeight);
  };

  if (!profile) return <OnboardingScreen onDone={handleOnboardingDone} />;

  return (
    <div style={{ background: "#080810", minHeight: "100vh", color: "#fff", fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif", maxWidth: 480, margin: "0 auto", position: "relative" }}>
      {tab === "home" && <HomeScreen profile={profile} logs={logs} bodyWeights={bodyWeights} />}
      {tab === "workout" && <WorkoutScreen logs={logs} setLogs={setLogs} />}
      {tab === "progress" && <ProgressScreen logs={logs} bodyWeights={bodyWeights} />}
      {tab === "profile" && <ProfileScreen profile={profile} setProfile={setProfile} logs={logs} bodyWeights={bodyWeights} />}
      <BottomNav tab={tab} setTab={setTab} />
    </div>
  );
}
