"use client";

import { useState } from "react";

type ResultType = {
  title?: string;
  description?: string;
  bullets?: string[];
  social?: string;
  scriptTikTok?: string;
  mesajWhatsApp?: string;
  error?: string;
};

export default function Home() {
  const [form, setForm] = useState({
    tip: "",
    camere: "",
    oras: "",
    cartier: "",
    suprafata: "",
    pret: "",
    etaj: "",
    an: "",
    facilitati: "",
    stil: "",
  });

  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ResultType | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleGenerate() {
    setLoading(true);
    setResults(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      setResults(data);
    } catch (error) {
      setResults({
        error: "A apărut o eroare la generare.",
      });
    } finally {
      setLoading(false);
    }
  }

  function copyText(text: string | undefined) {
    if (!text) return;
    navigator.clipboard.writeText(text);
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <section className="mb-10">
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-1 text-sm text-slate-600 shadow-sm">
            AI pentru agenți imobiliari
          </div>

          <h1 className="mt-4 text-4xl font-bold tracking-tight">
            Generează instant pachetul de marketing pentru o proprietate
          </h1>

          <p className="mt-3 max-w-3xl text-lg text-slate-600 leading-8">
            Introduci datele proprietății o singură dată și primești titlu,
            descriere, bullet points, postare social media, script TikTok și
            mesaj WhatsApp pentru lead.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <section className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-6">
                <h2 className="text-xl font-semibold">Date proprietate</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Completează cât mai clar pentru rezultate mai bune.
                </p>
              </div>

              <div className="space-y-4">
                <InputField
                  name="tip"
                  label="Tip proprietate"
                  placeholder="Apartament / Casă / Teren"
                  value={form.tip}
                  onChange={handleChange}
                />

                <InputField
                  name="camere"
                  label="Număr camere"
                  placeholder="Ex: 3"
                  value={form.camere}
                  onChange={handleChange}
                />

                <InputField
                  name="oras"
                  label="Oraș"
                  placeholder="Ex: București"
                  value={form.oras}
                  onChange={handleChange}
                />

                <InputField
                  name="cartier"
                  label="Cartier"
                  placeholder="Ex: Aviației"
                  value={form.cartier}
                  onChange={handleChange}
                />

                <InputField
                  name="suprafata"
                  label="Suprafață"
                  placeholder="Ex: 78 mp"
                  value={form.suprafata}
                  onChange={handleChange}
                />

                <InputField
                  name="pret"
                  label="Preț"
                  placeholder="Ex: 185.000 Euro"
                  value={form.pret}
                  onChange={handleChange}
                />

                <InputField
                  name="etaj"
                  label="Etaj"
                  placeholder="Ex: 4/10"
                  value={form.etaj}
                  onChange={handleChange}
                />

                <InputField
                  name="an"
                  label="An construcție"
                  placeholder="Ex: 2018"
                  value={form.an}
                  onChange={handleChange}
                />

                <TextAreaField
                  name="facilitati"
                  label="Facilități"
                  placeholder="Ex: balcon, loc parcare, lift, vedere liberă, centrală proprie"
                  value={form.facilitati}
                  onChange={handleChange}
                />

                <InputField
                  name="stil"
                  label="Stil proprietate"
                  placeholder="Lux / Familie / Investiție / Modern"
                  value={form.stil}
                  onChange={handleChange}
                />

                <button
                  onClick={handleGenerate}
                  disabled={loading}
                  className="w-full rounded-xl bg-slate-900 px-5 py-3 text-white font-medium transition hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Se generează..." : "Generează conținut"}
                </button>
              </div>
            </div>
          </section>

          <section className="lg:col-span-3">
            {!results && !loading && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-10 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-2xl">
                  ✨
                </div>
                <h3 className="text-xl font-semibold">
                  Rezultatele vor apărea aici
                </h3>
                <p className="mt-2 text-slate-500 max-w-xl mx-auto leading-7">
                  După completarea formularului, aplicația va genera automat
                  conținutul de marketing pentru proprietate în formate gata de
                  copiat și publicat.
                </p>
              </div>
            )}

            {loading && (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="animate-pulse space-y-4">
                  <div className="h-6 w-48 rounded bg-slate-200"></div>
                  <div className="h-24 rounded bg-slate-100"></div>
                  <div className="h-24 rounded bg-slate-100"></div>
                  <div className="h-24 rounded bg-slate-100"></div>
                </div>
              </div>
            )}

            {results?.error && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700 shadow-sm">
                {results.error}
              </div>
            )}

            {results && !results.error && (
              <div className="space-y-5">
                <ResultCard
                  title="Titlu portal imobiliar"
                  content={results.title}
                  onCopy={() => copyText(results.title)}
                />

                <ResultCard
                  title="Descriere proprietate"
                  content={results.description}
                  onCopy={() => copyText(results.description)}
                />

                <ResultCard
                  title="Bullet points de vânzare"
                  content={results.bullets?.join("\n• ")}
                  prefixBullet
                  onCopy={() => copyText(results.bullets?.join("\n"))}
                />

                <ResultCard
                  title="Postare social media"
                  content={results.social}
                  onCopy={() => copyText(results.social)}
                />

                <ResultCard
                  title="Script TikTok / Reel"
                  content={results.scriptTikTok}
                  onCopy={() => copyText(results.scriptTikTok)}
                />

                <ResultCard
                  title="Mesaj WhatsApp pentru lead"
                  content={results.mesajWhatsApp}
                  onCopy={() => copyText(results.mesajWhatsApp)}
                />
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}

function InputField({
  name,
  label,
  placeholder,
  value,
  onChange,
}: {
  name: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-400 focus:bg-white"
      />
    </div>
  );
}

function TextAreaField({
  name,
  label,
  placeholder,
  value,
  onChange,
}: {
  name: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <textarea
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="min-h-[110px] w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-slate-400 focus:bg-white"
      />
    </div>
  );
}

function ResultCard({
  title,
  content,
  onCopy,
  prefixBullet = false,
}: {
  title: string;
  content?: string;
  onCopy: () => void;
  prefixBullet?: boolean;
}) {
  if (!content) return null;

  const displayContent = prefixBullet ? `• ${content}` : content;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <button
          onClick={onCopy}
          className="shrink-0 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Copy
        </button>
      </div>

      <div className="whitespace-pre-line text-sm leading-7 text-slate-700">
        {displayContent}
      </div>
    </div>
  );
}