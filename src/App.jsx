import { useState } from "react";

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

const HIGHLIGHTS = [
  { label: "Dataset", value: "CERT Insider Threat" },
  { label: "Baseline", value: "Static RBAC" },
  { label: "Proposed Model", value: "Zero Trust DLP" },
  { label: "Evaluation", value: "Unified Metrics" },
];

const METHODOLOGY = [
  {
    step: "01",
    title: "RBAC Baseline",
    desc: "Evaluates static role-based access controls that grant or deny permissions solely from assigned roles without adapting to live session anomalies.",
  },
  {
    step: "02",
    title: "Zero Trust DLP",
    desc: "Continuously scores identity context, behavioral signals, and data movement risk to enforce dynamic, least-privilege controls.",
  },
  {
    step: "03",
    title: "Unified Benchmark",
    desc: "Compares both pipelines under identical dataset splits and logging rules using reproducible charts and classification metrics.",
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
  textMuted: "#3b252b",
};

export default function App() {
  const [openCards, setOpenCards] = useState({
    "confusion-matrix": true,
    "f1-fpr": true,
    "risk-dist": true,
  });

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
        lineHeight: 1.6,
      }}
    >
      {/* Top Executive Hero Banner */}
      <header
        style={{
          background: `linear-gradient(135deg, ${THEME.burgundyDark} 0%, ${THEME.burgundy} 65%, ${THEME.burgundyLight} 100%)`,
          color: "#ffffff",
          padding: "56px 24px 68px",
        }}
      >
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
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
              marginBottom: "18px",
            }}
          >
            Research Prototype • Cloud Security
          </div>

          <h1
            style={{
              margin: "0 0 12px",
              fontSize: "clamp(28px, 4vw, 40px)",
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
            }}
          >
            Zero Trust DLP Framework
          </h1>

          <p
            style={{
              margin: 0,
              maxWidth: "700px",
              fontSize: "16px",
              color: "rgba(255, 255, 255, 0.92)",
            }}
          >
            An interactive evaluation dashboard comparing traditional Role-Based
            Access Control (RBAC) against a continuous, machine-learning-driven
            Zero Trust Data Loss Prevention model on the CERT insider threat
            dataset.
          </p>
        </div>
      </header>

      {/* Main Content Container */}
      <main
        style={{
          maxWidth: "1000px",
          margin: "-34px auto 0",
          padding: "0 20px 64px",
        }}
      >
        {/* KPI / Quick Overview Strip */}
        <section
          aria-label="Project Highlights"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "14px",
            marginBottom: "36px",
          }}
        >
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              style={{
                background: THEME.surface,
                border: `1px solid ${THEME.border}`,
                borderRadius: "12px",
                padding: "16px 20px",
                boxShadow: "0 8px 24px rgba(78, 18, 32, 0.06)",
              }}
            >
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  color: THEME.textMuted,
                  marginBottom: "4px",
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: THEME.burgundyDark,
                }}
              >
                {item.value}
              </div>
            </div>
          ))}
        </section>

        {/* How We Built the Comparison */}
        <section style={{ marginBottom: "40px" }}>
          <div style={{ marginBottom: "18px" }}>
            <h2
              style={{
                margin: "0 0 6px",
                fontSize: "24px",
                fontWeight: 800,
                color: THEME.burgundyDark,
              }}
            >
              How We Built the Comparison
            </h2>
            <p style={{ margin: 0, fontSize: "14px", color: THEME.textMuted }}>
              Both security approaches were tested under consistent splits and
              evaluation criteria to guarantee a fair benchmark.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "16px",
            }}
          >
            {METHODOLOGY.map((item) => (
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
                    fontSize: "13px",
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
                <p
                  style={{
                    margin: 0,
                    fontSize: "14px",
                    color: THEME.textMuted,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Results Header + Toggle All */}
        <section>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              marginBottom: "18px",
            }}
          >
            <div>
              <h2
                style={{
                  margin: "0 0 4px",
                  fontSize: "24px",
                  fontWeight: 800,
                  color: THEME.burgundyDark,
                }}
              >
                Evaluation Results &amp; Charts
              </h2>
              <p style={{ margin: 0, fontSize: "14px", color: THEME.textMuted }}>
                Select <strong>Show Result</strong> on any card to inspect the
                exported figure and its interpretation.
              </p>
            </div>

            <button
              type="button"
              onClick={toggleAll}
              style={{
                padding: "10px 18px",
                borderRadius: "8px",
                border: `1.5px solid ${THEME.burgundy}`,
                background: THEME.surface,
                color: THEME.burgundy,
                fontWeight: 700,
                fontSize: "13px",
                cursor: "pointer",
                transition: "all 0.15s ease",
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
                    transition: "box-shadow 0.2s ease",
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
                        style={{
                          textAlign: "center",
                          background: "#ffffff",
                          border: `1px solid ${THEME.border}`,
                          borderRadius: "10px",
                          padding: "16px",
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{
                            width: "100%",
                            maxWidth: "660px",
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
        Zero Trust DLP Framework • Simulation &amp; Evaluation Dashboard
      </footer>
    </div>
  );
}