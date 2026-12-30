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
