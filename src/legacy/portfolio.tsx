"use client";

import { BrowserRouter } from "react-router-dom";
import LegacyApp from "./App";
import { LanguageProvider } from "./context/LanguageContext";

export function LegacyPortfolio() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <LegacyApp />
      </LanguageProvider>
    </BrowserRouter>
  );
}
