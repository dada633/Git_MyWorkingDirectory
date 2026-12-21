import express, { type NextFunction, type Request, type Response } from "express";
import { validateEaterCount } from "../services/eater-count-validator.js";
import { ChefkochConnector } from "../recipes/chefkoch-connector.js";
import { generateMenus } from "../services/menu-generator.js";

export function createApp() {
  const app = express();
  app.use(express.json());

  app.post("/api/menu-suggestions", async (req: Request, res: Response) => {
    const validation = validateEaterCount(req.body);
    if (!validation.success) {
      res.status(400).json({ code: "INVALID_EATER_COUNT", message: validation.message });
      return;
    }

    try {
      const recipes = await new ChefkochConnector().getApprovedCatalog();
      const menus = generateMenus(recipes, validation.eaterCount, validation.language);
      res.json({ eaterCount: validation.eaterCount, menus });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Menu generation unavailable.";
      res.status(503).json({ code: "SOURCE_UNAVAILABLE", message });
    }
  });

  app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const message = error instanceof Error ? error.message : "Unexpected server error.";
    res.status(500).json({ code: "INTERNAL_ERROR", message });
  });

  return app;
}
