"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { api } from "@/lib/api";
import type { CompanyDetail } from "@/lib/types";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

export default function CompanyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [company, setCompany] = useState<CompanyDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [messages, setMessages] = useState<{ whatsapp: string; linkedin: string; email: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadCompany = () => {
    api.getCompany(Number(id))
      .then(setCompany)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadCompany();
  }, [id]);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    try {
      await api.analyzeCompany(Number(id));
      loadCompany();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleGenerateMessages = async () => {
    setGenerating(true);
    try {
      const msgs = await api.getMessages(Number(id));
      setMessages(msgs);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setGenerating(false);
    }
  };

  if (loading) return <div className="text-zinc-400">Carregando...</div>;
  if (error) return <div className="text-red-400">Erro: {error}</div>;
  if (!company) return <div className="text-zinc-400">Empresa não encontrada.</div>;

  return (
    <div className="max-w-4xl">
      <Link href="/leads" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 mb-6">
        <ArrowLeft className="w-4 h-4" />
        Voltar para Leads
      </Link>

      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">{company.name}</h1>
          <p className="text-sm text-zinc-400 mt-1">
            {company.city}{company.state ? `, ${company.state}` : ""} · {company.segment}
          </p>
        </div>
        <Badge variant="outline" className="text-xs border-zinc-700 text-zinc-400">
          {company.status.replace(/_/g, " ")}
        </Badge>
      </div>

      {company.scores && (
        <div className="grid grid-cols-5 gap-3 mb-6">
          {[
            { label: "Complexidade", value: company.scores.complexity_score },
            { label: "Dor", value: company.scores.pain_score },
            { label: "Digital", value: company.scores.digital_score },
            { label: "Financeiro", value: company.scores.financial_score },
            { label: "Urgência", value: company.scores.urgency_score },
          ].map((s) => (
            <Card key={s.label} className="bg-zinc-900 border-zinc-800">
              <CardContent className="p-3 text-center">
                <div className="text-xs text-zinc-500 mb-1">{s.label}</div>
                <div className="text-lg font-bold">{s.value.toFixed(0)}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {company.scores && (
        <div className="flex items-center gap-4 mb-6 p-4 bg-zinc-900 border border-zinc-800 rounded-lg">
          <div className="text-center">
            <div className="text-xs text-zinc-500">Fit Score</div>
            <div className="text-2xl font-bold text-emerald-400">{company.scores.fit_score.toFixed(0)}</div>
          </div>
          <Separator orientation="vertical" className="h-10" />
          <div className="text-center">
            <div className="text-xs text-zinc-500">ICP</div>
            <div className="text-2xl font-bold text-blue-400">{company.scores.icp_score.toFixed(0)}</div>
          </div>
          <Separator orientation="vertical" className="h-10" />
          <div className="text-center">
            <div className="text-xs text-zinc-500">Ranking</div>
            <div className="text-2xl font-bold">{company.scores.ranking_score.toFixed(0)}</div>
          </div>
          <Separator orientation="vertical" className="h-10" />
          <div>
            <Badge className="text-lg px-3 py-1 bg-emerald-500/10 text-emerald-400 border-emerald-400/30">
              {company.scores.classification}
            </Badge>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {company.analysis && (
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-sm">Análise</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-zinc-300">{company.analysis.summary}</p>
              <div className="text-xs text-zinc-500">
                Porte: {company.analysis.estimated_size} · Complexidade: {company.analysis.complexity}
              </div>
            </CardContent>
          </Card>
        )}

        {(company.evidences?.length ?? 0) > 0 && (
          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-sm">Evidências</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {company.evidences!.map((ev, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-zinc-300 capitalize">{ev.evidence_type}</span>
                    <Badge variant="outline" className="text-xs border-zinc-700">
                      {(ev.confidence * 100).toFixed(0)}%
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="flex gap-3 mb-6">
        {!company.scores && (
          <Button onClick={handleAnalyze} disabled={analyzing} className="bg-emerald-600 hover:bg-emerald-700">
            {analyzing && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Analisar Empresa
          </Button>
        )}
        {company.scores && !messages && (
          <Button onClick={handleGenerateMessages} disabled={generating} variant="outline">
            {generating && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Gerar Mensagens SDR
          </Button>
        )}
      </div>

      {messages && (
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-sm">Mensagens Geradas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs text-emerald-400 font-medium mb-1">WhatsApp</p>
              <p className="text-sm text-zinc-300 bg-zinc-800/50 p-3 rounded-md">{messages.whatsapp}</p>
            </div>
            <div>
              <p className="text-xs text-blue-400 font-medium mb-1">LinkedIn</p>
              <p className="text-sm text-zinc-300 bg-zinc-800/50 p-3 rounded-md">{messages.linkedin}</p>
            </div>
            <div>
              <p className="text-xs text-amber-400 font-medium mb-1">E-mail</p>
              <p className="text-sm text-zinc-300 bg-zinc-800/50 p-3 rounded-md whitespace-pre-wrap">{messages.email}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {company.contacts && company.contacts.length > 0 && (
        <Card className="bg-zinc-900 border-zinc-800 mt-6">
          <CardHeader>
            <CardTitle className="text-sm">Contatos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {company.contacts.map((c, i) => (
                <div key={i} className="flex items-center justify-between text-sm p-2 rounded hover:bg-zinc-800/50">
                  <div>
                    <span className="text-zinc-200">{c.name}</span>
                    <span className="text-zinc-500 ml-2">· {c.role}</span>
                  </div>
                  {c.decision_maker && (
                    <Badge variant="outline" className="text-xs text-amber-400 border-amber-400/30">
                      Decisor
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
