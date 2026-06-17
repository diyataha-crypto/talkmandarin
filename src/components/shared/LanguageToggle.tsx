import { useLanguage } from '../../i18n/LanguageContext';
import { LANGUAGE_LABELS, type Language } from '../../i18n/translations';

const LANGUAGES: Language[] = ['en', 'zh'];

/** Small EN/中文 toggle for the bilingual interface. */
export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="inline-flex rounded-tm-md border-2 border-tm-line bg-tm-card p-1 shadow-tm-line">
      {LANGUAGES.map((lang) => {
        const isActive = lang === language;
        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLanguage(lang)}
            aria-pressed={isActive}
            className={`min-h-10 rounded-tm-sm px-3 font-display text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-4 focus-visible:outline-tm-blue ${
              isActive ? 'bg-tm-teal text-white' : 'text-tm-ink-soft'
            }`}
          >
            {LANGUAGE_LABELS[lang]}
          </button>
        );
      })}
    </div>
  );
}
