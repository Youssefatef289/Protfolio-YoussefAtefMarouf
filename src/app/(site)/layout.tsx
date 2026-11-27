import React from "react";
import { LanguageProvider } from "@/app/context/LanguageContext";
import { AuthDialogProvider } from "@/app/context/AuthDialogContext";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider>
      <AuthDialogProvider>{children}</AuthDialogProvider>
    </LanguageProvider>
  );
}
