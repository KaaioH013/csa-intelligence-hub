"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";
import type { DashboardData } from "@/lib/types";
import { Building2, Target, Phone, Handshake, TrendingUp, AlertTriangle } from "lucide-react";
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
      <div className="flex items-center justify-center h-full">
        <p className="text-[#A7B0A5] text-sm">Carregando...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3 p-12">
        <AlertTriangle className="w-8 h-8 text-[#C9784E]" />
        <p className="text-[#2F3632] font-medium">Erro ao carregar dashboard</p>
        <p className="text-xs text-[#A7B0A5]">{error}</p>
      </div>
    );
  }

  if (!data) return null;

  const classificationBadge = (cls: string) => {
    const colors: Record<string, string> = {
      "A+": "bg-[#1D2A24] text-[#F5F0E8] border-[#1D2A24]",
      "A": "bg-[#2A3A31] text-[#F5F0E8] border-[#2A3A31]",
      "B": "bg-[#EDE8DE] text-[#2F3632] border-[#E8E3D8]",
      "C": "bg-[#F5F0E8] text-[#C9784E] border-[#C9784E]",
      "D": "bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA]",
    };
    return colors[cls] || "bg-[#EDE8DE] text-[#2F3632] border-[#E8E3D8]";
  };

  return (
    <div className="p-8 max-w-7xl">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs tracking-[0.15em] uppercase text-[#A7B0A5] font-heading font-semibold mb-2">
          Intelligence Hub
        </p>
        <h1 className="text-[clamp(28px,4vw,40px)] font-heading font-bold text-[#1D2A24] tracking-[-0.03em]">
          Qual empresa merece
          <br />
          sua atenção hoje?
        </h1>
        <p className="text-[#7D827E] text-base mt-2 max-w-xl">
          Visão geral da inteligência comercial — do diagnóstico à decisão.
        </p>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Empresas mapeadas", value: data.total_companies, icon: Building2 },
          { label: "Qualificadas", value: data.qualified, icon: Target },
          { label: "Prontas para contato", value: data.ready_to_contact, icon: Phone },
          { label: "Em negociação", value: data.in_negotiation, icon: Handshake },
        ].map((m) => (
          <Card key={m.label} className="bg-white border-[#E8E3D8] shadow-none">
            <CardHeader className="flex flex-row items-center justify-between pb-2 pt-5 px-5">
              <CardTitle className="text-[11px] font-heading font-semibold text-[#A7B0A5] uppercase tracking-[0.1em]">
                {m.label}
              </CardTitle>
              <m.icon className="w-4 h-4 text-[#1D2A24]" strokeWidth={1.5} />
            </CardHeader>
            <CardContent className="pb-5 px-5">
              <div className="text-[32px] font-heading font-bold text-[#1D2A24] tracking-[-0.02em]">
                {m.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Two-column section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top opportunities */}
        <Card className="bg-white border-[#E8E3D8] shadow-none">
          <CardHeader className="pb-3 pt-5 px-5">
            <CardTitle className="text-sm font-heading font-semibold text-[#1D2A24] flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#C9784E]" strokeWidth={1.5} />
              Maior potencial de conversão
            </CardTitle>
          </CardHeader>
          <CardContent className="px-5 pb-5">
            {data.top_opportunities.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-sm text-[#A7B0A5]">Nenhuma oportunidade classificada.</p>
                <p className="text-xs text-[#C5BFB2] mt-1">
                  Execute o pipeline de análise para pontuar empresas.
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                {data.top_opportunities.map((opp, i) => (
                  <Link
                    key={opp.id}
                    href={`/companies/${opp.id}`}
                    className="flex items-center justify-between px-3 py-3 rounded-md hover:bg-[#F5F0E8] transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-heading font-semibold text-[#A7B0A5] w-4">
                        {i + 1}
                      </span>
                      <span className="text-sm text-[#2F3632] group-hover:text-[#1D2A24] font-medium transition-colors">
                        {opp.name}
                      </span>
                    </div>
                    <Badge
                      variant="outline"
                      className={`text-[11px] font-heading font-semibold border ${classificationBadge(opp.classification)}`}
                    >
                      {opp.classification} · {opp.ranking_score.toFixed(0)}
                    </Badge>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pending actions */}
        <Card className="bg-white border-[#E8E3D8] shadow-none">
          <CardHeader className="pb-3 pt-5 px-5">
            <CardTitle className="text-sm font-heading font-semibold text-[#1D2A24] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-[#C9784E]" strokeWidth={1.5} />
              Ações pendentes
            </CardTitle>
          </CardHeader>
          <CardContent className="px-5 pb-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between px-4 py-3 rounded-md bg-[#FDF8F5] border border-[#F0E4DA]">
                <p className="text-sm text-[#2F3632] font-medium">
                  Sem follow-up há 7+ dias
                </p>
                <span className="text-lg font-heading font-bold text-[#C9784E]">
                  {data.pending_actions.count_no_followup}
                </span>
              </div>
              <div className="flex items-center justify-between px-4 py-3 rounded-md bg-[#F5F7F5] border border-[#E8EDE4]">
                <p className="text-sm text-[#2F3632] font-medium">
                  Reuniões esta semana
                </p>
                <span className="text-lg font-heading font-bold text-[#1D2A24]">
                  {data.pending_actions.meetings_this_week}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Method footer */}
      <div className="mt-10 pt-6 border-t border-[#E8E3D8]">
        <div className="flex items-center gap-8 text-xs text-[#A7B0A5]">
          {["Diagnosticar", "Conectar", "Automatizar", "Inteligentizar", "Decidir"].map((step, i) => (
            <span key={step} className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#1D2A24] text-[#F5F0E8] flex items-center justify-center text-[10px] font-heading font-bold">
                {i + 1}
              </span>
              {step}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
