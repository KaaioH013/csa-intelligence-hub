"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";
import type { DashboardData } from "@/lib/types";
import { Building2, CheckCircle2, Phone, Handshake } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.getDashboard()
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-400">
        Carregando...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-2 text-red-400">
        <p>Erro ao carregar dashboard</p>
        <p className="text-xs text-zinc-500">{error}</p>
      </div>
    );
  }

  if (!data) return null;

  const metrics = [
    { label: "Empresas", value: data.total_companies, icon: Building2, color: "text-emerald-400" },
    { label: "Qualificadas", value: data.qualified, icon: CheckCircle2, color: "text-blue-400" },
    { label: "Prontas p/ Contato", value: data.ready_to_contact, icon: Phone, color: "text-amber-400" },
    { label: "Em Negociação", value: data.in_negotiation, icon: Handshake, color: "text-green-400" },
  ];

  return (
    <div className="max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-zinc-400 mt-1">
          Visão geral da inteligência comercial
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((m) => (
          <Card key={m.label} className="bg-zinc-900 border-zinc-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                {m.label}
              </CardTitle>
              <m.icon className={`w-4 h-4 ${m.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{m.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Top Oportunidades (A+)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data.top_opportunities.length === 0 ? (
              <p className="text-sm text-zinc-500">Nenhuma oportunidade classificada ainda.</p>
            ) : (
              <div className="space-y-2">
                {data.top_opportunities.map((opp) => (
                  <Link
                    key={opp.id}
                    href={`/companies/${opp.id}`}
                    className="flex items-center justify-between p-3 rounded-md hover:bg-zinc-800/50 transition-colors"
                  >
                    <span className="text-sm">{opp.name}</span>
                    <Badge variant="outline" className="text-emerald-400 border-emerald-400/30">
                      {opp.classification} · {opp.ranking_score.toFixed(0)}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Ações Pendentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-md bg-amber-400/5 border border-amber-400/10">
                <div>
                  <p className="text-sm">Sem follow-up há 7+ dias</p>
                </div>
                <Badge variant="outline" className="text-amber-400 border-amber-400/30">
                  {data.pending_actions.count_no_followup}
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-md bg-blue-400/5 border border-blue-400/10">
                <div>
                  <p className="text-sm">Reuniões esta semana</p>
                </div>
                <Badge variant="outline" className="text-blue-400 border-blue-400/30">
                  {data.pending_actions.meetings_this_week}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
