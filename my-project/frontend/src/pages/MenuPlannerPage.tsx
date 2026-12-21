import { useState } from "react";
import { EaterCountForm } from "../components/EaterCountForm";
import { MenuResultList } from "../components/MenuResultList";
import { ResultState } from "../components/ResultState";
import { requestMenus } from "../services/menu-api";
import type { Menu } from "../types";

export function MenuPlannerPage() {
  const [eaterCount, setEaterCount] = useState("4");
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<"en" | "de">("en");

  const copy = {
    en: {
      eyebrow: "Fast vegetarian planning",
      title: "Choose dinner for everyone",
      subtitle: "Get three complete menus ready in 30 minutes or less.",
      invalid: "Eater count must be a positive whole number."
    },
    de: {
      eyebrow: "Schnelle vegetarische Planung",
      title: "Finden Sie das Abendessen für alle",
      subtitle: "Erhalten Sie drei komplette Menüs in höchstens 30 Minuten.",
      invalid: "Die Anzahl der Personen muss eine positive ganze Zahl sein."
    }
  }[language];

  async function changeLanguage(nextLanguage: "en" | "de") {
    setLanguage(nextLanguage);
    setError(null);
    if (menus.length > 0) {
      setLoading(true);
      try {
        const response = await requestMenus(Number(eaterCount), nextLanguage);
        setMenus(response.menus);
      } catch (requestError) {
        setMenus([]);
        setError(requestError instanceof Error ? requestError.message : "Menu generation failed.");
      } finally {
        setLoading(false);
      }
    }
  }

  async function generateMenus() {
    const count = Number(eaterCount);
    if (!Number.isInteger(count) || count < 1) {
      setError(copy.invalid);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await requestMenus(count, language);
      setMenus(response.menus);
    } catch (requestError) {
      setMenus([]);
      setError(requestError instanceof Error ? requestError.message : "Menu generation failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <header className="hero">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p>{copy.subtitle}</p>
      </header>
      <EaterCountForm
        eaterCount={eaterCount}
        onEaterCountChange={setEaterCount}
        onSubmit={generateMenus}
        error={error}
        loading={loading}
        language={language}
        onLanguageChange={changeLanguage}
      />
      <ResultState loading={loading} error={error} language={language} />
      {menus.length > 0 && <MenuResultList menus={menus} language={language} />}
    </main>
  );
}
