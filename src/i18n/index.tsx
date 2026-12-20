import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { bn } from "./bn";
import { en, type Dict } from "./en";

export type Lang = "en" | "bn";
const DICTS: Record<Lang, Dict> = { en, bn };
const KEY = "sifnex-lang";

interface Ctx { lang: Lang; d: Dict; setLang: (l: Lang) => void }
const I18n = createContext<Ctx>({ lang: "en", d: en, setLang: () => {} });

function initial(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "en" || saved === "bn") return saved;
  } catch { /* storage unavailable */ }
  return typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("bn") ? "bn" : "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);
  const setLang = useCallback((l: Lang) => { setLangState(l); try { localStorage.setItem(KEY, l); } catch { /* ignore */ } }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const value = useMemo(() => ({ lang, d: DICTS[lang], setLang }), [lang, setLang]);
  return <I18n.Provider value={value}>{children}</I18n.Provider>;
}

export const useI18n = () => useContext(I18n);
export { DICTS };
