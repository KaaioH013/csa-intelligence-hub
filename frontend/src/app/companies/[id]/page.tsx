"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { api } from "@/lib/api";
import type { CompanyDetail } from "@/lib/types";
import { ArrowLeft, Loader2, Sparkles, MessageCircle } from "lucide-react";
import Link from "next/link";

const STATUS_LABELS: Record<string, string> = {
  DISCOVERED: "Descoberto", ANALYZED: "Analisado", SCORED: "Pontuado",
  QUALIFIED: "Qualificado", READY_TO_CONTACT: "Pronto p/ Contato",
  CONTACTED: "Contatado", RESPONDED: "Respondeu", MEETING: "Reunião",
  OPPORTUNITY: "Oportunidade", WON: "Ganhou", LOST: "Perdeu",
};

export default function CompanyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [company, setCompany] = useState<CompanyDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [messages, setMessages] = useState<{ whatsapp: string; linkedin: string; email: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadCompany = () => {
    setLoading(true);
    api.getCompany(Number(id))
      .then(setCompany)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadCompany(); }, [id]);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    try { await api.analyzeCompany(Number(id)); loadCompany(); }
    catch (e: any) { setError(e.message); }
    finally { setAnalyzing(false); }
  };

  const handleGenerateMessages = async () => {
    setGenerating(true);
    try { const msgs = await api.getMessages(Number(id)); setMessages(msgs); }
    catch (e: any) { setError(e.message); }
    finally { setGenerating(false); }
  };

  if (loading) return <div className="p-8 text-[#A7B0A5] text-sm">Carregando...</div>;
  if (error) return <div className="p-8 text-[#B91C1C]">Erro: {error}</div>;
  if (!company) return <div className="p-8 text-[#A7B0A5]">Empresa não encontrada.</div>;

  return (
    <div className="p-8 max-w-4xl">
      {/* Back */}
      <Link href="/leads" className="inline-flex items-center gap-2 text-sm text-[#A7B0A5] hover:text-[#2F3632] transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
        Leads
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <p className="text-xs tracking-[0.15em] uppercase text-[#A7B0A5] font-heading font-semibold mb-1">
            {company.segment}
          </p>
          <h1 className="text-[28px] font-heading font-bold text-[#1D2A24] tracking-[-0.02em]">
            {company.name}
          </h1>
          <p className="text-[#7D827E] text-base mt-1">
            {company.city}{company.state ? `, ${company.state}` : ""}
            {company.website && <span className="text-[#C5BFB2]"> · {company.website}</span>}
          </p>
        </div>
        <span className="text-[11px] font-heading font-semibold text-[#1D2A24] uppercase tracking-[0.05em] bg-[#F5F0E8] px-3 py-1.5 rounded-md">
          {STATUS_LABELS[company.status] || company.status}
        </span>
      </div>

      {/* Scores section */}
      {company.scores && (
        <>
          <div className="grid grid-cols-5 gap-3 mb-6">
            {[
              { label: "Complexidade", value: company.scores.complexity_score },
              { label: "Dor", value: company.scores.pain_score },
              { label: "Digital", value: company.scores.digital_score },
              { label: "Financeiro", value: company.scores.financial_score },
              { label: "Urgência", value: company.scores.urgency_score },
            ].map((s) => (
              <Card key={s.label} className="bg-white border-[#E8E3D8] shadow-none">
                <CardContent className="p-4 text-center">
                  <div className="text-[10px] font-heading font-semibold text-[#A7B0A5] uppercase tracking-[0.08em] mb-1.5">
                    {s.label}
                  </div>
                  <div className="text-xl font-heading font-bold text-[#1D2A24]">
                    {s.value.toFixed(0)}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main score card */}
          <div className="flex items-center gap-6 mb-8 p-5 bg-white border border-[#E8E3D8] rounded-lg">
            <div className="text-center">
              <div className="text-[10px] font-heading font-semibold text-[#A7B0A5] uppercase tracking-[0.08em] mb-1">Fit Score</div>
              <div className="text-2xl font-heading font-bold text-[#1D2A24]">{company.scores.fit_score.toFixed(0)}</div>
            </div>
            <Separator orientation="vertical" className="h-10 bg-[#E8E3D8]" />
            <div className="text-center">
              <div className="text-[10px] font-heading font-semibold text-[#A7B0A5] uppercase tracking-[0.08em] mb-1">ICP</div>
              <div className="text-2xl font-heading font-bold text-[#1D2A24]">{company.scores.icp_score.toFixed(0)}</div>
            </div>
            <Separator orientation="vertical" className="h-10 bg-[#E8E3D8]" />
            <div className="text-center">
              <div className="text-[10px] font-heading font-semibold text-[#A7B0A5] uppercase tracking-[0.08em] mb-1">Ranking</div>
              <div className="text-2xl font-heading font-bold text-[#1D2A24]">{company.scores.ranking_score.toFixed(0)}</div>
            </div>
            <Separator orientation="vertical" className="h-10 bg-[#E8E3D8]" />
            <Badge className={`text-sm font-heading font-bold px-4 py-2 border ${
              company.scores.classification === "A+" ? "bg-[#1D2A24] text-[#F5F0E8] border-[#1D2A24]" :
              company.scores.classification === "A" ? "bg-[#2A3A31] text-[#F5F0E8] border-[#2A3A31]" :
              "bg-[#F5F0E8] text-[#1D2A24] border-[#E8E3D8]"
            }`}>
              {company.scores.classification}
            </Badge>
          </div>
        </>
      )}

      {/* Analysis + Evidences */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {company.analysis && (
          <Card className="bg-white border-[#E8E3D8] shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-heading font-semibold text-[#1D2A24]">Diagnóstico</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[#2F3632] leading-relaxed">{company.analysis.summary}</p>
              <div className="flex gap-3 text-xs text-[#A7B0A5]">
                <span>Porte: <strong className="text-[#2F3632]">{company.analysis.estimated_size}</strong></span>
                <span>Complexidade: <strong className="text-[#2F3632]">{company.analysis.complexity}</strong></span>
              </div>
            </CardContent>
          </Card>
        )}

        {(company.evidences?.length ?? 0) > 0 && (
          <Card className="bg-white border-[#E8E3D8] shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-heading font-semibold text-[#1D2A24]">Evidências</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {company.evidences!.map((ev, i) => (
                  <div key={i} className="flex items-center justify-between text-sm py-1.5">
                    <span className="text-[#2F3632] capitalize font-medium">{ev.evidence_type}</span>
                    <Badge variant="outline" className={`text-[10px] font-heading font-semibold border ${
                      ev.confidence >= 0.8 ? "border-[#1D2A24] text-[#1D2A24]" :
                      ev.confidence >= 0.5 ? "border-[#C9784E] text-[#C9784E]" :
                      "border-[#E8E3D8] text-[#A7B0A5]"
                    }`}>
                      {(ev.confidence * 100).toFixed(0)}%
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Pains + Opportunities */}
      {company.analysis && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card className="bg-[#FDF8F5] border-[#F0E4DA] shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-heading font-semibold text-[#C9784E]">Dores identificadas</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {(company.analysis.likely_pains || []).map((pain: string, i: number) => (
                  <li key={i} className="text-sm text-[#2F3632] flex items-start gap-2">
                    <span className="text-[#C9784E] mt-0.5">·</span>
                    {pain}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="bg-[#F5F7F5] border-[#E8EDE4] shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-heading font-semibold text-[#1D2A24]">Oportunidades</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {(company.analysis.opportunities || []).map((opp: string, i: number) => (
                  <li key={i} className="text-sm text-[#2F3632] flex items-start gap-2">
                    <span className="text-[#1D2A24] mt-0.5">·</span>
                    {opp}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 mb-6">
        {!company.scores && (
          <Button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="bg-[#C9784E] hover:bg-[#B56942] text-white font-heading font-semibold"
          >
            {analyzing ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
            {analyzing ? "Analisando..." : "Executar diagnóstico"}
          </Button>
        )}
        {company.scores && !messages && (
          <Button
            onClick={handleGenerateMessages}
            disabled={generating}
            variant="outline"
            className="border-[#1D2A24] text-[#1D2A24] hover:bg-[#1D2A24] hover:text-[#F5F0E8] font-heading font-semibold"
          >
            {generating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <MessageCircle className="w-4 h-4 mr-2" />}
            {generating ? "Gerando..." : "Gerar mensagens SDR"}
          </Button>
        )}
      </div>

      {/* Messages */}
      {messages && (
        <Card className="bg-white border-[#E8E3D8] shadow-none mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-heading font-semibold text-[#1D2A24]">Mensagens geradas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: "WhatsApp", key: "whatsapp", color: "border-[#C9784E]/20 bg-[#FDF8F5]" },
              { label: "LinkedIn", key: "linkedin", color: "border-[#1D2A24]/10 bg-[#F5F7F5]" },
              { label: "E-mail", key: "email", color: "border-[#A7B0A5]/20 bg-[#F5F0E8]" },
            ].map(({ label, key, color }) => {
                const val = (messages as any)[key];
                const text = typeof val === "string" ? val : val?.body ? `Assunto: ${val.subject}\n\n${val.body}` : JSON.stringify(val);
                return (
              <div key={key}>
                <p className="text-[10px] font-heading font-semibold text-[#A7B0A5] uppercase tracking-[0.08em] mb-1.5">
                  {label}
                </p>
                <p className={`text-sm text-[#2F3632] p-3 rounded-md border ${color} leading-relaxed whitespace-pre-wrap`}>
                  {text}
                </p>
              </div>
            )})}
          </CardContent>
        </Card>
      )}

      {/* Contacts */}
      {company.contacts && company.contacts.length > 0 && (
        <Card className="bg-white border-[#E8E3D8] shadow-none">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-heading font-semibold text-[#1D2A24]">Contatos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {company.contacts.map((c, i) => (
                <div key={i} className="flex items-center justify-between text-sm py-2 px-3 rounded-md hover:bg-[#F5F0E8] transition-colors">
                  <div>
                    <span className="text-[#2F3632] font-medium">{c.name}</span>
                    <span className="text-[#A7B0A5] ml-2">{c.role}</span>
                  </div>
                  {c.decision_maker && (
                    <Badge variant="outline" className="text-[10px] font-heading font-semibold border-[#C9784E] text-[#C9784E]">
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
