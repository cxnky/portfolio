import { Archivo, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const display = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-display" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body" });

const title = "Connor Wright | Software Developer";
const description =
  "Portfolio of Connor Wright, a software developer working in C#, .NET and SQL Server, and the creator of Asphalt, a Discord bot with over 86 million users.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_GB" },
  icons: { icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/favicon.svg", type: "image/svg+xml" }] },
};

export const viewport = { themeColor: "#0F0E0C" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-20 focus:rounded focus:bg-ink focus:px-4 focus:py-3 focus:font-semibold focus:text-canvas"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
