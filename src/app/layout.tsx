import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Swimming Pool",
  description: "Simple Next.js Swimming Pool Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-800">
        <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">🏊 Swimming Pool</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
        <footer className="bg-blue-600 text-white text-center p-4 mt-6">
          © 2025 Swimming Pool. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
