"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";
import type { FollowUpItem } from "@/lib/types";
import Link from "next/link";
import { AlertTriangle, Clock } from "lucide-react";

export default function FollowUpPage() {
  const [items, setItems] = useState<FollowUpItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getFollowUp()
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-zinc-400 p-8">Carregando...</div>;

  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Follow-up</h1>
        <p className="text-sm text-zinc-400 mt-1">Ações pendentes e lembretes</p>
      </div>

      {items.length === 0 ? (
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="py-12 text-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
            <p className="text-zinc-300">Tudo em dia!</p>
            <p className="text-sm text-zinc-500 mt-1">Nenhuma ação pendente no momento.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Link
              key={item.company_id}
              href={`/companies/${item.company_id}`}
              className="block"
            >
              <Card
                className={`bg-zinc-900 border-zinc-800 hover:border-zinc-700 transition-colors ${
                  item.days_since_contact > 14 ? "border-l-2 border-l-red-500" : ""
                }`}
              >
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {item.days_since_contact > 14 ? (
                      <AlertTriangle className="w-5 h-5 text-red-400" />
                    ) : (
                      <Clock className="w-5 h-5 text-amber-400" />
                    )}
                    <div>
                      <p className="text-sm font-medium">{item.company_name}</p>
                      <p className="text-xs text-zinc-500">{item.reason}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="text-xs border-zinc-700 text-zinc-400">
                      {item.status.replace(/_/g, " ")}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        item.days_since_contact > 14
                          ? "text-red-400 border-red-400/30"
                          : "text-amber-400 border-amber-400/30"
                      }`}
                    >
                      {item.days_since_contact}d
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function CheckCircle2({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <path d="m9 11 3 3L22 4"/>
    </svg>
  );
}
