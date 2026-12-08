"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Locale } from "@/data/i18n/types";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
}

const STORAGE_KEY = "smartgali_locale";
const LOCALE_EVENT = "smartgali-locale-change";

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
});

function isValidLocale(value: string | null): value is Locale {
  return value === "en" || value === "hi" || value === "hinglish";
}

function getClientSnapshot(): Locale {
  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang");
    if (isValidLocale(queryLang)) {
      window.localStorage.setItem(STORAGE_KEY, queryLang);
      return queryLang;
    }
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLocale(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted modes
  }
  return "en";
}

function getServerSnapshot(): Locale {
  return "en";
}

function subscribe(callback: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (!event.key || event.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = locale === "hi" ? "hi" : "en";
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", next);
        window.history.replaceState({}, "", url.toString());
      }
      window.dispatchEvent(new Event(LOCALE_EVENT));
    } catch {
      // Ignore storage write errors
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
