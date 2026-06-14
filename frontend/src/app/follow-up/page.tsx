"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { api } from "@/lib/api";
import type { FollowUpItem } from "@/lib/types";
import Link from "next/link";
import { AlertTriangle, Clock, CheckCircle2 } from "lucide-react";

export default function FollowUpPage() {
  const [items, setItems] = useState<FollowUpItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getFollowUp()
      .then(setItems)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8 text-[#A7B0A5] text-sm">Carregando...</div>;

  return (
    <div className="p-8 max-w-4xl">
      <div className="mb-8">
        <p className="text-xs tracking-[0.15em] uppercase text-[#A7B0A5] font-heading font-semibold mb-2">
          Ações
        </p>
        <h1 className="text-[clamp(26px,3.5vw,36px)] font-heading font-semibold text-[#1D2A24]">
          Follow-up
        </h1>
        <p className="text-[#7D827E] text-base mt-1">
          Próximos passos e lembretes para manter o pipeline ativo.
        </p>
      </div>

      {items.length === 0 ? (
        <Card className="bg-white border-[#E8E3D8] shadow-none">
          <CardContent className="py-16 text-center">
            <CheckCircle2 className="w-12 h-12 text-[#1D2A24] mx-auto mb-4" strokeWidth={1} />
            <p className="text-[#2F3632] font-heading font-semibold text-lg">
              Tudo em dia
            </p>
            <p className="text-sm text-[#A7B0A5] mt-1">
              Nenhuma ação pendente no momento.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Link key={item.company_id} href={`/companies/${item.company_id}`} className="block">
              <Card
                className={`bg-white border-[#E8E3D8] shadow-none hover:border-[#C9784E] transition-colors ${
                  item.days_since_contact > 14 ? "border-l-[3px] border-l-[#B91C1C]" : ""
                }`}
              >
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {item.days_since_contact > 14 ? (
                      <AlertTriangle className="w-5 h-5 text-[#B91C1C]" strokeWidth={1.5} />
                    ) : (
                      <Clock className="w-5 h-5 text-[#C9784E]" strokeWidth={1.5} />
                    )}
                    <div>
                      <p className="text-sm font-medium text-[#1D2A24]">
                        {item.company_name}
                      </p>
                      <p className="text-xs text-[#A7B0A5]">{item.reason}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-heading font-semibold text-[#A7B0A5] uppercase tracking-[0.05em]">
                      {item.status.replace(/_/g, " ")}
                    </span>
                    <span
                      className={`text-sm font-heading font-bold ${
                        item.days_since_contact > 14 ? "text-[#B91C1C]" : "text-[#C9784E]"
                      }`}
                    >
                      {item.days_since_contact}d
                    </span>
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
