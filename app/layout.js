import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Task Manager",
  description: "Next.js + FastAPI Starter",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b bg-white">
          <nav className="container flex items-center justify-between h-14">
            <Link href="/" className="font-semibold">
              TaskManager
            </Link>
            <div className="space-x-3">
              <Link href="/login" className="btn">
                Login
              </Link>
              <Link href="/register" className="btn">
                Register
              </Link>
            </div>
          </nav>
        </header>
        <main className="container py-8">{children}</main>
      </body>
    </html>
  );
}
