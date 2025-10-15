import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">Notes App</h1>
        <p className="text-gray-600 mb-8">Manage your notes efficiently</p>
        <Link
          href="/notes"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg"
        >
          Go to Notes
        </Link>
      </div>
    </div>
  );
}