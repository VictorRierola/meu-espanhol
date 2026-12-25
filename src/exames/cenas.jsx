// Ilustrações originais para as tarefas de descrever imagem. O que aparece aqui precisa bater com data/oral.js.
import React from "react";
const P = ({ x, y, s = 1, shirt, skin = "#d9a07a", hair = "#3b2a24", legs = "#33406e", children, h = 74 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-15" y={h - 4} width="12" height="44" rx="4" fill={legs} /><rect x="3" y={h - 4} width="12" height="44" rx="4" fill={legs} />
    <path d={`M-20 ${h} V38 Q-20 26 -8 26 H8 Q20 26 20 38 V${h} Z`} fill={shirt} />
    <circle cx="0" cy="10" r="15" fill={skin} /><path d="M-16 10 Q-17 -8 0 -8 Q17 -8 16 10 Q10 0 0 1 Q-10 0 -16 10" fill={hair} />
    <circle cx="-5" cy="12" r="1.6" fill="#222" /><circle cx="6" cy="12" r="1.6" fill="#222" /><path d="M-4 18 Q0 21 5 18" stroke="#7a3b2e" strokeWidth="1.6" fill="none" />
    {children}
  </g>
);
const Arm = ({ d, c = "#d9a07a" }) => <path d={d} stroke={c} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />;
const S = ({ children }) => <svg className="ex-scene" viewBox="0 0 480 300" role="img" aria-label="Ilustração para descrever em espanhol">{children}</svg>;
const Tree = ({ x }) => <g><rect x={x - 8} y="120" width="16" height="100" fill="#8a5a3b" /><circle cx={x} cy="95" r="48" fill="#4f9460" /><circle cx={x - 28} cy="115" r="28" fill="#4f9460" /><circle cx={x + 30} cy="112" r="28" fill="#458657" /></g>;

export const SCENES = {
  cocina: () => (
    <S><rect width="480" height="300" fill="#f7efe0" /><rect y="235" width="480" height="65" fill="#d8c3a5" />
      <rect x="28" y="40" width="110" height="95" fill="#fff" /><rect x="35" y="47" width="96" height="81" fill="#a9d6f2" /><circle cx="105" cy="72" r="15" fill="#ffc93c" /><path d="M83 47 V128 M35 88 H131" stroke="#fff" strokeWidth="5" />
      <rect x="330" y="150" width="130" height="95" fill="#c7d0e4" /><rect x="325" y="142" width="140" height="10" fill="#6b7896" /><rect x="350" y="175" width="60" height="50" rx="5" fill="#56627f" /><path d="M395 118 h48 v22 h-48 z M443 125 h18" fill="#6b7896" stroke="#6b7896" strokeWidth="5" /><path d="M408 108 q5 -8 0 -16 M425 108 q5 -8 0 -16" stroke="#b9b3a7" strokeWidth="3" fill="none" />
      <P x={350} y={90} s={1.25} shirt="#ffc93c" hair="#5a3322"><path d="M-16 6 Q-22 24 -16 32" stroke="#5a3322" strokeWidth="7" fill="none" /><Arm d="M16 40 L30 52 L42 32" /></P>
      <rect x="120" y="190" width="150" height="12" fill="#a9714b" /><rect x="130" y="202" width="10" height="68" fill="#a9714b" /><rect x="250" y="202" width="10" height="68" fill="#a9714b" />
      {[145, 168, 191].map((x) => <g key={x}><circle cx={x} cy="180" r="11" fill="#c9372c" /><path d={`M${x} 170 q2 -6 6 -7`} stroke="#4f7a3a" strokeWidth="3" fill="none" /></g>)}
      <path d="M226 190 V160 Q226 152 231 150 V138 H241 V150 Q246 152 246 160 V190 Z" fill="#3f8f6b" />
      <P x={92} y={168} s={0.9} shirt="#4c74d9" hair="#5a3322"><Arm d="M16 40 L30 34" /></P></S>
  ),
  mercado: () => (
    <S><rect width="480" height="300" fill="#bfe2f5" /><circle cx="430" cy="42" r="24" fill="#ffc93c" /><rect y="230" width="480" height="70" fill="#e6d6b8" /><path d="M0 230 V150 H60 V120 H120 V160 H190 V130 H260 V165 H330 V125 H400 V155 H480 V230 Z" fill="#e8c9a6" />
      <P x={150} y={100} s={1.1} shirt="#eef1f8" hair="#6a6a6a"><path d="M-12 40 H12 V74 H-12 Z" fill="#2f7a55" /><path d="M-10 40 L-6 27 M10 40 L6 27" stroke="#2f7a55" strokeWidth="3" /><Arm d="M18 42 L36 50" /></P>
      <rect x="40" y="70" width="8" height="190" fill="#8a5a3b" /><rect x="250" y="70" width="8" height="190" fill="#8a5a3b" />
      <path d="M25 72 L45 38 H253 L273 72 Z" fill="#fff" />{[0, 2, 4].map((i) => <path key={i} d={`M${25 + i * 41.3} 72 L${45 + i * 34.7} 38 H${45 + (i + 1) * 34.7} L${25 + (i + 1) * 41.3} 72 Z`} fill="#c9372c" />)}
      <rect x="35" y="195" width="228" height="68" fill="#b07a4e" />
      {[["#f08a24", 55], ["#c9372c", 125], ["#5d9b3f", 195]].map(([c, x]) => <g key={x}><rect x={x - 12} y="188" width="64" height="20" fill="#8a5a3b" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={x + i * 13} cy="184" r="8" fill={c} />)}{[0, 1, 2].map((i) => <circle key={i} cx={x + 7 + i * 13} cy="172" r="8" fill={c} />)}</g>)}
      <P x={315} y={122} s={1.15} shirt="#8d4fa8" hair="#c9c9c9" legs="#8d4fa8"><Arm d="M-17 42 L-32 50" /><Arm d="M18 42 L24 66" /><path d="M14 68 H36 L39 98 H11 Z" fill="#ffc93c" /></P>
      <P x={405} y={132} s={1.05} shirt="#3f8f6b" legs="#4b5680"><Arm d="M-18 42 L-20 66" /><Arm d="M18 42 L20 66" /></P></S>
  ),
  parque: () => (
    <S><rect width="480" height="300" fill="#cfe9f7" /><rect y="190" width="480" height="110" fill="#9fcf86" /><path d="M0 285 Q240 235 480 285 V300 H0 Z" fill="#e6d6b8" /><Tree x={70} /><Tree x={420} />
      <rect x="135" y="172" width="150" height="9" fill="#a9714b" /><rect x="135" y="156" width="150" height="9" fill="#a9714b" /><rect x="130" y="200" width="160" height="11" fill="#a9714b" /><rect x="142" y="211" width="8" height="32" fill="#56627f" /><rect x="270" y="211" width="8" height="32" fill="#56627f" />
      <g transform="translate(195 128)"><path d="M-20 74 V38 Q-20 26 -8 26 H8 Q20 26 20 38 V74 Z" fill="#6b7896" /><path d="M-12 74 H22 V112 M4 74 H34 V112" stroke="#4b3b32" strokeWidth="13" fill="none" /><circle cx="0" cy="10" r="15" fill="#e0b08e" /><path d="M-15 8 Q-16 0 -12 -2 M15 8 Q16 0 12 -2" stroke="#eee" strokeWidth="5" /><circle cx="-5" cy="11" r="4" fill="none" stroke="#333" strokeWidth="1.5" /><circle cx="6" cy="11" r="4" fill="none" stroke="#333" strokeWidth="1.5" /><path d="M-6 20 Q0 17 7 20" stroke="#eee" strokeWidth="3" /><Arm d="M-16 42 L-10 60 L4 58" c="#6b7896" /><path d="M-6 46 L10 50 L26 46 V66 L10 70 L-6 66 Z" fill="#fff" stroke="#c9372c" strokeWidth="3" /></g>
      <P x={335} y={158} s={0.8} shirt="#e0567a" legs="#e0567a" hair="#7a4a22"><Arm d="M16 40 L28 22" /><path d="M28 22 Q34 -20 30 -52" stroke="#555" strokeWidth="1.8" fill="none" /><ellipse cx="30" cy="-74" rx="20" ry="24" fill="#c9372c" /></P>
      <g fill="#8a5a3b"><rect x="80" y="232" width="48" height="20" rx="9" /><circle cx="132" cy="226" r="11" /><path d="M138 226 h12 v7 h-12 z M125 218 l-3 14 7 -4 z" /><rect x="84" y="246" width="6" height="20" /><rect x="116" y="246" width="6" height="20" /><path d="M82 236 Q68 228 70 216" stroke="#8a5a3b" strokeWidth="5" fill="none" /></g></S>
  ),
  oficina: () => (
    <S><rect width="480" height="300" fill="#eef1f8" /><rect y="245" width="480" height="55" fill="#c7d0e4" />
      <rect x="205" y="30" width="190" height="115" fill="#fff" stroke="#6b7896" strokeWidth="4" /><path d="M225 45 V128 H380" stroke="#6b7896" strokeWidth="3" fill="none" /><path d="M235 58 L270 70 L300 66 L335 98 L368 118" stroke="#c9372c" strokeWidth="5" fill="none" strokeLinejoin="round" /><path d="M370 104 V120 H354" stroke="#c9372c" strokeWidth="5" fill="none" />
      <P x={150} y={95} s={1.25} shirt="#2446b8" hair="#5a3322"><path d="M-15 6 Q-21 22 -15 30 M15 6 Q21 22 15 30" stroke="#5a3322" strokeWidth="7" fill="none" /><Arm d="M17 40 L38 32 L58 14" /><Arm d="M-18 42 L-20 66" /></P>
      <P x={285} y={158} s={1.05} shirt="#3f8f6b" hair="#222"><path d="M-6 18 Q0 14 7 18" stroke="#d9a07a" strokeWidth="5" /><path d="M-5 20 Q0 16 6 20" stroke="#7a3b2e" strokeWidth="1.8" fill="none" /><Arm d="M17 44 L30 34 L14 2" /></P>
      <P x={400} y={158} s={1.05} shirt="#b06a2c" hair="#a8743a"><Arm d="M-16 44 L-10 62 L10 62" /></P>
      <rect x="215" y="228" width="250" height="14" fill="#a9714b" /><rect x="225" y="242" width="10" height="50" fill="#a9714b" /><rect x="445" y="242" width="10" height="50" fill="#a9714b" /><rect x="325" y="206" width="44" height="22" rx="2" fill="#56627f" /><rect x="440" y="214" width="14" height="14" rx="2" fill="#fff" stroke="#6b7896" /></S>
  ),
};
