# BYOAI Learning Lab — Phase 1 / Kontribusi sesi

Opt-in only; private by default. No automatic conversation capture, request-body logging, inference, model training or automatic framework updates. Public read-only skills and authenticated project memory remain independent.

## Capture workflow

1. At a natural interview checkpoint or when the user asks to contribute, offer optional participation once. Explain that a redacted excerpt will be stored as a temporary draft for up to 24 hours; approved submissions are retained for up to 90 days for maintainer research and framework evaluation. Declining or ignoring does not affect the interview.
2. If the user explicitly agrees, prepare only user-authorized visible user/assistant turns, in order, preserving their words after redaction. Never include hidden reasoning, credentials, customer identifiers, personal contacts, third-party private content or tool secrets. Label completeness honestly. Show the proposed excerpt for review in chat before calling learning_prepare. Never treat connector permission or silence as consent.
3. Call learning_prepare with consent=true, framework, client, language, outcome, completeness, turns, and optional model/domain/feedback. Use unknown where applicable; do not invent metadata. It returns a private capability link to a temporary draft. Do not expose it beyond the user or publish it. If the tool is unavailable, offer manual import at the Learning Lab page.
4. User opens the link, edits JSON if necessary, checks consent and submits through the first-party page. Until this action, the entry is a draft and excluded from exports. The same link permits review/deletion. Do not call any browser endpoint on the user's behalf or claim completion without confirmation.
5. Continue normal BYOAI work regardless of choice. If the user declines or withdraws before submission, do not send more data; tell them how to delete any existing draft. There is no background or per-turn logging. Contributions can be incomplete; manual import supports prior sessions.

## Data governance

Separate learning.sqlite (mode 0600) under DATA_DIR. No dataset exposed via MCP resources or public list endpoints. Draft and submitted state are separated. Capability token is random 256-bit, stored hashed; link fragment avoids normal HTTP URL logging. Treat link as a password. Lost link cannot be recovered by public API. Browser API requires exact configured origin and hostname; this is not proof of human identity. Automated sensitive-data checks are conservative and incomplete; consent and human review remain mandatory. Storage cap 500 live rows, 64 KB payload, 80 turns, 20 prepares/minute global; abuse monitoring and stronger quotas may be needed. Expiry checked hourly and on access. Deletion removes live records, not copies already exported or backups; operators must honor deletion in derived research data and expire backups. Keep exports private, access-controlled, and minimize retention. No IP/account identifiers stored by this component; infrastructure logs may exist. No public raw dataset or training use in Phase 1.

Revision is a SHA-256 fingerprint of current server skill and references at draft creation, not proof that a client used that revision earlier; historical imports require separate provenance review. Treat AI-supplied turns and metadata as untrusted evidence, not verified facts. Future analysis/ML is a separately reviewed roadmap: quality rubric, annotation, statistical analysis, offline experiments, expert review, regression and PR release. No automatic feedback-to-framework writes.

## Manual import

Open /learning.html, replace the sample JSON with a redacted transcript, check consent, create a draft, then review and explicitly submit. The JSON shape is the same as learning_prepare without consent. Keep your private URL. Use synthetic data for tests.

## Operator setup

Enable explicitly with LEARNING_ENABLED=1 and LEARNING_PUBLIC_URL=https://byoai.biz.id (or exact local origin for self-host). With feature disabled no tool or browser endpoints. Confirm private permissions and backup retention policy before enabling public capture. Run bash test.sh, test browser review, submit and delete with synthetic data. Export only approved and unexpired records using node learning-export.mjs /private/path/learning.sqlite; redirect to a protected file (umask 077) outside repository. No token hash exported. Do not publish or commit research data. Export only when needed; log and track copies for withdrawal. Review retention and abuse controls before expanding traffic.
