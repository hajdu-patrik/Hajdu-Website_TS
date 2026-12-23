"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type SubmitEvent } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Check, CheckCircle2, Copy, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { quoteLimits } from "@/lib/quoteLimits";

type TopicValue = "kozmu" | "fagymentes-kerti-csap" | "kezi-szivattyu" | "egyeb";

const TOPIC_OPTIONS: ReadonlyArray<{ value: TopicValue; label: string }> = [
  { value: "kozmu", label: "Közműépítés, kivitelezés vagy hibajavítás" },
  { value: "fagymentes-kerti-csap", label: "Fagymentes kerti csap (Clayton Mark)" },
  { value: "kezi-szivattyu", label: "Manuális kézi szivattyú" },
  { value: "egyeb", label: "Egyéb szakmai megkeresés" },
];

type SubmitResult =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "sent" }
  | { status: "fallback"; mailtoHref: string; summaryText: string; recipient: string }
  | { status: "error"; message: string };

const fieldClass = "field";

function subscribeNoop() {
  return () => {};
}

function getTopicFromUrl(): TopicValue {
  const param = new URLSearchParams(window.location.search).get("termek");
  if (param === "fagymentes-kerti-csap" || param === "kezi-szivattyu") {
    return param;
  }
  return "kozmu";
}

function getServerTopic(): TopicValue {
  return "kozmu";
}

export function QuoteForm() {
  const formId = useId();
  const urlTopic = useSyncExternalStore(subscribeNoop, getTopicFromUrl, getServerTopic);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<TopicValue | null>(null);
  const [details, setDetails] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [result, setResult] = useState<SubmitResult>({ status: "idle" });
  const [copiedSummary, setCopiedSummary] = useState(false);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);

  const topic = selectedTopic ?? urlTopic;

  // On a phone the result can land outside the visible area: the confirmation above it, because it replaces the tall
  // form, and the prepared e-mail below it. Focusing the heading makes screen readers announce it, and centring it
  // also shows the buttons underneath.
  useEffect(() => {
    if (result.status !== "sent" && result.status !== "fallback") return;
    resultHeadingRef.current?.focus({ preventScroll: true });
    resultHeadingRef.current?.scrollIntoView({ block: "center" });
  }, [result.status]);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          organization,
          email,
          phone,
          topic,
          details,
          message,
          consent,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        mode?: "sent" | "mailto_fallback";
        error?: string;
        mailtoHref?: string;
        summaryText?: string;
        recipient?: string;
      };

      if (!response.ok || !data.ok) {
        setResult({
          status: "error",
          message: data.error ?? "Nem sikerült elküldeni az üzenetet. Kérjük, próbálja újra.",
        });
        return;
      }

      if (data.mode === "mailto_fallback" && data.mailtoHref && data.summaryText) {
        setResult({
          status: "fallback",
          mailtoHref: data.mailtoHref,
          summaryText: data.summaryText,
          recipient: data.recipient ?? "hajdu@hajdu.hu",
        });
        return;
      }

      setResult({ status: "sent" });
      setName("");
      setOrganization("");
      setEmail("");
      setPhone("");
      setDetails("");
      setMessage("");
      setConsent(false);
    } catch {
      setResult({
        status: "error",
        message: "Hálózati hiba történt. Kérjük, próbálja újra, vagy hívjon minket telefonon.",
      });
    }
  };

  const copySummary = async (summaryText: string) => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Clipboard unavailable.
    }
  };

  if (result.status === "sent") {
    return (
      <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-6 text-ink sm:p-8">
        <div className="flex items-start gap-4">
          <CheckCircle2 size={28} className="shrink-0 text-emerald-700" aria-hidden="true" />
          <div className="space-y-3">
            <h3 ref={resultHeadingRef} tabIndex={-1} className="text-lg font-black text-ink outline-none sm:text-xl">
              Köszönjük, megkaptuk megkeresését!
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
              Ügyvezetőink hamarosan átnézik a részleteket, és a megadott elérhetőségen felveszik Önnel a kapcsolatot.
            </p>
            <Button variant="secondary" size="sm" onClick={() => setResult({ status: "idle" })}>
              Új üzenet írása
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot field for bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Weboldal</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-name`} className="label-caps block">
            Név <span className="text-brand">*</span>
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            required
            minLength={quoteLimits.name.min}
            maxLength={quoteLimits.name.max}
            autoComplete="name"
            placeholder="Pl. Kovács János"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-org`} className="label-caps block">
            Cég / szervezet (opcionális)
          </label>
          <input
            id={`${formId}-org`}
            name="organization"
            type="text"
            maxLength={quoteLimits.organization.max}
            autoComplete="organization"
            placeholder="Cégnév vagy magánszemély"
            value={organization}
            onChange={(event) => setOrganization(event.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-email`} className="label-caps block">
            E-mail-cím <span className="text-brand">*</span>
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            required
            maxLength={quoteLimits.email.max}
            autoComplete="email"
            placeholder="nev@pelda.hu"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor={`${formId}-phone`} className="label-caps block">
            Telefonszám (opcionális)
          </label>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            maxLength={quoteLimits.phone.max}
            autoComplete="tel"
            placeholder="Pl. +36 20 123 4567"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-topic`} className="label-caps block">
            Megkeresés tárgya
          </label>
          <select
            id={`${formId}-topic`}
            name="topic"
            value={topic}
            onChange={(event) => setSelectedTopic(event.target.value as TopicValue)}
            className={fieldClass}
          >
            {TOPIC_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${formId}-details`} className="label-caps block">
            Helyszín vagy darabszám (opcionális)
          </label>
          <input
            id={`${formId}-details`}
            name="details"
            type="text"
            maxLength={quoteLimits.details.max}
            placeholder="Pl. Budapest III. ker., 2 db"
            value={details}
            onChange={(event) => setDetails(event.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-message`} className="label-caps block">
          Projekt vagy kérdés rövid leírása <span className="text-brand">*</span>
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={4}
          required
          minLength={quoteLimits.message.min}
          maxLength={quoteLimits.message.max}
          placeholder="Írja le röviden, miben segíthetünk (pl. kívánt beépítési mélység, munkaterület, határidő)..."
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={clsx(fieldClass, "resize-y")}
        />
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-canvas p-4 text-sm text-ink-muted">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          className="mt-1 size-4 shrink-0 accent-brand"
        />
        <span>
          Elolvastam és elfogadom az{" "}
          <Link href="/adatkezeles" className="link-inline">
            Adatkezelési tájékoztatót
          </Link>
          , és hozzájárulok, hogy megadott adataimat az ajánlatkérés megválaszolásához kezeljék.
        </span>
      </label>

      {result.status === "error" ? (
        <div role="alert" className="rounded-2xl border border-red-500/35 bg-red-500/10 px-4 py-3.5 text-sm font-bold text-red-700">
          {result.message}
        </div>
      ) : null}

      {result.status === "fallback" ? (
        <div className="card space-y-4 border-brand/25 p-5">
          <div>
            <h3 ref={resultHeadingRef} tabIndex={-1} className="eyebrow outline-none">
              Előkészített ajánlatkérés
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">
              Az üzenetét összekészítettük a következő címre:{" "}
              <span className="font-bold text-ink">{result.recipient}</span>. Nyissa meg egy kattintással a
              levelezőjében, vagy másolja ki a kész szöveget:
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button size="sm" href={result.mailtoHref}>
              <Mail size={15} />
              Megnyitás levelezőben
            </Button>
            <Button variant="secondary" size="sm" onClick={() => copySummary(result.summaryText)}>
              {copiedSummary ? <Check size={15} /> : <Copy size={15} />}
              {copiedSummary ? "Szöveg másolva!" : "Üzenet másolása"}
            </Button>
          </div>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <Button type="submit" size="lg" disabled={result.status === "submitting"}>
          <Send size={18} />
          {result.status === "submitting" ? "Küldés folyamatban..." : "Ajánlatkérés küldése"}
        </Button>
        <p className="text-xs text-ink-subtle">Válaszidő munkanapokon jellemzően 24 órán belül.</p>
      </div>
    </form>
  );
}
