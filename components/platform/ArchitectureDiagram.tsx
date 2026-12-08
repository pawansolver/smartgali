"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Layers, CheckCircle2, Shield } from "lucide-react";
import { UI_STRINGS } from "@/data/i18n/ui";
import { getArchitectureLayers } from "@/data/i18n/platform";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

export function ArchitectureDiagram() {
  const { locale } = useLanguage();
  const p = UI_STRINGS[locale].platformPage;
  const layers = getArchitectureLayers(locale);

  const [selectedId, setSelectedId] = useState(layers[0].id);
  const activeLayer = layers.find((l) => l.id === selectedId) || layers[0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
      <div className="lg:col-span-6 space-y-2">
        {layers.map((layer, index) => {
          const isSelected = layer.id === selectedId;
          return (
            <div key={layer.id} className="flex flex-col items-center">
              <motion.button
                type="button"
                onClick={() => setSelectedId(layer.id)}
                whileHover={{ y: -1 }}
                transition={{ duration: 0.15 }}
                aria-pressed={isSelected}
                className={cn(
                  "w-full rounded-2xl border p-4 text-left transition-all",
                  isSelected
                    ? "border-[#2563EB] bg-[#0F172A] text-white shadow-lg shadow-blue-950/10"
                    : "border-slate-200 bg-white text-[#0F172A] hover:border-blue-300"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "font-mono text-[11px] font-bold uppercase tracking-wider",
                      isSelected ? "text-[#F59E0B]" : "text-[#2563EB]"
                    )}
                  >
                    {layer.order}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[10px] font-semibold",
                      isSelected
                        ? "bg-blue-500/20 text-blue-200 border border-blue-400/30"
                        : "bg-slate-100 text-slate-600"
                    )}
                  >
                    {layer.badge}
                  </span>
                </div>
                <div className="mt-1.5 text-base font-bold">{layer.title}</div>
                <div
                  className={cn(
                    "mt-0.5 text-xs",
                    isSelected ? "text-slate-300" : "text-slate-500"
                  )}
                >
                  {layer.subtitle}
                </div>
              </motion.button>

              {index < layers.length - 1 && (
                <div
                  className="flex h-6 items-center justify-center text-slate-400"
                  aria-hidden="true"
                >
                  <ArrowDown className="h-4 w-4 text-[#2563EB]" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="lg:col-span-6 lg:sticky lg:top-24">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              <Layers className="h-4 w-4" />
              {activeLayer.order} · {p.inspectorTitle}
            </div>
            <span className="rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-900">
              {activeLayer.badge}
            </span>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-[#0F172A]">{activeLayer.title}</h3>
            <p className="mt-1 text-sm font-medium text-[#2563EB]">
              {activeLayer.subtitle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {activeLayer.summary}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {p.componentsHeading}
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {activeLayer.components.map((component) => (
                <div
                  key={component}
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs font-semibold text-[#0F172A]"
                >
                  {component}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {p.responsibilitiesHeading}
            </h4>
            <ul className="mt-3 space-y-2.5">
              {activeLayer.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-start gap-2.5 text-xs text-slate-600">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
            <span>{p.securityNote}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
