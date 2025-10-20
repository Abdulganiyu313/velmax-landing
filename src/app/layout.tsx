import "../styles/globals.css";

export const metadata = {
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
      <body>{children}</body>
    </html>
  );
}
