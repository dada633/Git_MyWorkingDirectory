import type { Menu } from "../types";
import { IngredientList } from "./IngredientList";
import { PreparationSteps } from "./PreparationSteps";

export function MenuResultList({
  menus,
  language
}: {
  menus: Menu[];
  language: "en" | "de";
}) {
  return (
    <div className="menu-grid" aria-live="polite">
      {menus.map((menu) => (
        <article className="menu-card" key={menu.id}>
          {menu.photo.url ? (
            <img
              className="menu-photo"
              src={menu.photo.url}
              alt={menu.photo.altText}
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.insertAdjacentHTML(
                  "afterend",
                  `<p class="photo-fallback">${menu.photo.altText}</p>`
                );
              }}
            />
          ) : (
            <p className="photo-fallback">{menu.photo.altText}</p>
          )}
          <header>
            <p className="time">{menu.preparationTimeMinutes} min</p>
            <h2>{menu.name}</h2>
          </header>
          <IngredientList ingredients={menu.ingredients} language={language} />
          <PreparationSteps steps={menu.preparationSteps} language={language} />
          <footer>
            {menu.sources.map((source) => (
              <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
                {language === "en" ? "Source" : "Quelle"}: {source.name}
              </a>
            ))}
          </footer>
        </article>
      ))}
    </div>
  );
}
