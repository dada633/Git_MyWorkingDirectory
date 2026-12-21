import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../../src/api/app.js";

describe("POST /api/menu-suggestions", () => {
  it("returns exactly three menus for a valid eater count", async () => {
    const response = await request(createApp())
      .post("/api/menu-suggestions")
      .send({ eaterCount: 4 });

    expect(response.status).toBe(200);
    expect(response.body.eaterCount).toBe(4);
    expect(response.body.menus).toHaveLength(3);
  });

  it("rejects invalid eater counts", async () => {
    for (const eaterCount of [0, -1, 1.5]) {
      const response = await request(createApp())
        .post("/api/menu-suggestions")
        .send({ eaterCount });

      expect(response.status).toBe(400);
      expect(response.body.code).toBe("INVALID_EATER_COUNT");
    }
  });

  it("returns German menu text and photos", async () => {
    const response = await request(createApp())
      .post("/api/menu-suggestions")
      .send({ eaterCount: 4, language: "de" });

    expect(response.status).toBe(200);
    expect(response.body.menus[0].name).toBe("Tomaten-Pasta aus einer Pfanne");
    expect(response.body.menus[0].photo.url).toBeTruthy();
    expect(response.body.menus[0].photo.altText).toBeTruthy();
  });
});
