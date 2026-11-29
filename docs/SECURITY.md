# Security & Privacy Guidelines

1. **Zero Secret Leakage:**
   - Server-side environment variables for all provider keys (`CPCB_API_KEY`, `OPENAQ_API_KEY`, `AI_API_KEY`, `JWT_SECRET`).
   - Mobile and Web frontend clients never bundle private service role credentials.
2. **Input Sanitization & Injection Prevention:**
   - Parameterized SQL queries for all database interactions.
   - Strict schema validation for user incident reports and chat prompts.
   - Image payload validation (MIME-type checks, size limit $\le 5\text{MB}$, metadata stripping).
3. **Privacy-Preserving Geolocation:**
   - User live coordinates are processed ephemerally on the client or in-flight for nearby queries.
   - Community report coordinates can be intentionally fuzzed to 2 decimal places ($\approx 1\text{km}$ resolution) if user opts into location obfuscation.
4. **Rate Limiting & Abuse Prevention:**
   - Per-IP rate limiting on `/api/v1/assistant/chat` (e.g. 30 requests/minute) and `/api/v1/reports` (e.g. 5 submissions/hour).
