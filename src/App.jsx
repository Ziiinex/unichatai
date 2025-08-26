import React, { useState } from "react";

/* ============================ App ============================ */
export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-slate-900" />
            <span className="font-bold">UniChatAI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#features" className="hover:text-slate-700">Funktionen</a>
            <a href="#generator" className="hover:text-slate-700">Generator</a>
            <a href="#pricing" className="hover:text-slate-700">Preise</a>
            <a href="#faq" className="hover:text-slate-700">FAQ</a>
          </nav>
          <button className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800">
            Kostenlos testen
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Dein <span className="underline decoration-slate-300">AI-Lernbuddy</span> für BWL
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Erstelle in Minuten <strong>Lernzettel</strong>, <strong>Karteikarten</strong> und <strong>Quiz</strong> – optimiert
            für deutsche Hochschulen. Starte mit BWL Semester&nbsp;1 und skaliere bis zum Abschluss.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#features" className="px-5 py-3 rounded-xl bg-slate-900 text-white hover:bg-slate-800">So funktioniert’s</a>
            <a href="#pricing" className="px-5 py-3 rounded-xl border hover:bg-slate-50">Preise ansehen</a>
          </div>
          <p className="mt-3 text-sm text-slate-500">DSGVO-freundlich • Export nach CSV/Anki/Markdown • Studentenpreise</p>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-7xl px-4 pb-4">
        <h2 className="text-2xl font-bold">Warum UniChatAI?</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <Feature title="Schnell zu Ergebnissen" desc="Upload dein Skript oder Text – in Minuten strukturierte Lernzettel, Karten & Quiz." />
          <Feature title="Für deutsche Hochschulen" desc="Inhalte passend zu BWL-Modulen (FH & Uni). Start mit Semester 1." />
          <Feature title="Export & Integration" desc="Export nach CSV, Anki, Markdown – oder direkt nach Notion kopieren." />
        </div>
      </section>

      {/* GENERATOR */}
      <GeneratorSection />

      {/* SUBJECT QUICK LINKS */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <h3 className="text-xl font-semibold">BWL – Semester 1</h3>
        <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {["ABWL", "VWL", "Privatrecht", "Mathe & Statistik"].map((s) => (
            <a key={s} href="#" className="border rounded-2xl bg-white p-5 shadow-sm hover:shadow-md transition">
              <div className="text-lg font-semibold">{s}</div>
              <div className="text-sm text-slate-600 mt-1">Kurz-Guides, Karten & Quiz</div>
            </a>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-2xl font-bold">Preise</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <PriceCard name="Free" price="0 €" features={["1 Lernzettel/Monat", "20 Karten", "10 Quizfragen"]} />
          <PriceCard name="Student" price="6,99 €" features={["unbegrenzt Lernzettel", "1.000 Karten/Monat", "200 Quizfragen/Monat", "Exporte"]} highlight />
          <PriceCard name="Semester-Pass" price="39 €" features={["6 Monate Zugriff", "Priorisierte Generierung", "Early Features"]} />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-2xl font-bold">FAQ</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <Faq q="Ist das DSGVO-konform?" a="EU-Hosting, verschlüsselte Speicherung. Du entscheidest, ob Uploads geteilt werden." />
          <Faq q="Kann ich Skripte hochladen?" a="Ja – PDF/DOC/TXT werden zu Lernzetteln, Karten oder Quiz verarbeitet." />
          <Faq q="Welche Fächer?" a="Zum Start BWL Semester 1; danach sukzessiv alle Semester." />
          <Faq q="Preise?" a="Kostenlos starten; günstige Monats- & Semester-Pakete für Studierende." />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-8 text-sm text-slate-600 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} UniChatAI</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-700">Impressum</a>
            <a href="#" className="hover:text-slate-700">Datenschutz</a>
            <a href="#" className="hover:text-slate-700">Kontakt</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ======================= Hilfskomponenten ======================= */
function Feature({ title, desc }) {
  return (
    <div className="border rounded-2xl bg-white shadow-sm p-6">
      <div className="text-lg font-semibold">{title}</div>
      <p className="mt-2 text-slate-600 text-sm">{desc}</p>
    </div>
  );
}

function PriceCard({ name, price, features, highlight }) {
  return (
    <div className={`border rounded-2xl bg-white shadow-sm p-6 flex flex-col ${highlight ? "ring-2 ring-slate-900" : ""}`}>
      <div className="text-lg font-semibold">{name}</div>
      <div className="mt-2 text-3xl font-extrabold">{price}</div>
      <ul className="mt-4 text-sm text-slate-600 space-y-1">
        {features.map((f) => <li key={f}>• {f}</li>)}
      </ul>
      <button className="mt-6 px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800">Weiter</button>
    </div>
  );
}

function Faq({ q, a }) {
  return (
    <div className="border rounded-2xl bg-white shadow-sm p-6">
      <div className="font-semibold">{q}</div>
      <p className="mt-2 text-sm text-slate-600">{a}</p>
    </div>
  );
}

/* ======================= Generator Section ======================= */
function GeneratorSection() {
  const [mode, setMode] = useState("notes"); // notes | cards | quiz
  const [text, setText] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = () => {
    setLoading(true);
    setOutput("");
    setTimeout(() => {
      const sample =
        mode === "notes"
          ? `# Lernzettel (Beispiel)\n\n**Thema:** Privatrecht – Willenserklärung\n- Vertrag = Angebot + Annahme\n- Anfechtung: §119, §123 BGB\n- Geschäftsfähigkeit: §§104–113 BGB\n\nMerksatz: Vertrag = 2 übereinstimmende WE.`
          : mode === "cards"
          ? `Frage;Antwort\nWas ist eine Willenserklärung?;Äußerung eines Rechtsfolgewillens\nWelche Paragraphen regeln die Geschäftsfähigkeit?;§§104–113 BGB\nWoraus besteht ein Vertrag?;Aus Angebot und Annahme`
          : `Frage 1: Was ist eine Willenserklärung?\nAntwort: Eine Äußerung eines Rechtsfolgewillens.\n\nFrage 2: Welche Paragraphen regeln die Geschäftsfähigkeit?\nAntwort: §§104–113 BGB.`;
      setOutput(sample);
      setLoading(false);
    }, 700);
  };

  const download = (filename, mime = "text/plain") => {
    const blob = new Blob([output], { type: mime + ";charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportMarkdown = () => download("unichatai-output.md", "text/markdown");
  const exportCSV = () => download("unichatai-output.csv", "text/csv");
  const copyToClipboard = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    alert("In Zwischenablage kopiert ✅");
  };

  return (
    <section id="generator" className="mx-auto max-w-7xl px-4 py-12">
      <h2 className="text-2xl font-bold">Demo-Generator</h2>
      <p className="text-slate-600 mt-2">
        Füge Stichpunkte oder Text ein und klicke auf „Generieren“. (Demo-Output – später API-gestützt.)
      </p>

      {/* Tabs */}
      <div className="mt-6 inline-flex rounded-xl border overflow-hidden">
        {[
          { id: "notes", label: "Lernzettel" },
          { id: "cards", label: "Karteikarten (CSV)" },
          { id: "quiz", label: "Quiz" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setMode(t.id)}
            className={`px-4 py-2 text-sm ${mode === t.id ? "bg-slate-900 text-white" : "bg-white hover:bg-slate-50"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid lg:grid-cols-2 gap-6">
        {/* Input */}
        <div className="border rounded-2xl bg-white shadow-sm p-6">
          <div className="text-sm font-semibold">Eingabe</div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Füge hier Text/Stichpunkte ein (optional, Demo ignoriert den Inhalt)"
            className="w-full h-40 border rounded-xl p-3 text-sm mt-3 focus:outline-none focus:ring-2 focus:ring-slate-300"
          />
          <div className="grid md:grid-cols-3 gap-3 text-sm mt-3">
            <select className="border rounded-xl p-2">
              <option>Umfang: mittel</option>
              <option>kurz</option>
              <option>lang</option>
            </select>
            <select className="border rounded-xl p-2">
              <option>Stil: Stichpunkte</option>
              <option>Fließtext</option>
            </select>
            <select className="border rounded-xl p-2">
              <option>Level: Klausur</option>
              <option>Basic</option>
              <option>Profi</option>
            </select>
          </div>
          <button
            onClick={generate}
            disabled={loading}
            className="mt-3 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-60"
          >
            {loading ? "Generiere…" : "Generieren"}
          </button>
          <div className="text-xs text-slate-500 mt-2">Hinweis: Demo-Output. API folgt.</div>
        </div>

        {/* Output */}
        <div className="border rounded-2xl bg-white shadow-sm p-6">
          <div className="text-sm font-semibold">Ausgabe</div>
          <pre className="mt-3 text-xs bg-slate-50 border rounded-xl p-4 h-64 overflow-auto whitespace-pre-wrap">
{output || "(Hier erscheint dein Ergebnis)"}
          </pre>
          <div className="mt-3 flex flex-wrap gap-2">
            <button onClick={exportMarkdown} className="px-3 py-2 rounded-xl border hover:bg-slate-50 text-sm">Als Markdown</button>
            <button onClick={exportCSV} className="px-3 py-2 rounded-xl border hover:bg-slate-50 text-sm">CSV/Anki Export</button>
            <button onClick={copyToClipboard} className="px-3 py-2 rounded-xl border hover:bg-slate-50 text-sm">Kopieren</button>
          </div>
        </div>
      </div>
    </section>
  );
}
