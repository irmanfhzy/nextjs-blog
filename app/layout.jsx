import Navbar from "../components/Navbar";
import { playfairDisplay } from "./fonts";
import "./globals.css";

export const metadata = {
  title: {
    default: "Next.js Fundamentals",
    template: "%s | Next.js Fundamentals",
  },
  description: "A blog about learning Next.js fundamentals.",
};

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} antialiased`}>
      <body className="flex flex-col min-h-screen bg-orange-100">
        <header>
          <Navbar />
        </header>
        <main className="px-4 py-4 grow">{children}</main>
        <footer className="text-center text-sm border-t border-t-black">
          Created by Irman
        </footer>
      </body>
    </html>
  );
}
