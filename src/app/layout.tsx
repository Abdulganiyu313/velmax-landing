import type { Metadata } from "next";
import "./../styles/globals.css";

export const metadata: Metadata = {
  title: "VELMAX Agritech LTD — Empowering Africa’s Livestock Economy",
  description:
    "Connecting verified Northern suppliers to Southern buyers with trusted logistics, installment payments, and transparent grading via VAGS.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-velmax-sand text-velmax-primary">{children}</body>
    </html>
  );
}
