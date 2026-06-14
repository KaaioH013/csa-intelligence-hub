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

const COL_CLASSES: Record<string, string> = {
  WON: "border-[#1D2A24]",
  LOST: "border-[#B91C1C]/30",
  MEETING: "border-[#1D2A24]",
  OPPORTUNITY: "border-[#1D2A24]",
  RESPONDED: "border-[#C9784E]",
  CONTACTED: "border-[#C9784E]/50",
  READY_TO_CONTACT: "border-[#2A3A31]",
};

export default function PipelinePage() {
  const [data, setData] = useState<PipelineData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getPipeline()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8 text-[#A7B0A5] text-sm">Carregando...</div>;
  if (!data) return null;

  return (
    <div className="p-8 max-w-full">
      <div className="mb-8">
        <p className="text-xs tracking-[0.15em] uppercase text-[#A7B0A5] font-heading font-semibold mb-2">
          Comercial
        </p>
        <h1 className="text-[clamp(26px,3.5vw,36px)] font-heading font-semibold text-[#1D2A24]">
          Pipeline
        </h1>
        <p className="text-[#7D827E] text-base mt-1">
          Acompanhe o avanço das empresas no funil comercial.
        </p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {Object.entries(data.columns).map(([status, companies]) => {
          const borderClass = COL_CLASSES[status] || "border-[#E8E3D8]";
          return (
            <div
              key={status}
              className={`flex-shrink-0 w-60 border-t-2 ${borderClass} rounded-lg bg-white border border-[#E8E3D8] border-t-0`}
            >
              <div className={`pl-3 pr-4 py-3 border-b border-[#E8E3D8] flex items-center justify-between`}>
                <span className="text-[11px] font-heading font-semibold text-[#1D2A24] uppercase tracking-[0.05em]">
                  {STATUS_LABELS[status] || status}
                </span>
                <span className="text-xs font-heading font-bold text-[#A7B0A5]">
                  {companies.length}
                </span>
              </div>
              <div className="p-2 space-y-1.5 min-h-[200px]">
                {companies.length === 0 ? (
                  <p className="text-xs text-[#C5BFB2] text-center py-6">Vazio</p>
                ) : (
                  companies.map((c) => (
                    <Link
                      key={c.id}
                      href={`/companies/${c.id}`}
                      className="block px-3 py-2.5 rounded-md bg-[#F5F0E8]/50 hover:bg-[#F5F0E8] border border-transparent hover:border-[#E8E3D8] transition-all"
                    >
                      <p className="text-sm font-medium text-[#1D2A24] truncate">
                        {c.name}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] text-[#A7B0A5]">{c.city}</span>
                        {c.classification && (
                          <span className={`text-[10px] font-heading font-bold ${c.classification === "A+" || c.classification === "A" ? "text-[#1D2A24]" : "text-[#C9784E]"}`}>
                            {c.classification}
                          </span>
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
