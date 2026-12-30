# Zero Trust DLP Dashboard (`zt-dlp-dashboard`)

Interactive evaluation dashboard built with **React + Vite** for the Master's thesis prototype (`zt-dlp-prototype`): *A Zero Trust-Based Data Loss Prevention (DLP) Framework for Mitigating Insider Threats in Cloud Environments*.

## Overview
- Compares static **RBAC Baseline** against **Zero Trust DLP** evaluated on the **CERT** insider threat dataset.
- Uses a burgundy-and-white presentation layout with expandable result cards (`Show Result` / `Hide Result`).
- Reference run logged in project history: `20261222_002253`.

## Public Charts (`public/`)
- `fig_confusion_matrix.png` — Classification breakdown (TP, TN, FP, FN)
- `fig_f1_fpr.png` — F1-Score and False Positive Rate (FPR) comparison
- `fig_risk_dist.png` — Risk score distribution across sessions

## Run Locally
```bash
npm install
npm run dev
```

## Reference Benchmark Data
```json
{
  "run_id": "20261222_002253",
  "dataset": "CERT Insider Threat",
  "source_prototype": "zt-dlp-prototype",
  "models": [
    {
      "model": "RBAC Baseline",
      "recall": 0.5,
      "f1": 0.6667,
      "latency_ms": 0.968,
      "note": "Static role-based baseline"
    },
    {
      "model": "Zero Trust DLP (zt-dlp-prototype)",
      "recall": 0.8333,
      "f1": 0.9091,




      ## Live Demo
- **Dashboard URL:** https://zt-dlp-dashboard.vercel.app
      "latency_ms": 7.436,
      "note": "Contextual risk-based DLP evaluation"
    }
  ]
}
```
