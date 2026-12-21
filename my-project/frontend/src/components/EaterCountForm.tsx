interface Props {
  eaterCount: string;
  onEaterCountChange: (value: string) => void;
  onSubmit: () => void;
  error: string | null;
  loading: boolean;
  language: "en" | "de";
  onLanguageChange: (language: "en" | "de") => void;
}

export function EaterCountForm({
  eaterCount,
  onEaterCountChange,
  onSubmit,
  error,
  loading
  ,
  language,
  onLanguageChange
}: Props) {
  const copy = {
    en: { label: "Number of eaters", generate: "Generate menus", generating: "Generating..." },
    de: { label: "Anzahl der Personen", generate: "Menüs erstellen", generating: "Wird erstellt..." }
  }[language];

  return (
    <form
      className="count-form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <div className="language-switch" aria-label={language === "en" ? "Language" : "Sprache"}>
        <button type="button" onClick={() => onLanguageChange("en")} aria-pressed={language === "en"}>EN</button>
        <button type="button" onClick={() => onLanguageChange("de")} aria-pressed={language === "de"}>DE</button>
      </div>
      <label htmlFor="eater-count">{copy.label}</label>
      <div className="count-controls">
        <input
          id="eater-count"
          name="eaterCount"
          type="number"
          min="1"
          step="1"
          value={eaterCount}
          onChange={(event) => onEaterCountChange(event.target.value)}
          aria-describedby={error ? "count-error" : undefined}
        />
        <button type="submit" disabled={loading}>
          {loading ? copy.generating : copy.generate}
        </button>
      </div>
      {error && <p id="count-error" className="error">{error}</p>}
    </form>
  );
}
