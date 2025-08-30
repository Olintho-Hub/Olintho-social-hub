import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div>
      <header className="sticky top-0 z-10 backdrop-blur bg-[rgba(250,247,243,.8)] border-b border-[var(--line)]">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <Image src="/logo.svg" alt="logo" width={36} height={36} className="rounded-xl" />
          <b>Olintho Social Hub</b>
          <nav className="ml-auto flex flex-wrap gap-2">
            <Link href="/" className="btn btn-ghost">Dashboard</Link>
            <Link href="/create" className="btn btn-ghost">Create Post</Link>
            <Link href="/calendar" className="btn btn-ghost">Calendar</Link>
            <Link href="/hashtags" className="btn btn-ghost">Hashtags</Link>
            <Link href="/dm" className="btn btn-ghost">DM Automation</Link>
            <Link href="/client" className="btn btn-ghost">Client Uploads</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-4 pb-24">{children}</main>

      <footer className="fixed bottom-0 inset-x-0 bg-white/80 border-t border-[var(--line)]">
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between text-sm text-gray-600">
          <div>Prototype • Data stored in your browser. Connect a database when ready.</div>
          <button
            className="btn btn-ghost"
            onClick={() => { localStorage.clear(); location.reload(); }}
          >
            Reset
          </button>
        </div>
      </footer>
    </div>
  );
}