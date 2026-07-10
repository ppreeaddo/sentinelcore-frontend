import React from "react";
import { createRoot } from "react-dom/client";
import MainContent from "./MainContent";

createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <MainContent />
  </React.StrictMode>,
);
