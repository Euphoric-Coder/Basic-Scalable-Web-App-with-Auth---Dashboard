import Link from "next/link";

export default function Home() {
  return (
    <div className="grid gap-6">
      <div className="card">
        <h1 className="text-2xl font-semibold">Welcome 👋</h1>
        <p className="mt-2 text-gray-600">
          Minimal Task Manager with authentication, protected dashboard, and
          CRUD on tasks.
        </p>
        <div className="mt-4 flex gap-3">
          <Link href="/register" className="btn">
            Create account
          </Link>
          <Link href="/login" className="btn">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
