import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Keno Omogha — Data & Analytics Engineer",
  description:
    "Lead Analytics Engineer specialising in data warehousing, knowledge graphs, and investment data systems.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0a0e1a] text-slate-200 antialiased">
        {children}
      </body>
    </html>
  );
}
