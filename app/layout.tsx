import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitHub Changelog Automator – Auto-generate changelogs from PR labels and commits",
  description: "Analyzes GitHub PRs and generates formatted changelogs with smart categorization. For engineering teams, product managers, and open source maintainers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f154b45f-c84f-4e05-82e5-cd45d3260527"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
