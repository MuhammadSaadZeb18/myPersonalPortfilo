"use client";

import { createContext, useContext } from "react";

const PortfolioContext = createContext(null);

export function PortfolioProvider({ content, children }) {
  return <PortfolioContext.Provider value={content}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const content = useContext(PortfolioContext);
  if (!content) throw new Error("Portfolio content provider is missing");
  return content;
}
