import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { LayoutDashboard, Users, Kanban, Bell, Eye } from "lucide-react";

export const metadata: Metadata = {
  title: "CSA Intelligence Hub",
  description: "Clareza para decisões melhores.",
};

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/pipeline", label: "Pipeline", icon: Kanban },
  { href: "/follow-up", label: "Follow-up", icon: Bell },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="flex h-screen bg-[#F5F0E8]">
          {/* Sidebar */}
          <aside className="w-60 bg-[#1D2A24] flex flex-col shrink-0">
            {/* Logo */}
            <div className="px-5 py-5 border-b border-[#2A3A31]">
              <Link href="/" className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded bg-[#C9784E] flex items-center justify-center">
                  <Eye className="w-4 h-4 text-white" strokeWidth={2.5} />
                </div>
                <div className="leading-tight">
                  <div className="font-heading text-sm font-bold text-[#F5F0E8] tracking-tight">CSA</div>
                  <div className="text-[10px] text-[#A7B0A5] tracking-wider uppercase">Intelligence Hub</div>
                </div>
              </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 space-y-0.5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-[#A7B0A5] hover:text-[#F5F0E8] hover:bg-[#2A3A31] transition-colors font-medium"
                >
                  <item.icon className="w-4 h-4" strokeWidth={1.5} />
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-[#2A3A31]">
              <p className="text-[11px] text-[#7D827E] leading-relaxed">
                Clareza para decisões melhores.
              </p>
              <p className="text-[10px] text-[#5A5F5C] mt-1">
                CSA Inteligência Operacional
              </p>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
