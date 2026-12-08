"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Info,
  Copy,
  RotateCcw,
  ArrowRight,
  AlertCircle,
  Loader2,
  PencilLine,
} from "lucide-react";
import { UI_STRINGS } from "@/data/i18n/ui";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

type RoleOption = "Resident" | "Business Owner" | "Service Provider" | "RWA" | "Other";

const CUSTOM_REQUIREMENT_VALUE = "__custom__";

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  role: RoleOption;
  city: string;
  requirement: string;
  customRequirement: string;
  message: string;
}

interface SubmittedResult {
  leadId: number | null;
  payload: FormValues & { resolvedRequirement: string };
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function resolveInitialRole(param: string | null): RoleOption {
  if (!param) return "RWA";
  const normalized = param.trim().toLowerCase();
  if (normalized.includes("resident")) return "Resident";
  if (normalized.includes("business")) return "Business Owner";
  if (normalized.includes("service") || normalized.includes("provider")) {
    return "Service Provider";
  }
  if (normalized.includes("rwa") || normalized.includes("society")) return "RWA";
  return "Other";
}

function resolveInitialRequirement(typeParam: string | null): string {
  if (typeParam === "partner") return "Business or Service Partner Onboarding";
  return "Enterprise Platform & Society Demo";
}

export function ContactForm() {
  const { locale } = useLanguage();
  const f = UI_STRINGS[locale].contactPage.form;

  const searchParams = useSearchParams();
  const initialRole = resolveInitialRole(searchParams.get("role"));
  const initialRequirement = resolveInitialRequirement(searchParams.get("type"));

  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    phone: "",
    organization: "",
    role: initialRole,
    city: "",
    requirement: initialRequirement,
    customRequirement: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<SubmittedResult | null>(null);
  const [copied, setCopied] = useState(false);

  const isCustomRequirement = values.requirement === CUSTOM_REQUIREMENT_VALUE;

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = f.errors.fullName;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email.trim())) {
      nextErrors.email = f.errors.email;
    }

    const digits = data.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = f.errors.phone;
    }

    if (!data.city.trim() || data.city.trim().length < 2) {
      nextErrors.city = f.errors.city;
    }

    if (data.requirement === CUSTOM_REQUIREMENT_VALUE) {
      if (!data.customRequirement.trim() || data.customRequirement.trim().length < 3) {
        nextErrors.customRequirement = f.errors.requirement;
      }
    } else if (!data.requirement.trim()) {
      nextErrors.requirement = f.errors.requirement;
    }

    if (!data.message.trim() || data.message.trim().length < 5) {
      nextErrors.message = f.errors.message;
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const resolvedRequirement =
      values.requirement === CUSTOM_REQUIREMENT_VALUE
        ? values.customRequirement.trim()
        : values.requirement.trim();

    setSubmitting(true);
    try {
      const res = await fetch("/api/website-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          organization: values.organization.trim() || "Individual",
          role: values.role,
          city: values.city.trim(),
          requirement: resolvedRequirement,
          message: values.message.trim(),
          locale,
        }),
      });

      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        data?: { id?: number | string };
        errors?: Record<string, string>;
      } | null;

      if (!res.ok || !json?.success) {
        if (json?.errors) {
          setErrors((prev) => ({ ...prev, ...json.errors }));
        }
        setSubmitError(json?.message || f.submitErrorFallback);
        return;
      }

      const rawId = json?.data?.id;
      const numericId = rawId !== undefined && rawId !== null ? Number(rawId) : null;

      setSubmittedResult({
        leadId: Number.isFinite(numericId) ? numericId : null,
        payload: {
          ...values,
          organization: values.organization.trim() || "Individual",
          resolvedRequirement,
        },
      });
      setCopied(false);
    } catch {
      setSubmitError(f.submitErrorFallback);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedResult) return;
    const { leadId, payload } = submittedResult;
    const summaryText = [
      `SmartGali Demo Inquiry${leadId ? ` (#SG-${leadId})` : ""}`,
      `${f.fullName}: ${payload.fullName}`,
      `${f.email}: ${payload.email}`,
      `${f.phone}: ${payload.phone}`,
      `${f.organization}: ${payload.organization}`,
      `${f.role}: ${payload.role}`,
      `${f.city}: ${payload.city}`,
      `${f.requirement}: ${payload.resolvedRequirement}`,
      `${f.message}: ${payload.message}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setSubmitError(null);
    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  if (submittedResult) {
    const { leadId, payload } = submittedResult;
    const roleLabel =
      f.roles.find((r) => r.value === payload.role)?.label || payload.role;
    const reqLabel =
      payload.requirement === CUSTOM_REQUIREMENT_VALUE
        ? payload.resolvedRequirement
        : f.requirements.find((r) => r.value === payload.requirement)?.label ||
          payload.resolvedRequirement;

    return (
      <div className="clay-card rounded-[28px] p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/80 p-4">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--brand-green)]" />
          <div className="text-sm text-[#0F172A]">
            <strong className="font-bold">{f.submittedBannerBold}</strong>{" "}
            {f.submittedBannerBody}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[var(--brand-green)] border border-emerald-200">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-xl font-bold text-[#0F172A]">{f.submittedTitle}</h2>
              <p className="text-sm text-slate-600">{f.submittedSubtitle}</p>
            </div>
          </div>
          {leadId !== null && (
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-extrabold text-[var(--brand-green)]">
              {f.referenceLabel}: #SG-{leadId}
            </span>
          )}
        </div>

        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-2xl border border-stone-200/80 bg-[#F7F5F0] p-5 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase text-slate-500">{f.fullName}</dt>
            <dd className="mt-0.5 font-semibold text-[#0F172A]">{payload.fullName}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase text-slate-500">{f.email}</dt>
            <dd className="mt-0.5 font-semibold text-[#0F172A]">{payload.email}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase text-slate-500">{f.phone}</dt>
            <dd className="mt-0.5 font-semibold text-[#0F172A]">{payload.phone}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase text-slate-500">{f.city}</dt>
            <dd className="mt-0.5 font-semibold text-[#0F172A]">{payload.city}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase text-slate-500">{f.role}</dt>
            <dd className="mt-0.5 font-bold text-[var(--brand-orange)]">{roleLabel}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase text-slate-500">{f.organization}</dt>
            <dd className="mt-0.5 font-semibold text-[#0F172A]">{payload.organization}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-semibold uppercase text-slate-500">{f.requirement}</dt>
            <dd className="mt-0.5 font-semibold text-[#0F172A]">{reqLabel}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-semibold uppercase text-slate-500">{f.message}</dt>
            <dd className="mt-0.5 text-slate-700 leading-relaxed">{payload.message}</dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#22c55e] to-[#16a34a] px-6 py-2.5 text-sm font-bold text-white shadow-[0_10px_22px_-6px_rgba(22,163,74,0.45)] transition-all hover:-translate-y-0.5 hover:brightness-105 cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            {copied ? f.copiedBtn : f.copyBtn}
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmittedResult(null);
              setValues((prev) => ({
                ...prev,
                fullName: "",
                email: "",
                phone: "",
                organization: "",
                city: "",
                customRequirement: "",
                message: "",
              }));
            }}
            className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-stone-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            {f.resetBtn}
          </button>
        </div>
      </div>
    );
  }

  const fieldClass = (hasError?: string) =>
    cn(
      "w-full rounded-xl border px-3.5 pt-3.5 pb-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 outline-none transition-colors focus:border-[var(--brand-orange)] focus:ring-2 focus:ring-orange-100",
      hasError ? "border-rose-400 bg-rose-50/40" : "border-stone-300/90 bg-white"
    );

  const renderField = ({
    id,
    label,
    required = true,
    error,
    hasValue,
    alwaysFloat = false,
    className,
    children,
  }: {
    id: string;
    label: string;
    required?: boolean;
    error?: string;
    hasValue?: boolean;
    alwaysFloat?: boolean;
    className?: string;
    children: ReactNode;
  }) => {
    const isFocused = focusedField === id;
    const isFloating = isFocused || Boolean(hasValue) || alwaysFloat;

    return (
      <div className={cn("relative", className)}>
        <label
          htmlFor={id}
          className={cn(
            "pointer-events-none absolute left-3.5 z-10 rounded px-1.5 transition-all duration-200 ease-out",
            isFloating
              ? cn(
                  "-top-2.5 text-xs font-bold tracking-tight",
                  error
                    ? "bg-rose-50 text-rose-600"
                    : isFocused
                      ? "bg-white text-[var(--brand-orange)]"
                      : "bg-white text-slate-600"
                )
              : "top-3 text-sm font-medium text-slate-500 bg-transparent"
          )}
        >
          {label} {required && <span className="text-rose-600">*</span>}
        </label>
        {children}
        {error && (
          <p className="mt-1 text-xs font-medium text-rose-600">{error}</p>
        )}
      </div>
    );
  };

  const renderTextInput = ({
    id,
    key,
    label,
    hint,
    type = "text",
    required = true,
  }: {
    id: string;
    key: keyof FormValues;
    label: string;
    hint: string;
    type?: "text" | "email" | "tel";
    required?: boolean;
  }) => {
    const value = values[key] as string;
    const error = errors[key];
    return renderField({
      id,
      label,
      required,
      error,
      hasValue: Boolean(value.trim()),
      children: (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onFocus={() => setFocusedField(id)}
          onBlur={() => setFocusedField((prev) => (prev === id ? null : prev))}
          onChange={(e) => updateField(key, e.target.value as FormValues[typeof key])}
          placeholder={focusedField === id ? hint : ""}
          aria-invalid={Boolean(error)}
          className={fieldClass(error)}
        />
      ),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="clay-card rounded-[28px] p-6 sm:p-8 space-y-6"
    >
      <div className="flex items-start gap-3 rounded-2xl border border-orange-200/75 bg-orange-50/75 p-4 text-xs sm:text-sm text-slate-700">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-orange)]" />
        <span>
          <strong className="text-[#0F172A]">{f.noticeBold}</strong> {f.noticeBody}
        </span>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs sm:text-sm text-rose-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-x-5 gap-y-6 pt-1 sm:grid-cols-2">
        {renderTextInput({
          id: "fullName",
          key: "fullName",
          label: f.fullName,
          hint: f.fullNamePlaceholder,
        })}

        {renderTextInput({
          id: "phone",
          key: "phone",
          type: "tel",
          label: f.phone,
          hint: f.phonePlaceholder,
        })}

        {renderTextInput({
          id: "email",
          key: "email",
          type: "email",
          label: f.email,
          hint: f.emailPlaceholder,
        })}

        {renderTextInput({
          id: "city",
          key: "city",
          label: f.city,
          hint: f.cityPlaceholder,
        })}

        {renderField({
          id: "role",
          label: f.role,
          alwaysFloat: true,
          children: (
            <select
              id="role"
              name="role"
              value={values.role}
              onFocus={() => setFocusedField("role")}
              onBlur={() => setFocusedField((prev) => (prev === "role" ? null : prev))}
              onChange={(e) => updateField("role", e.target.value as RoleOption)}
              className={fieldClass()}
            >
              {f.roles.map((role) => (
                <option key={role.value} value={role.value}>
                  {role.label}
                </option>
              ))}
            </select>
          ),
        })}

        {renderTextInput({
          id: "organization",
          key: "organization",
          label: f.organization,
          hint: f.organizationPlaceholder,
          required: false,
        })}

        <div className="sm:col-span-2 space-y-4">
          {renderField({
            id: "requirement",
            label: f.requirement,
            error: errors.requirement,
            alwaysFloat: true,
            children: (
              <select
                id="requirement"
                name="requirement"
                value={values.requirement}
                onFocus={() => setFocusedField("requirement")}
                onBlur={() =>
                  setFocusedField((prev) => (prev === "requirement" ? null : prev))
                }
                onChange={(e) => updateField("requirement", e.target.value)}
                aria-invalid={Boolean(errors.requirement)}
                className={fieldClass(errors.requirement)}
              >
                {f.requirements.map((req) => (
                  <option key={req.value} value={req.value}>
                    {req.label}
                  </option>
                ))}
              </select>
            ),
          })}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                updateField(
                  "requirement",
                  isCustomRequirement
                    ? initialRequirement
                    : CUSTOM_REQUIREMENT_VALUE
                )
              }
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-orange)] hover:underline cursor-pointer"
            >
              <PencilLine className="h-3.5 w-3.5" />
              {isCustomRequirement ? f.usePresetsLabel : f.customToggleLabel}
            </button>
          </div>

          {isCustomRequirement &&
            renderField({
              id: "customRequirement",
              label: f.customRequirementLabel,
              error: errors.customRequirement,
              hasValue: Boolean(values.customRequirement.trim()),
              children: (
                <input
                  id="customRequirement"
                  name="customRequirement"
                  type="text"
                  value={values.customRequirement}
                  onFocus={() => setFocusedField("customRequirement")}
                  onBlur={() =>
                    setFocusedField((prev) =>
                      prev === "customRequirement" ? null : prev
                    )
                  }
                  onChange={(e) => updateField("customRequirement", e.target.value)}
                  placeholder={
                    focusedField === "customRequirement"
                      ? f.customRequirementPlaceholder
                      : ""
                  }
                  aria-invalid={Boolean(errors.customRequirement)}
                  className={fieldClass(errors.customRequirement)}
                />
              ),
            })}
        </div>

        {renderField({
          id: "message",
          label: f.message,
          error: errors.message,
          hasValue: Boolean(values.message.trim()),
          className: "sm:col-span-2",
          children: (
            <textarea
              id="message"
              name="message"
              rows={4}
              value={values.message}
              onFocus={() => setFocusedField("message")}
              onBlur={() =>
                setFocusedField((prev) => (prev === "message" ? null : prev))
              }
              onChange={(e) => updateField("message", e.target.value)}
              placeholder={focusedField === "message" ? f.messagePlaceholder : ""}
              aria-invalid={Boolean(errors.message)}
              className={fieldClass(errors.message)}
            />
          ),
        })}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#fb923c] via-[#ea7c24] to-[#d96b16] px-7 py-3.5 text-sm font-extrabold tracking-tight text-white shadow-[0_12px_26px_-8px_rgba(234,124,36,0.5),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all hover:-translate-y-0.5 hover:brightness-105 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            {f.submittingBtn}
          </>
        ) : (
          <>
            {f.submitBtn}
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
