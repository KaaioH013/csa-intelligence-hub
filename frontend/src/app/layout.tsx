import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { LayoutDashboard, Users, Kanban, Bell } from "lucide-react";

export const metadata: Metadata = {
  title: "CSA Intelligence Hub",
  description: "Inteligência Comercial — Clareza Operacional",
};

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/pipeline", label: "Pipeline", icon: Kanban },
  { href: "/follow-up", label: "Follow-up", icon: Bell },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="antialiased">
        <div className="flex h-screen bg-zinc-950 text-zinc-100">
          <aside className="w-56 border-r border-zinc-800 flex flex-col shrink-0">
            <div className="p-4 border-b border-zinc-800">
              <Link href="/" className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-emerald-500 flex items-center justify-center text-xs font-bold text-black">
                  C
                </div>
                <span className="font-semibold text-sm">CSA Hub</span>
              </Link>
            </div>
            <nav className="flex-1 p-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 transition-colors"
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="p-3 border-t border-zinc-800 text-xs text-zinc-600">
              CSA Inteligência Operacional
            </div>
          </aside>
          <main className="flex-1 overflow-auto p-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
