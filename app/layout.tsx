import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "CIVIC ARBITER",
  description: "Automated Civic Issue Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav className="nav">
          <div className="nav-content">
            <Link href="/" className="nav-logo">
              CIVIC ARBITER
            </Link>
            <div className="nav-links">
              <Link href="/submit" className="nav-link">Submit</Link>
              <Link href="/cases" className="nav-link">Cases</Link>
              <Link href="/map" className="nav-link">Map</Link>
              <Link href="/authority" className="nav-link">Authority</Link>
              <Link href="/escalation" className="nav-link">Escalation</Link>
              <Link href="/neglect-ledger" className="nav-link">Ledger</Link>
              <Link href="/analytics" className="nav-link">Analytics</Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
