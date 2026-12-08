"use client";

import Link from "next/link";
import { ArrowRight, Check, Users, Store, Wrench, Building2 } from "lucide-react";
import type { EcosystemRole, RoleId } from "@/data/roles";
import { UI_STRINGS } from "@/data/i18n/ui";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

const ROLE_ICONS: Record<RoleId, typeof Users> = {
  residents: Users,
  businesses: Store,
  "service-partners": Wrench,
  societies: Building2,
};

interface RoleCardProps {
  role: EcosystemRole;
  isHighlighted?: boolean;
}

export function RoleCard({ role, isHighlighted = false }: RoleCardProps) {
  const { locale } = useLanguage();
  const h = UI_STRINGS[locale].home;
  const Icon = ROLE_ICONS[role.id];

  return (
    <article
      className={cn(
        "flex flex-col justify-between rounded-2xl border bg-white p-6 transition-all",
        isHighlighted
          ? "border-[var(--brand-orange)] ring-2 ring-orange-100 shadow-lg shadow-orange-950/5"
          : "border-slate-200 hover:border-orange-200 hover:shadow-md hover:shadow-slate-900/5"
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-[var(--brand-orange)] border border-orange-100">
            <Icon className="h-5 w-5" />
          </div>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
            {h.roleWorkspaceTag}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold text-[#0F172A]">{role.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{role.summary}</p>

        <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wide text-slate-500">
            <span>{role.mockupBadge}</span>
            <span className="text-[#F59E0B]">{h.previewTag}</span>
          </div>
          <div className="mt-2 space-y-1.5">
            {role.mockupItems.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 border border-slate-100 text-[11px]"
              >
                <span className="font-medium text-[#0F172A] truncate">{item.title}</span>
                <span className="text-[10px] font-semibold text-[var(--brand-green)] shrink-0">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <ul className="mt-5 space-y-2">
          {role.highlights.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2 text-sm text-slate-700">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-green)]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100">
        <Link
          href={role.href}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-orange)] transition-colors"
        >
          {h.exploreSolution}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
