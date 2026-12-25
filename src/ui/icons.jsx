import React from "react";

export function Icon({ size = 16, style = {}, className, children, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={{ display: "inline-block", verticalAlign: "middle", flexShrink: 0, ...style }}
      className={className} {...rest}>
      {children}
    </svg>
  );
}
export const LayoutDashboard = (p) => <Icon {...p}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h5v-6h2v6h5a1 1 0 0 0 1-1V9.5"/></Icon>;
export const Layers = (p) => <Icon {...p}><polygon points="12,3 21,8 12,13 3,8"/><polyline points="3,13 12,18 21,13"/></Icon>;
export const BookOpen = (p) => <Icon {...p}><path d="M3 5c3-1.5 6-1.5 9 0v14c-3-1.5-6-1.5-9 0V5Z"/><path d="M21 5c-3-1.5-6-1.5-9 0v14c3-1.5 6-1.5 9 0V5Z"/></Icon>;
export const Clock3 = (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></Icon>;
export const MessageSquareText = (p) => <Icon {...p}><path d="M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-4 4v-4H5a1 1 0 0 1-1-1V5Z"/><line x1="7" y1="8" x2="17" y2="8"/><line x1="7" y1="11" x2="14" y2="11"/></Icon>;
export const Dumbbell = (p) => <Icon {...p}><line x1="4" y1="12" x2="20" y2="12"/><rect x="2" y="9" width="4" height="6" rx="1"/><rect x="18" y="9" width="4" height="6" rx="1"/><rect x="8" y="10.5" width="2" height="3"/><rect x="14" y="10.5" width="2" height="3"/></Icon>;
export const Volume2 = (p) => <Icon {...p}><path d="M4 9v6h4l5 4V5L8 9H4Z"/><path d="M16 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/></Icon>;
export const Award = (p) => <Icon {...p}><circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/></Icon>;
export const Library = (p) => <Icon {...p}><rect x="4" y="4" width="4" height="16" rx="0.5"/><rect x="10" y="4" width="4" height="16" rx="0.5"/><path d="M17 5l4 1-3 15-4-1 3-15Z"/></Icon>;
export const CalendarDays = (p) => <Icon {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/></Icon>;
export const Search = (p) => <Icon {...p}><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/></Icon>;
export const Check = (p) => <Icon {...p}><polyline points="4,12 9,17 20,6"/></Icon>;
export const X = (p) => <Icon {...p}><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></Icon>;
export const RotateCcw = (p) => <Icon {...p}><path d="M3 12a9 9 0 1 0 3-6.7"/><polyline points="3,4 3,9 8,9"/></Icon>;
export const Flame = (p) => <Icon {...p}><path d="M12 2c1 4-4 5-4 9a4 4 0 0 0 8 0c0-2-1-3-1-5 2 1 3 3 3 6a6 6 0 1 1-12 0c0-5 3-6 6-10Z"/></Icon>;
export const Target = (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/></Icon>;
export const ChevronDown = (p) => <Icon {...p}><polyline points="6,9 12,15 18,9"/></Icon>;
export const ChevronRight = (p) => <Icon {...p}><polyline points="9,6 15,12 9,18"/></Icon>;
export const ChevronLeft = (p) => <Icon {...p}><polyline points="15,6 9,12 15,18"/></Icon>;
export const Star = (p) => <Icon {...p}><polygon points="12,2 15,9 22,9.5 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9.5 9,9"/></Icon>;
export const ArrowRight = (p) => <Icon {...p}><line x1="4" y1="12" x2="19" y2="12"/><polyline points="13,6 19,12 13,18"/></Icon>;
export const Sparkles = (p) => <Icon {...p}><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z"/><path d="M19 14.5l0.7 2 2 0.7-2 0.7-0.7 2-0.7-2-2-0.7 2-0.7 0.7-2Z"/></Icon>;
export const Loader2 = (p) => <Icon {...p} className={`${p.className || ""} animate-spin`.trim()}><circle cx="12" cy="12" r="9" strokeOpacity="0.25"/><path d="M21 12a9 9 0 0 0-9-9"/></Icon>;
export const PenLine = (p) => <Icon {...p}><path d="M13 4 20 11 9 22H2v-7Z"/><line x1="11" y1="6" x2="18" y2="13"/></Icon>;
export const Mic = (p) => <Icon {...p}><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></Icon>;
export const PlayCircle = (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><polygon points="10,8 16,12 10,16" fill="currentColor" stroke="none"/></Icon>;
export const ExternalLink = (p) => <Icon {...p}><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/><polyline points="14,3 21,3 21,10"/><line x1="10" y1="14" x2="21" y2="3"/></Icon>;
export const Filter = (p) => <Icon {...p}><polygon points="3,4 21,4 14,13 14,20 10,20 10,13"/></Icon>;
export const Clapperboard = (p) => <Icon {...p}><path d="M3 8.5 5 4h3l-2 4.5Z"/><path d="M8 8.5 10 4h3l-2 4.5Z"/><path d="M13 8.5 15 4h3l-2 4.5Z"/><path d="M18 8.5 20 4h1v4.5Z"/><path d="M3 8.5h18V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.5Z"/></Icon>;

/* Polyfill de almacenamiento: capa simple sobre localStorage,
   con la misma forma de API (get/set async), para que useProgress no cambie. */
