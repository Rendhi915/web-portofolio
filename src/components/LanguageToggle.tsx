"use client";

import { useLanguage } from "@/components/providers";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === "en" ? "fr" : "en")}
      className="px-2 py-1 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors uppercase font-mono"
      aria-label="Toggle language"
    >
      {language === "en" ? "FR" : "EN"}
    </button>
  );
}
