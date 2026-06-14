"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";
import type { Company } from "@/lib/types";
import Link from "next/link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Building2 } from "lucide-react";

const CLASS_COLORS: Record<string, string> = {
  "A+": "bg-[#1D2A24] text-[#F5F0E8] border-[#1D2A24]",
  A: "bg-[#2A3A31] text-[#F5F0E8] border-[#2A3A31]",
  B: "border-[#C9784E] text-[#C9784E]",
  C: "border-[#A7B0A5] text-[#A7B0A5]",
  D: "border-[#B91C1C] text-[#B91C1C]",
};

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

export default function LeadsPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [segmentFilter, setSegmentFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    const params: Record<string, string> = {};
    if (segmentFilter !== "all") params.segment = segmentFilter;
    if (statusFilter !== "all") params.status = statusFilter;

    api.getCompanies(params)
      .then(setCompanies)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [segmentFilter, statusFilter]);

  const filtered = companies.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      (c.city || "").toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="p-8 text-[#A7B0A5] text-sm">Carregando...</div>;
  if (error) return <div className="p-8 text-[#B91C1C]">Erro: {error}</div>;

  return (
    <div className="p-8 max-w-7xl">
      <div className="mb-8">
        <p className="text-xs tracking-[0.15em] uppercase text-[#A7B0A5] font-heading font-semibold mb-2">
          Empresas
        </p>
        <h1 className="text-[clamp(26px,3.5vw,36px)] font-heading font-semibold text-[#1D2A24]">
          Leads
        </h1>
        <p className="text-[#7D827E] text-base mt-1">
          Empresas descobertas e analisadas pelo pipeline de inteligência.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative max-w-xs flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A7B0A5]" strokeWidth={1.5} />
          <Input
            placeholder="Buscar empresa ou cidade..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-white border-[#E8E3D8] text-[#2F3632] placeholder:text-[#C5BFB2]"
          />
        </div>
        <Select value={segmentFilter} onValueChange={(v) => setSegmentFilter(v ?? "all")}>
          <SelectTrigger className="w-40 bg-white border-[#E8E3D8] text-[#2F3632]">
            <SelectValue placeholder="Segmento" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="Indústria">Indústria</SelectItem>
            <SelectItem value="Distribuidor">Distribuidor</SelectItem>
            <SelectItem value="Transportadora">Transportadora</SelectItem>
            <SelectItem value="Atacadista">Atacadista</SelectItem>
            <SelectItem value="Tecnologia B2B">Tecnologia B2B</SelectItem>
            <SelectItem value="Serviços B2B">Serviços B2B</SelectItem>
            <SelectItem value="Comércio">Comércio</SelectItem>
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v ?? "all")}>
          <SelectTrigger className="w-44 bg-white border-[#E8E3D8] text-[#2F3632]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="DISCOVERED">Descoberto</SelectItem>
            <SelectItem value="SCORED">Pontuado</SelectItem>
            <SelectItem value="QUALIFIED">Qualificado</SelectItem>
            <SelectItem value="READY_TO_CONTACT">Pronto p/ Contato</SelectItem>
            <SelectItem value="CONTACTED">Contatado</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white border border-[#E8E3D8] rounded-lg">
          <Building2 className="w-10 h-10 text-[#C5BFB2] mx-auto mb-3" strokeWidth={1} />
          <p className="text-[#2F3632] font-medium">Nenhuma empresa encontrada.</p>
          <p className="text-sm text-[#A7B0A5] mt-1">
            Use o Scout para descobrir novas empresas na sua região.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-[#E8E3D8] rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E8E3D8] bg-[#F5F0E8]/50">
                <th className="text-left p-4 font-heading text-[11px] font-semibold text-[#A7B0A5] uppercase tracking-[0.08em]">
                  Empresa
                </th>
                <th className="text-left p-4 font-heading text-[11px] font-semibold text-[#A7B0A5] uppercase tracking-[0.08em]">
                  Cidade
                </th>
                <th className="text-left p-4 font-heading text-[11px] font-semibold text-[#A7B0A5] uppercase tracking-[0.08em]">
                  Segmento
                </th>
                <th className="text-left p-4 font-heading text-[11px] font-semibold text-[#A7B0A5] uppercase tracking-[0.08em]">
                  Score
                </th>
                <th className="text-left p-4 font-heading text-[11px] font-semibold text-[#A7B0A5] uppercase tracking-[0.08em]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr
                  key={c.id}
                  className="border-b border-[#F5F0E8] hover:bg-[#F5F0E8]/50 transition-colors"
                >
                  <td className="p-4">
                    <Link
                      href={`/companies/${c.id}`}
                      className="text-[#1D2A24] hover:text-[#C9784E] transition-colors font-medium"
                    >
                      {c.name}
                    </Link>
                  </td>
                  <td className="p-4 text-[#7D827E]">{c.city}</td>
                  <td className="p-4 text-[#7D827E]">{c.segment}</td>
                  <td className="p-4">
                    {c.classification ? (
                      <Badge
                        variant="outline"
                        className={`text-[11px] font-heading font-semibold ${CLASS_COLORS[c.classification] || ""}`}
                      >
                        {c.fit_score?.toFixed(0) ?? "-"} · {c.classification}
                      </Badge>
                    ) : (
                      <span className="text-[#C5BFB2] text-xs">—</span>
                    )}
                  </td>
                  <td className="p-4">
                    <span className="text-[11px] font-heading font-semibold text-[#A7B0A5] uppercase tracking-[0.05em]">
                      {STATUS_LABELS[c.status] || c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
