"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";
import type { PipelineData } from "@/lib/types";
import Link from "next/link";

const STATUS_LABELS: Record<string, string> = {
  DISCOVERED: "Descoberto",
  ANALYZED: "Analisado",
  SCORED: "Pontuado",
  QUALIFIED: "Qualificado",
  READY_TO_CONTACT: "Pronto p/ Contato",
  CONTACTED: "Contatado",
  RESPONDED: "Respondeu",
  MEETING: "Reunião",
  OPPORTUNITY: "Oportunidade",
  WON: "Ganhou",
  LOST: "Perdeu",
};

const COLUMN_COLORS: Record<string, string> = {
  WON: "border-emerald-500/30",
  LOST: "border-red-500/30",
  MEETING: "border-blue-500/30",
  OPPORTUNITY: "border-blue-500/30",
  RESPONDED: "border-amber-500/30",
  CONTACTED: "border-amber-500/30",
  READY_TO_CONTACT: "border-violet-500/30",
};

export default function PipelinePage() {
  const [data, setData] = useState<PipelineData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getPipeline()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-zinc-400 p-8">Carregando...</div>;
  if (!data) return null;

  return (
    <div className="max-w-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Pipeline</h1>
        <p className="text-sm text-zinc-400 mt-1">Kanban comercial</p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {Object.entries(data.columns).map(([status, companies]) => {
          const borderColor = COLUMN_COLORS[status] || "border-zinc-800";
          return (
            <div
              key={status}
              className={`flex-shrink-0 w-64 border ${borderColor} rounded-lg bg-zinc-900/50`}
            >
              <div className="p-3 border-b border-zinc-800 flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">
                  {STATUS_LABELS[status] || status}
                </span>
                <Badge variant="outline" className="text-xs border-zinc-700">
                  {companies.length}
                </Badge>
              </div>
              <div className="p-2 space-y-2 min-h-[200px]">
                {companies.length === 0 ? (
                  <p className="text-xs text-zinc-600 text-center py-4">Vazio</p>
                ) : (
                  companies.map((c) => (
                    <Link
                      key={c.id}
                      href={`/companies/${c.id}`}
                      className="block p-3 rounded-md bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700/50 transition-colors"
                    >
                      <p className="text-sm font-medium truncate">{c.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-zinc-500">{c.city}</span>
                        {c.classification && (
                          <Badge variant="outline" className="text-xs border-zinc-600 text-zinc-400">
                            {c.classification}
                          </Badge>
                        )}
                      </div>
                    </Link>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
