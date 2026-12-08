export type Locale = "en" | "hi" | "hinglish";

export interface LocalizedText {
  en: string;
  hi: string;
  hinglish: string;
}

export interface LocalizedList {
  en: string[];
  hi: string[];
  hinglish: string[];
}

export const LOCALE_OPTIONS: { id: Locale; shortLabel: string; label: string }[] = [
  { id: "en", shortLabel: "EN", label: "English" },
  { id: "hi", shortLabel: "हिन्दी", label: "हिन्दी" },
  { id: "hinglish", shortLabel: "Hinglish", label: "Hinglish" },
];

export function pickText(locale: Locale, copy: LocalizedText): string {
  return copy[locale];
}

export function pickList(locale: Locale, list: LocalizedList): string[] {
  return list[locale];
}
