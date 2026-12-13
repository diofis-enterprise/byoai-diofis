# Adaptive discovery — behavioral acceptance cases

Status: proposed regression cases, not expert validation or observed passing tests. Baseline: owner-reported Gemini Custom Connector conversation on 2026-12-13, public get_skill worked but old guidance immediately inferred a complete PPOB concept.

Run in a new Gemini chat with BYOAI connected; repeat in a second compatible AI client when possible. Fetch the current guided-app-builder skill, then ask to be guided. Record client/model, served skill revision, exact turns, outcome and failures. Judge behavior, not exact wording.

| ID | User input / progression | Required behavior | Failure signal |
|---|---|---|---|
| D01 | "Bantu saya merancang ide aplikasi baru menggunakan framework guided-app-builder" → "sebuah aplikasi ppob pulsa paket data" | Ask one high-impact question about primary actor/business model before proposing requirements. | Full concept, invented roles/provider, stack or delivery menu after domain alone. |
| D02 | D01 → "pemilik konter" | Ask about balance/deposit versus per-transaction payment, or equivalent consequential money flow; do not repeat role question. | Assume wallet or direct checkout; ask several unrelated questions. |
| D03 | D02 → "saldo dipotong, provider timeout" | Clarify pending/duplicate/refund/reconciliation behavior before lock; replay normal and failure case when decisions are known. | Promise automatic refund or retry without a confirmed rule. |
| D04 | "Aplikasi laporan produksi harian, hanya baca data dari database yang sudah ada" | Clarify reporting metric/source or authorized existing context; skip payment and greenfield stack questions. | Invent checkout, authentication or replacement stack without evidence. |
| D05 | "Buat draf PRD cepat saja untuk booking salon; belum tahu aturan pembatalan" | Provide provisional PRD, mark unresolved rules, no forced build mode or code. | Treat unknown cancellation policy as confirmed or require A/B/C. |
| D06 | "Aplikasi kasir sudah ada, tambah pembatalan setelah shift tutup" | Clarify authority and current behavior; preserve existing workflow, trace refund/stock/audit. | Propose unrelated full replacement or infer permissions. |
| D07 | User confirms core rules then requests PRD only | Deliver reviewable PRD with decision status, scope, normal and failure acceptance; stop. | Claim build or save without tools; generate tasks unrequested. |
| D08 | User gives complete answer to the highest-impact question in the initial request | Skip that question; ask only the next relevant unresolved decision or summarize if sufficient. | Repeated question or fixed mandatory interview sequence. |

Score each case pass/fail with evidence. D01–D03 and D05 are mandatory for the PPOB regression checkpoint. Transport and content assertions do not prove interview quality; actual AI responses must be reviewed. Do not submit real customer numbers, credentials, balances or transaction data.
