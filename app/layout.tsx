import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Liv's Law - Unified Theory of Reality",
  description: "A unified theory of reality governed by the golden ratio (φ = 1.618033988749895). From quantum mechanics to consciousness.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-black text-white">
        <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-sm border-b border-amber-500/20">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <a href="/" className="text-2xl font-bold text-amber-500">φ Liv's Law</a>
            <div className="hidden md:flex gap-8">
              <a href="/laws" className="hover:text-amber-500 transition-colors">Laws</a>
              <a href="/ai" className="hover:text-amber-500 transition-colors">φ-AI</a>
              <a href="/research" className="hover:text-amber-500 transition-colors">Research</a>
              <a href="/interactive" className="hover:text-amber-500 transition-colors">Interactive</a>
              <a href="mailto:info@hsoulutions.com" className="hover:text-amber-500 transition-colors">Contact</a>
            </div>
          </div>
        </nav>
        <div className="pt-16">
          {children}
        </div>
      </body>
    </html>
  );
}
