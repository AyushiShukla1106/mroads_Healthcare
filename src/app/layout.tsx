import type { Metadata } from "next";
import { MuiProvider } from "@/components/layout/MuiProvider";
import { Navbar } from "@/components/layout/Navbar";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "CareVoice — Healthcare Grievance System", template: "%s | CareVoice" },
  description: "A secure platform for submitting and tracking healthcare grievances, incidents, and complaints.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ margin: 0, backgroundColor: "#f1f5f9", minHeight: "100vh" }}>
        <MuiProvider>
          <ErrorBoundary>
            <Navbar />
            <main>{children}</main>
          </ErrorBoundary>
        </MuiProvider>
      </body>
    </html>
  );
}
