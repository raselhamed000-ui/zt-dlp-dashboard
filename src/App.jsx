import { useState } from "react";

const BENCHMARKS = [
  {
    model: "RBAC Baseline",
    recall: "0.5000",
    f1: "0.6667",
    latency: "0.968 ms",
    note: "خط أساس تقليدي بصلاحيات ثابتة",
  },
  {
    model: "Zero Trust DLP (zt-dlp-prototype)",
    recall: "0.8333",
    f1: "0.9091",
    latency: "7.436 ms",
    note: "تقييم سياقي للمخاطر (run_id: 20261222_002253)",
  },
];

const FIGURES = [
  { src: "/fig_confusion_matrix.png", title: "مصفوفة الالتباس (Confusion Matrix)" },
  { src: "/fig_f1_fpr.png", title: "مقارنة F1 و FPR" },
  { src: "/fig_risk_dist.png", title: "توزيع درجات المخاطر" },
];

export default function App() {
  const [selectedRun, setSelectedRun] = useState("20261222_002253");

  return (
    <main
      dir="rtl"
      style={{
        fontFamily: "system-ui, -apple-system, sans-serif",
        maxWidth: "960px",
        margin: "2rem auto",
        padding: "0 1rem",
      }}
    >
      <header style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ margin: 0, fontSize: "1.6rem" }}>
          لوحة متابعة ZT-DLP Framework
        </h1>
        <p style={{ color: "#555", marginTop: "0.4rem" }}>
          A Zero Trust-Based Data Loss Prevention (DLP) Framework for Mitigating
          Insider Threats in Cloud Environments
        </p>
      </header>

      <section
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          marginBottom: "1.5rem",
        }}
      >
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "1rem",
            flex: "1 1 200px",
          }}
        >
          <strong>رقم التجربة (Run ID)</strong>
          <div dir="ltr" style={{ marginTop: "0.4rem", textAlign: "right" }}>
            {selectedRun}
          </div>
        </div>
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "1rem",
            flex: "1 1 200px",
          }}
        >
          <strong>العينة</strong>
          <div style={{ marginTop: "0.4rem" }}>cert_sample.csv (12 جلسة)</div>
        </div>
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "1rem",
            flex: "1 1 200px",
          }}
        >
          <strong>قاعدة البيانات</strong>
          <div style={{ marginTop: "0.4rem" }}>
            Cloud Firestore (benchmark_runs)
          </div>
        </div>
      </section>

      <section
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          overflowX: "auto",
          marginBottom: "1.5rem",
        }}
      >
        <table
          style={{ width: "100%", borderCollapse: "collapse", textAlign: "right" }}
        >
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th style={{ padding: "0.75rem" }}>النموذج</th>
              <th style={{ padding: "0.75rem" }}>Recall</th>
              <th style={{ padding: "0.75rem" }}>F1-Score</th>
              <th style={{ padding: "0.75rem" }}>Latency</th>
              <th style={{ padding: "0.75rem" }}>ملاحظة</th>
            </tr>
          </thead>
          <tbody>
            {BENCHMARKS.map((row) => (
              <tr key={row.model} style={{ borderTop: "1px solid #eee" }}>
                <td style={{ padding: "0.75rem" }}>{row.model}</td>
                <td style={{ padding: "0.75rem" }}>{row.recall}</td>
                <td style={{ padding: "0.75rem" }}>{row.f1}</td>
                <td style={{ padding: "0.75rem" }}>{row.latency}</td>
                <td style={{ padding: "0.75rem" }}>{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div style={{ marginBottom: "2rem" }}>
        <button
          onClick={() => setSelectedRun("20261222_002253 (Verified)")}
          style={{ padding: "0.5rem 1rem", cursor: "pointer" }}
        >
          تأكيد عرض التجربة
        </button>
      </div>

      <section>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>
          الرسوم البيانية للنتائج
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1rem",
          }}
        >
          {FIGURES.map((fig) => (
            <figure
              key={fig.src}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "0.75rem",
                margin: 0,
              }}
            >
              <img
                src={fig.src}
                alt={fig.title}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
              <figcaption style={{ marginTop: "0.5rem", fontSize: "0.9rem" }}>
                {fig.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}