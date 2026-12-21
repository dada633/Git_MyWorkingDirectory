import type { Menu } from "../types";

export interface MenuResponse {
  eaterCount: number;
  menus: Menu[];
}

export async function requestMenus(
  eaterCount: number,
  language: "en" | "de"
): Promise<MenuResponse> {
  const response = await fetch("/api/menu-suggestions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ eaterCount, language })
  });

  const body = await response.json();
  if (!response.ok) {
    throw new Error(body.message ?? "Menu generation failed.");
  }
  return body as MenuResponse;
}
