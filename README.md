# Global AI Language Academy v0.2.0
Local React / TypeScript / Vite application. No paid APIs. Upgrade from v0.1 by committing your existing files, stopping Vite, extracting this ZIP into the repository root (preserve .git), then running `npm.cmd install`, `npm.cmd run build`, `npm.cmd run dev`. Open http://localhost:5173. Existing browser data uses the same gala-v01 key and original lesson IDs are preserved. Use the same browser and origin.

## Scope
126 A1 starter units (120 new thematic phrasebook units plus six original lessons), 504 vocabulary entries across 12 languages. New phrasebook translations support all 12 native-language selections; original lessons and quiz prompts use English/French. Higher CEFR levels are placeholders. Phrasebook exercises are meaning recognition, not full grammar instruction. Student name, daily lesson completion goals, streaks, achievements, seven-day activity chart and printable informal completion certificate (all target lessons completed and best assessment >=80%). Tutor remains rule-based. Browser speech may require internet and installed voices. No accredited certificate, placement test or real AI. Content is draft and needs native-speaker review.

## Acceptance checks
Run build; open all 12 languages at A1; check original progress persists; finish a new lesson and verify goal/streak; change native language and flip a new flashcard; complete assessment; verify scores after reload; test speech and typed fallback; switch theme/interface; check mobile layout; confirm higher levels show unavailable; test certificate after completing course and scoring >=80%. Commit only after validation. Do not commit node_modules, dist or secrets.

## Validation
Curriculum and service modules compiled with standalone TypeScript and data assertions passed. Full React build and browser testing require npm dependencies and must be performed locally.
