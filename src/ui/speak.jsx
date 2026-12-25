import React, { createContext, useContext } from "react";
import { useApp } from "../logic/progress.js";
import { speak } from "../logic/speech.js";
import { spoken } from "../logic/text.js";
import { Volume2 } from "./icons.jsx";

export const VoiceContext = createContext(true);
export const useVariant = () => useApp()?.progress.settings.variant || "es";
/** Some quando o aparelho não tem voz em espanhol; Ajustes explica como instalar. */
export function SpeakButton({ text, size = 18, slow = false }) {
  const ok = useContext(VoiceContext);
  if (!ok) return null;
  return (
    <button type="button" className="say" aria-label={`Ouvir: ${text.slice(0, 60)}`} onClick={(e) => { e.stopPropagation(); e.preventDefault(); speak(spoken(text), { slow }); }}>
      <Volume2 size={size} aria-hidden="true" />
    </button>
  );
}
