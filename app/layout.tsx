import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';


const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hu" className="bg-slate-900 text-slate-100">
      <body className={`{inter.className} flex flex-col min-h-screen`}>
        
        {/* Navigáció */}
        <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md">
          <nav className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold hover:text-[#226ECA] transition">
              portfolio
            </Link>
            <div className="space-x-6">
              <Link href="/"className="hover:text-[#226ECA] transition">about</Link>
              <Link href="/munkaim" className="hover:text-[#226ECA] transition">works</Link>
              <Link href="/kapcsolat" className="hover:text-[#226ECA] transition">contact</Link>
            </div>
          </nav>
        </header>

        {/* Tartalom */}
        <main className="max-w-4xl mx-auto px-6 py-8 flex-grow w-full">
          {children}
        </main>

        {/* Lábléc */}
        <footer className="border-t border-slate-800 text-center py-6 text-sm text-slate-500">
          © {new Date().getFullYear()} – Minden jog fenntartva.
        </footer>

      </body>
    </html>
  );
}