"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [query, setQuery] = useState<string>('');
  const router = useRouter();
  const handleSearch=(e:React.FormEvent)=>{
    e.preventDefault()
    if(!query.trim()) return;
    // redirect to search page
    router.push(`/search?q=${query}`)
  }
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <Link href="/" className="text-2xl font-bold text-purple-500">
        AniStream
      </Link>

      {/* search bar */}

      <form
        onSubmit={handleSearch}
        className="flex items-center w-full max-w-xl mx-6"
      >
        <input
          type="text"
          placeholder="Search anime..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full p-3 rounded-l-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          type="submit"
          className="px-4 py-3 bg-purple-600 hover:bg-purple-700 rounded-r-lg text-white"
        >
          🔍
        </button>
      </form>

      {/* Right side (empty for now) */}
      <div className="w-20" />
    </nav>
  );
}
