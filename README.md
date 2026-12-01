# Global AI Language Academy v0.4.0
Incremental curriculum pilot, not a complete A1 course. Four expanded introductions units (English, French, German, European Portuguese); 35 expressions each, four grammar guides, 10–15 grammar questions, four short dialogue drills, two reading passages, 35 model-based listening/writing/speaking prompts and a randomized 25-question mastery quiz. Native translations for these units cover those four languages; explicit fallback otherwise. Remaining units retain v0.3 starter depth. New expanded screens use English labels. Existing local storage key and IDs preserved; new German/Portuguese introduction IDs added. Prior completion does not imply mastery. Mastery tracks grammar and assessment best scores separately; other skills are practice only. Speaking expanded unit is self-practice with typed model comparison; browser microphone remains in starter modules. Tutor remains rule-based. No paid APIs or hosting. JSON content is a pilot and needs language educator review.

## Windows upgrade
1. Stop Vite with Ctrl+C. Export progress in Settings and back up/commit v0.3 source (including untracked files).
2. Extract this ZIP into a temporary folder, copy its contents into C:\Development\Global-AI-Language-Academy replacing matching files; retain .git.
3. Run `npm.cmd install`, `npm.cmd run build`, `npm.cmd run dev`. Use the same browser and http://localhost:5173 to retain local data.
4. Test English, French, German and Portuguese A1 first unit; select Assessment with first unit selected for expanded quiz, other units for legacy course quiz. Verify old completion, 80% mastery, retry, refresh, word library, audio and dark mode. Export progress again.

## Verification limits
Content structure checked locally; full React/Vite build and browser acceptance require installed npm dependencies on your PC. Browser speech depends on available voices and may use network services. No formal CEFR certification.

## Version 0.5
Preserves local storage key and previous lesson IDs. Daily goal options through 150. Adds expanded daily routines and café units and two A2 pilot units for English, French, German, European Portuguese and Modern Standard Arabic. Other languages retain A1 starter content. Expanded units use model comparison and randomized translation assessments; content is not educator-validated. Arabic audio selects a matching installed browser voice and reports missing voices or playback errors. No bundled Arabic audio, backend or live AI. Install an Arabic speech voice in Windows or try Edge if Chrome does not expose one. Export progress before upgrading. Run npm install, npm run dev; npm run build to validate locally. Full browser and production build not verified in packaging environment.
