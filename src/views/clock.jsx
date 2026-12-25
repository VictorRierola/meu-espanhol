import React, { useEffect, useState } from "react";
import { timePhrase } from "../logic/clock.js";
import { speak } from "../logic/speech.js";
import { Card, Choice } from "../ui/kit.jsx";
import { SpeakButton } from "../ui/speak.jsx";
import { INK, RED } from "../ui/tokens.js";

export function pad2(n) { return String(n).padStart(2, "0"); }

export function clockHandPoint(angleDeg, length) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: 120 + length * Math.sin(rad), y: 120 - length * Math.cos(rad) };
}

export function InteractiveClock({ registerAnswer }) {
  const [h12, setH12] = useState(3);
  const [minute, setMinute] = useState(0);
  const [period, setPeriod] = useState("AM");
  const [dragging, setDragging] = useState(null);
  const svgRef = React.useRef(null);

  const [mode, setMode] = useState("libre");
  const [target, setTarget] = useState(null);
  const [checked, setChecked] = useState(null);
  const [revealed, setRevealed] = useState(false);

  const hour24 = period === "AM" ? (h12 === 12 ? 0 : h12) : (h12 === 12 ? 12 : h12 + 12);
  const phrase = timePhrase(hour24, minute);

  function angleFromEvent(e) {
    const rect = svgRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const px = clientX - cx, py = clientY - cy;
    let deg = Math.atan2(px, -py) * (180 / Math.PI);
    if (deg < 0) deg += 360;
    return deg;
  }

  useEffect(() => {
    if (!dragging) return;
    const move = (e) => {
      e.preventDefault();
      const deg = angleFromEvent(e);
      if (dragging === "minute") {
        let m = Math.round(deg / 30) * 5;
        if (m === 60) m = 0;
        setMinute(m);
      } else {
        let h = Math.round(deg / 30) % 12;
        if (h === 0) h = 12;
        setH12(h);
      }
      setChecked(null);
      setRevealed(false);
    };
    const up = () => setDragging(null);
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, [dragging]);

  const minuteAngle = minute * 6;
  const hourAngle = (h12 % 12) * 30 + minute * 0.5;
  const minuteEnd = clockHandPoint(minuteAngle, 82);
  const hourEnd = clockHandPoint(hourAngle, 52);

  function newChallenge() {
    const rh = Math.floor(Math.random() * 24);
    const rm = Math.floor(Math.random() * 12) * 5;
    setTarget({ hour24: rh, minute: rm });
    setChecked(null);
    setRevealed(false);
  }

  function checkChallenge() {
    if (!target) return;
    const ok = hour24 === target.hour24 && minute === target.minute;
    setChecked(ok);
    if (registerAnswer && checked === null && !revealed) registerAnswer(ok);
    if (ok) speak(phrase.fr);
  }

  const targetLabel = target ? `${pad2(target.hour24)}:${pad2(target.minute)}` : "";

  const step = (dm) => {
    const total = (hour24 * 60 + minute + dm + 1440) % 1440;
    const h = Math.floor(total / 60);
    setPeriod(h < 12 ? "AM" : "PM"); setH12(h % 12 || 12); setMinute(total % 60); setChecked(null); setRevealed(false);
  };
  return (
    <Card>
      <Choice label="Modo" value={mode} onChange={(m) => { setMode(m); if (m === "reto") newChallenge(); else setChecked(null); }} options={[["libre", "Explorar"], ["reto", "Desafio"]]} />
      {mode === "reto" && target && (
        <div className="note note-tip my-4 flex items-center justify-between flex-wrap gap-3">
          <p className="text-xl">Ajuste o relógio: <b lang="es">{timePhrase(target.hour24, target.minute).fr}</b></p>
          <button type="button" className="link min-h-[2.75rem]" onClick={newChallenge}>Outra hora</button>
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-8 items-center mt-5">
        <svg ref={svgRef} role="img" aria-label={`Relógio marcando ${pad2(h12)}:${pad2(minute)}`} viewBox="0 0 240 240" width="220" height="220" style={{ touchAction: "none", userSelect: "none", flexShrink: 0 }}>
          <circle cx="120" cy="120" r="112" fill="#fff" stroke={INK} strokeWidth="2" />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = i * 30;
            const outer = clockHandPoint(a, 100);
            const inner = clockHandPoint(a, 90);
            const num = clockHandPoint(a, 76);
            return (
              <g key={i}>
                <line x1={outer.x} y1={outer.y} x2={inner.x} y2={inner.y} stroke={INK} strokeWidth={i % 3 === 0 ? 2.5 : 1.5} />
                <text x={num.x} y={num.y + 4} fontSize="13" textAnchor="middle" fill={INK} fontWeight={i % 3 === 0 ? "700" : "400"}>{i === 0 ? 12 : i}</text>
              </g>
            );
          })}
          <line x1="120" y1="120" x2={hourEnd.x} y2={hourEnd.y} stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <line x1="120" y1="120" x2={hourEnd.x} y2={hourEnd.y} stroke="transparent" strokeWidth="26" strokeLinecap="round"
            onPointerDown={(e) => { e.preventDefault(); setDragging("hour"); }} style={{ cursor: "grab" }} />
          <line x1="120" y1="120" x2={minuteEnd.x} y2={minuteEnd.y} stroke={RED} strokeWidth="4" strokeLinecap="round" />
          <line x1="120" y1="120" x2={minuteEnd.x} y2={minuteEnd.y} stroke="transparent" strokeWidth="24" strokeLinecap="round"
            onPointerDown={(e) => { e.preventDefault(); setDragging("minute"); }} style={{ cursor: "grab" }} />
          <circle cx="120" cy="120" r="5" fill={INK} />
        </svg>

        <div className="flex-1 w-full">
          <p className="text-4xl font-bold tabular-nums mb-3">{mode === "reto" && checked !== true ? `${pad2(h12)}:${pad2(minute)}` : `${pad2(hour24)}:${pad2(minute)}`}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            <button type="button" className="btn line" onClick={() => step(-60)}>1 h menos</button><button type="button" className="btn line" onClick={() => step(60)}>1 h mais</button>
            <button type="button" className="btn line" onClick={() => step(-5)}>5 min menos</button><button type="button" className="btn line" onClick={() => step(5)}>5 min mais</button>
          </div>
          <Choice label="Período" value={period} onChange={(x) => { setPeriod(x); setChecked(null); }} options={[["AM", "Antes do meio-dia"], ["PM", "Depois do meio-dia"]]} />
          <div aria-live="polite" className="mt-4">
            {(mode === "libre" || checked === true) && <div className="flex items-start gap-2"><div><p lang="es" className="text-2xl">{phrase.fr}</p><p className="soft">{phrase.es}</p></div><SpeakButton text={phrase.fr} /></div>}
            {checked === false && <p style={{ color: RED }}><b>Ainda não.</b> {revealed ? <>Era {targetLabel}.</> : <button type="button" className="link" onClick={() => setRevealed(true)}>Ver a hora em números</button>}</p>}
            {checked === true && <p style={{ color: "var(--ok)" }}><b>Certo.</b></p>}
          </div>
          {mode === "reto" && <button type="button" className="btn mt-4" onClick={checked === true ? newChallenge : checkChallenge}>{checked === true ? "Próxima hora" : "Verificar"}</button>}
        </div>
      </div>
      <p className="soft mt-6 pt-4 border-t max-w-[65ch]" style={{ borderColor: "var(--line)" }}>
        <span lang="es">Es la una</span>, mas <span lang="es">son las dos</span>. Até a meia hora se soma: <span lang="es">y cuarto, y media</span>. Depois se subtrai da hora seguinte: <span lang="es">menos cuarto</span>. Em boa parte da América Latina também se diz <span lang="es">un cuarto para las tres</span>.
      </p>
    </Card>
  );
}
