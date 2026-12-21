import { createApp } from "./api/app.js";

const port = Number(process.env.PORT ?? 3001);
createApp().listen(port, "127.0.0.1", () => {
  console.log(`Vegetarian menu planner API listening on http://127.0.0.1:${port}`);
});
