import { useEffect, useState } from "react";

const BENCHMARK_RUN = {
  runId: "20261222_002253",
  dataset: "CERT Insider Threat",
  source: "zt-dlp-prototype",
  models: [
    {
      model: "RBAC Baseline",
      recall: "0.5000 (50.0%)",
      f1: "0.6667",
      latency: "0.968 ms",
      note: "Static role-based baseline",
      highlight: false,
    },
    {
      model: "Zero Trust DLP (zt-dlp-prototype)",
      recall: "0.8333 (83.3%)",
      f1: "0.9091",
      latency: "7.436 ms",
      note: "Contextual risk-based DLP evaluation",
      highlight: true,
    },
  ],
};

const HOW_WE_BUILT_IT = [
  {
    step: "01",
    title: "Data Preparation",
    desc: "Processed behavioral logs from the CERT insider threat dataset (cert_sample.csv) into structured user sessions for consistent testing.",
  },
  {
    step: "02",
    title: "Prototype & Logging",
    desc: "Built the zt-dlp-prototype engine using Python and logged benchmark evaluation runs in Firebase / Cloud Firestore for reproducibility.",
  },
  {
    step: "03",
    title: "Controlled Comparison",
    desc: "Evaluated the static RBAC Baseline side by side against the contextual Zero Trust DLP scoring model under identical splits.",
  },
];

const FUTURE_WORK = [
  {
    title: "Larger-Scale Evaluation",
    desc: "Expand testing beyond the current CERT sample to measure performance under heavier multi-user enterprise workloads.",
  },
  {
    title: "Dynamic Threshold Tuning",
    desc: "Refine risk-score thresholds to balance high insider-threat detection with even fewer false alerts for security teams.",
  },
  {
    title: "Broader Cloud Integration",
    desc: "Connect real-time policy enforcement with enterprise cloud DLP connectors and live monitoring alerts.",
  },
];

const RESULTS = [
  {
    id: "confusion-matrix",
    title: "Confusion Matrix",
    badge: "Classification Breakdown",
    image: "/fig_confusion_matrix.png",
    summary:
      "Displays True Positives (TP), True Negatives (TN), False Positives (FP), and False Negatives (FN) to illustrate how accurately the model flags insider threats versus normal sessions.",
    takeaway:
      "Verifies whether Zero Trust DLP reduces false alarms without missing real data exfiltration attempts.",
  },
  {
    id: "f1-fpr",
    title: "F1-Score & FPR Comparison",
    badge: "Detection vs. False Positives",
    image: "/fig_f1_fpr.png",
    summary:
      "Compares F1-Score alongside the False Positive Rate (FPR) between the static RBAC Baseline and the proposed Zero Trust DLP pipeline across evaluation runs.",
    takeaway:
      "Shows whether higher threat detection comes with fewer false alerts for security analysts.",
  },
  {
    id: "risk-dist",
    title: "Risk Score Distribution",
    badge: "Anomaly & Threshold Spread",
    image: "/fig_risk_dist.png",
    summary:
      "Visualizes how risk scores are distributed across sessions so you can see where normal activity ends and high-risk insider behavior begins.",
    takeaway:
      "Supports tuning Zero Trust step-up verification and quarantine thresholds before blocking access.",
  },
];

const THEME = {
  bgPage: "#faf7f8",
  surface: "#ffffff",
  soft: "#f6eef0",
  burgundy: "#6b1d2f",
  burgundyDark: "#45101d",
  burgundyLight: "#8a2940",
  border: "#e5d4d9",
  textMain: "#240a10",
  textMuted: "#4a3339",
};

export default function App() {
  const [openCards, setOpenCards] = useState({
    "confusion-matrix": true,
    "f1-fpr": false,
    "risk-dist": false,
  });

  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  const toggleCard = (id) => {
    setOpenCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const allOpen = RESULTS.every((item) => openCards[item.id]);

  const toggleAll = () => {
    if (allOpen) {
      setOpenCards({});
      return;
    }
    const nextState = {};
    RESULTS.forEach((item) => {
      nextState[item.id] = true;
    });
    setOpenCards(nextState);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: THEME.bgPage,
        color: THEME.textMain,
        fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        lineHeight: 1.65,
      }}
    >
      {/* Top Executive Hero Banner */}
      <header
        style={{
          background: `linear-gradient(135deg, ${THEME.burgundyDark} 0%, ${THEME.burgundy} 65%, ${THEME.burgundyLight} 100%)`,
          color: "#ffffff",
          padding: "24px 24px 56px",
        }}
      >
        <div style={{ maxWidth: "1040px", margin: "0 auto" }}>
          <nav
            aria-label="Section navigation"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              paddingBottom: "22px",
              marginBottom: "26px",
              borderBottom: "1px solid rgba(255, 255, 255, 0.18)",
            }}
          >
            <div style={{ fontWeight: 800, fontSize: "14px", letterSpacing: "0.05em" }}>
              ZT-DLP DASHBOARD
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "18px", fontSize: "13px", fontWeight: 600 }}>
              <a href="#overview" style={{ color: "#ffffff", textDecoration: "none", opacity: 0.92 }}>
                Overview
              </a>
              <a href="#how-built" style={{ color: "#ffffff", textDecoration: "none", opacity: 0.92 }}>
                How We Built It
              </a>
              <a href="#roadmap" style={{ color: "#ffffff", textDecoration: "none", opacity: 0.92 }}>
                Next Steps
              </a>
              <a href="#results" style={{ color: "#ffffff", textDecoration: "none", opacity: 0.92 }}>
                Results
              </a>
            </div>
          </nav>

          <div
            style={{
              display: "inline-block",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              background: "rgba(255, 255, 255, 0.14)",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              padding: "5px 12px",
              borderRadius: "999px",
              marginBottom: "16px",
            }}
          >
            Master’s Thesis Prototype • Cloud Security
          </div>

          <h1
            style={{
              margin: "0 0 12px",
              fontSize: "clamp(28px, 4vw, 42px)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.18,
            }}
          >
            Zero Trust DLP Framework
          </h1>

          <p
            style={{
              margin: 0,
              maxWidth: "740px",
              fontSize: "16px",
              color: "rgba(255, 255, 255, 0.92)",
            }}
          >
            A Zero Trust-Based Data Loss Prevention (DLP) framework designed to
            mitigate insider threats in cloud environments through continuous
            behavioral risk evaluation.
          </p>
        </div>
      </header>

      <main style={{ maxWidth: "1040px", margin: "0 auto", padding: "40px 20px 72px" }}>
        {/* 1. Project Overview */}
        <section id="overview" style={{ marginBottom: "48px", scrollMarginTop: "24px" }}>
          <div
            style={{
              background: THEME.surface,
              border: `1px solid ${THEME.border}`,
              borderLeft: `5px solid ${THEME.burgundy}`,
              borderRadius: "14px",
              padding: "28px",
              boxShadow: "0 6px 20px rgba(78, 18, 32, 0.05)",
            }}
          >
            <h2
              style={{
                margin: "0 0 10px",
                fontSize: "24px",
                fontWeight: 800,
                color: THEME.burgundyDark,
              }}
            >
              Project Overview
            </h2>
            <p style={{ margin: "0 0 12px", fontSize: "15.5px", color: THEME.textMain }}>
              Traditional Role-Based Access Control (RBAC) trusts users once they
              are authenticated, making it difficult to detect compromised
              accounts or malicious insiders moving sensitive data. This project
              evaluates whether a continuous, risk-aware Zero Trust DLP approach
              can identify suspicious activity more reliably while keeping
              operational overhead practical.
            </p>
            <p style={{ margin: 0, fontSize: "14px", color: THEME.textMuted }}>
              <strong>Dataset:</strong> {BENCHMARK_RUN.dataset} &nbsp;|&nbsp;{" "}
              <strong>Prototype:</strong> {BENCHMARK_RUN.source} &nbsp;|&nbsp;{" "}
              <strong>Reference Run:</strong> {BENCHMARK_RUN.runId}
            </p>
          </div>
        </section>

        {/* 2. How We Built It */}
        <section id="how-built" style={{ marginBottom: "48px", scrollMarginTop: "24px" }}>
          <div style={{ marginBottom: "18px" }}>
            <h2
              style={{
                margin: "0 0 6px",
                fontSize: "24px",
                fontWeight: 800,
                color: THEME.burgundyDark,
              }}
            >
              How We Built It
            </h2>
            <p style={{ margin: 0, fontSize: "14px", color: THEME.textMuted }}>
              A structured three-stage pipeline connecting dataset preparation,
              simulation logging, and fair model benchmarking.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
              gap: "16px",
            }}
          >
            {HOW_WE_BUILT_IT.map((item) => (
              <div
                key={item.step}
                style={{
                  background: THEME.surface,
                  border: `1px solid ${THEME.border}`,
                  borderTop: `4px solid ${THEME.burgundy}`,
                  borderRadius: "12px",
                  padding: "22px",
                  boxShadow: "0 4px 14px rgba(78, 18, 32, 0.04)",
                }}
              >
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: 800,
                    color: THEME.burgundy,
                    background: THEME.soft,
                    display: "inline-block",
                    padding: "3px 10px",
                    borderRadius: "6px",
                    marginBottom: "12px",
                  }}
                >
                  STEP {item.step}
                </div>
                <h3
                  style={{
                    margin: "0 0 8px",
                    fontSize: "17px",
                    fontWeight: 700,
                    color: THEME.burgundyDark,
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: "14px", color: THEME.textMuted }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. What We Will Do Next */}
        <section id="roadmap" style={{ marginBottom: "52px", scrollMarginTop: "24px" }}>
          <div style={{ marginBottom: "18px" }}>
            <h2
              style={{
                margin: "0 0 6px",
                fontSize: "24px",
                fontWeight: 800,
                color: THEME.burgundyDark,
              }}
            >
              What We Plan to Do Next
            </h2>
            <p style={{ margin: 0, fontSize: "14px", color: THEME.textMuted }}>
              Planned extensions to strengthen evaluation depth and real-world
              cloud readiness.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
              gap: "16px",
            }}
          >
            {FUTURE_WORK.map((item) => (
              <div
                key={item.title}
                style={{
                  background: THEME.soft,
                  border: `1px solid ${THEME.border}`,
                  borderRadius: "12px",
                  padding: "20px",
                }}
              >
                <h3
                  style={{
                    margin: "0 0 6px",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: THEME.burgundyDark,
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: "14px", color: THEME.textMuted }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Divider */}
        <hr
          style={{
            border: 0,
            borderTop: `1px solid ${THEME.border}`,
            margin: "0 0 44px",
          }}
        />

        {/* 4. Work & Results Section */}
        <section id="results" style={{ scrollMarginTop: "24px" }}>
          <div style={{ marginBottom: "20px" }}>
            <h2
              style={{
                margin: "0 0 6px",
                fontSize: "26px",
                fontWeight: 800,
                color: THEME.burgundyDark,
              }}
            >
              Results &amp; Evaluation Analysis
            </h2>
            <p style={{ margin: 0, fontSize: "14.5px", color: THEME.textMuted }}>
              Quantitative comparison and visual figures generated from prototype
              run <strong>{BENCHMARK_RUN.runId}</strong>.
            </p>
          </div>

          {/* Quantitative Benchmark Table */}
          <div
            style={{
              background: THEME.surface,
              border: `1px solid ${THEME.border}`,
              borderRadius: "14px",
              overflowX: "auto",
              marginBottom: "28px",
              boxShadow: "0 4px 16px rgba(78, 18, 32, 0.05)",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                textAlign: "left",
                fontSize: "14px",
              }}
            >
              <thead>
                <tr
                  style={{
                    background: THEME.soft,
                    borderBottom: `1.5px solid ${THEME.border}`,
                    color: THEME.burgundyDark,
                  }}
                >
                  <th style={{ padding: "14px 20px", fontWeight: 700 }}>Model</th>
                  <th style={{ padding: "14px 20px", fontWeight: 700 }}>Recall</th>
                  <th style={{ padding: "14px 20px", fontWeight: 700 }}>F1-Score</th>
                  <th style={{ padding: "14px 20px", fontWeight: 700 }}>Latency</th>
                  <th style={{ padding: "14px 20px", fontWeight: 700 }}>Notes</th>
                </tr>
              </thead>
              <tbody>
                {BENCHMARK_RUN.models.map((row) => (
                  <tr
                    key={row.model}
                    style={{
                      background: row.highlight ? "#fdf8f9" : THEME.surface,
                      borderBottom: `1px solid ${THEME.border}`,
                    }}
                  >
                    <td
                      style={{
                        padding: "16px 20px",
                        fontWeight: row.highlight ? 800 : 600,
                        color: row.highlight ? THEME.burgundyDark : THEME.textMain,
                      }}
                    >
                      {row.model}
                    </td>
                    <td
                      style={{
                        padding: "16px 20px",
                        fontWeight: row.highlight ? 700 : 500,
                        color: row.highlight ? THEME.burgundy : THEME.textMain,
                      }}
                    >
                      {row.recall}
                    </td>
                    <td
                      style={{
                        padding: "16px 20px",
                        fontWeight: row.highlight ? 700 : 500,
                        color: row.highlight ? THEME.burgundy : THEME.textMain,
                      }}
                    >
                      {row.f1}
                    </td>
                    <td style={{ padding: "16px 20px", color: THEME.textMuted }}>
                      {row.latency}
                    </td>
                    <td style={{ padding: "16px 20px", color: THEME.textMuted }}>
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Toggle All Bar */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              marginBottom: "16px",
            }}
          >
            <div style={{ fontSize: "15px", fontWeight: 700, color: THEME.burgundyDark }}>
              Evaluation Figures ({RESULTS.length})
            </div>

            <button
              type="button"
              onClick={toggleAll}
              style={{
                padding: "9px 18px",
                borderRadius: "8px",
                border: `1.5px solid ${THEME.burgundy}`,
                background: THEME.surface,
                color: THEME.burgundy,
                fontWeight: 700,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              {allOpen ? "Hide All Results" : "Show All Results"}
            </button>
          </div>

          {/* Expandable Result Cards */}
          <div style={{ display: "grid", gap: "18px" }}>
            {RESULTS.map((item) => {
              const isOpen = Boolean(openCards[item.id]);

              return (
                <article
                  key={item.id}
                  style={{
                    background: THEME.surface,
                    border: `1px solid ${THEME.border}`,
                    borderRadius: "14px",
                    overflow: "hidden",
                    boxShadow: isOpen
                      ? "0 10px 28px rgba(78, 18, 32, 0.08)"
                      : "0 2px 8px rgba(78, 18, 32, 0.03)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "12px",
                      padding: "18px 24px",
                      background: isOpen ? THEME.soft : THEME.surface,
                      borderBottom: isOpen ? `1px solid ${THEME.border}` : "none",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: "18px",
                          fontWeight: 700,
                          color: THEME.burgundyDark,
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          fontSize: "12px",
                          fontWeight: 600,
                          color: THEME.textMuted,
                          marginTop: "2px",
                        }}
                      >
                        {item.badge}
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      {isOpen && (
                        <button
                          type="button"
                          onClick={() => setLightboxItem(item)}
                          style={{
                            padding: "9px 14px",
                            borderRadius: "8px",
                            border: `1.5px solid ${THEME.border}`,
                            background: THEME.surface,
                            color: THEME.burgundyDark,
                            fontWeight: 600,
                            fontSize: "13px",
                            cursor: "pointer",
                          }}
                        >
                          View Full Size
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleCard(item.id)}
                        aria-expanded={isOpen}
                        style={{
                          padding: "9px 18px",
                          borderRadius: "8px",
                          border: `1.5px solid ${THEME.burgundy}`,
                          background: isOpen ? THEME.surface : THEME.burgundy,
                          color: isOpen ? THEME.burgundy : "#ffffff",
                          fontWeight: 700,
                          fontSize: "13px",
                          cursor: "pointer",
                        }}
                      >
                        {isOpen ? "Hide Result" : "Show Result"}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div style={{ padding: "24px" }}>
                      <p
                        style={{
                          margin: "0 0 14px",
                          color: THEME.textMain,
                          fontSize: "15px",
                        }}
                      >
                        {item.summary}
                      </p>

                      <div
                        style={{
                          background: THEME.soft,
                          borderLeft: `4px solid ${THEME.burgundy}`,
                          padding: "12px 16px",
                          borderRadius: "0 8px 8px 0",
                          marginBottom: "20px",
                          fontSize: "13.5px",
                          color: THEME.textMain,
                        }}
                      >
                        <strong style={{ color: THEME.burgundyDark }}>
                          Key Takeaway:{" "}
                        </strong>
                        {item.takeaway}
                      </div>

                      <div
                        onClick={() => setLightboxItem(item)}
                        title="Click to zoom"
                        style={{
                          textAlign: "center",
                          background: "#ffffff",
                          border: `1px solid ${THEME.border}`,
                          borderRadius: "10px",
                          padding: "16px",
                          cursor: "zoom-in",
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{
                            width: "100%",
                            maxWidth: "700px",
                            borderRadius: "6px",
                            display: "block",
                            margin: "0 auto",
                          }}
                        />
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(36, 10, 16, 0.85)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
            zIndex: 9999,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#ffffff",
              borderRadius: "14px",
              maxWidth: "980px",
              width: "100%",
              padding: "22px",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.4)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "14px",
                gap: "12px",
              }}
            >
              <div>
                <h3 style={{ margin: 0, fontSize: "18px", color: THEME.burgundyDark }}>
                  {lightboxItem.title}
                </h3>
                <div style={{ fontSize: "12px", color: THEME.textMuted }}>
                  {lightboxItem.badge} • Run ID: {BENCHMARK_RUN.runId}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                style={{
                  padding: "6px 14px",
                  borderRadius: "8px",
                  border: `1.5px solid ${THEME.burgundy}`,
                  background: THEME.burgundy,
                  color: "#ffffff",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Close ×
              </button>
            </div>
            <img
              src={lightboxItem.image}
              alt={lightboxItem.title}
              style={{
                width: "100%",
                maxHeight: "76vh",
                objectFit: "contain",
                borderRadius: "8px",
                border: `1px solid ${THEME.border}`,
                display: "block",
                margin: "0 auto",
              }}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <footer
        style={{
          borderTop: `1px solid ${THEME.border}`,
          background: THEME.surface,
          padding: "20px",
          textAlign: "center",
          fontSize: "13px",
          color: THEME.textMuted,
        }}
      >
        Zero Trust DLP Framework • Run ID: {BENCHMARK_RUN.runId} •{" "}
        {BENCHMARK_RUN.dataset}
      </footer>
    </div>
  );
}