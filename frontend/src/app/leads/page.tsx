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

const CLASS_COLORS: Record<string, string> = {
  "A+": "text-emerald-400 border-emerald-400/30",
  A: "text-blue-400 border-blue-400/30",
  B: "text-amber-400 border-amber-400/30",
  C: "text-orange-400 border-orange-400/30",
  D: "text-red-400 border-red-400/30",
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

  if (loading) return <div className="text-zinc-400 p-8">Carregando...</div>;
  if (error) return <div className="text-red-400 p-8">Erro: {error}</div>;

  return (
    <div className="max-w-6xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Leads</h1>
        <p className="text-sm text-zinc-400 mt-1">
          Empresas descobertas e analisadas
        </p>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <Input
          placeholder="Buscar empresa ou cidade..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs bg-zinc-900 border-zinc-800"
        />
        <Select value={segmentFilter} onValueChange={(v) => setSegmentFilter(v ?? "all")}>
          <SelectTrigger className="w-40 bg-zinc-900 border-zinc-800">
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
          <SelectTrigger className="w-44 bg-zinc-900 border-zinc-800">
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
        <div className="text-center py-12 text-zinc-500">
          <p>Nenhuma empresa encontrada.</p>
          <p className="text-sm mt-1">
            Use o Scout para descobrir novas empresas.
          </p>
        </div>
      ) : (
        <div className="border border-zinc-800 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-900/50">
                <th className="text-left p-3 font-medium text-zinc-400">Empresa</th>
                <th className="text-left p-3 font-medium text-zinc-400">Cidade</th>
                <th className="text-left p-3 font-medium text-zinc-400">Segmento</th>
                <th className="text-left p-3 font-medium text-zinc-400">Score</th>
                <th className="text-left p-3 font-medium text-zinc-400">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr
                  key={c.id}
                  className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors"
                >
                  <td className="p-3">
                    <Link
                      href={`/companies/${c.id}`}
                      className="text-zinc-100 hover:text-emerald-400 transition-colors"
                    >
                      {c.name}
                    </Link>
                  </td>
                  <td className="p-3 text-zinc-400">{c.city}</td>
                  <td className="p-3 text-zinc-400">{c.segment}</td>
                  <td className="p-3">
                    {c.classification ? (
                      <Badge
                        variant="outline"
                        className={CLASS_COLORS[c.classification] || ""}
                      >
                        {c.fit_score?.toFixed(0) ?? "-"} · {c.classification}
                      </Badge>
                    ) : (
                      <span className="text-zinc-600">—</span>
                    )}
                  </td>
                  <td className="p-3">
                    <Badge variant="outline" className="text-zinc-400 border-zinc-700">
                      {c.status.replace(/_/g, " ")}
                    </Badge>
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
