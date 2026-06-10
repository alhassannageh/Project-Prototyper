import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily Todos",
  description: "Task Management Made Simple",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-sky-50 to-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
