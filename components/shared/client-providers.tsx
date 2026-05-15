"use client";

import React, { ReactNode } from "react";
import { LanguageProvider } from "../../hooks/useLanguage";

export function ClientProviders({ children }: { children: ReactNode }) {
  return <LanguageProvider>{children}</LanguageProvider>;
}
