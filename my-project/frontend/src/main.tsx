import React from "react";
import ReactDOM from "react-dom/client";
import { MenuPlannerPage } from "./pages/MenuPlannerPage";
import "./styles/app.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MenuPlannerPage />
  </React.StrictMode>
);
