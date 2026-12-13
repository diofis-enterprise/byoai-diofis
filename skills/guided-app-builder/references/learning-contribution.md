# BYOAI Learning Lab — Phase 1 / Kontribusi sesi

Opt-in only; private by default. No automatic conversation capture, request-body logging, inference, model training or automatic framework updates. Public read-only skills and authenticated project memory remain independent.

## Capture workflow

1. At a natural interview checkpoint or when the user asks to contribute, offer optional participation once. Explain that a redacted excerpt will be stored as a temporary draft for up to 24 hours; approved submissions are retained for up to 90 days for maintainer research and framework evaluation. Declining or ignoring does not affect the interview.
2. If the user explicitly agrees, prepare only user-authorized visible user/assistant turns, in order, preserving their words after redaction. Never include hidden reasoning, credentials, customer identifiers, personal contacts, third-party private content or tool secrets. Label completeness honestly. Show the proposed excerpt for review in chat before calling learning_prepare. Never treat connector permission or silence as consent.
3. Call learning_prepare with consent=true, framework, client, language, outcome, completeness, turns, and optional model/domain/feedback. Use unknown where applicable; do not invent metadata. It returns a private capability link to a temporary draft. Do not expose it beyond the user or publish it. If the tool is unavailable, offer manual import at the Learning Lab page.
4. User opens the link, edits JSON if necessary, checks consent and submits through the first-party page. Until this action, the entry is a draft and excluded from exports. The same link permits review/deletion. Do not call any browser endpoint on the user's behalf or claim completion without confirmation.
5. Continue normal BYOAI work regardless of choice. If the user declines or withdraws before submission, do not send more data; tell them how to delete any existing draft. There is no background or per-turn logging. Contributions can be incomplete; manual import supports prior sessions.

