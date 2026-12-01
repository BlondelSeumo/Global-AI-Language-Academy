# Global AI Language Academy v0.1
Local React + TypeScript + Vite prototype. No API keys or hosting required.

## Windows installation
1. Stop Vite with Ctrl+C. Commit your existing starter project in GitHub Desktop (exclude node_modules). Keep a backup of your README and configuration.
2. Extract the ZIP contents directly into C:\Development\Global-AI-Language-Academy, allowing replacement of the included starter files. Do not delete .git. This package contains no .git directory. Existing starter files not replaced may remain harmlessly; tsconfig.json includes src only, so remove unused starter source files if they cause type errors.
3. In PowerShell in that folder run `npm.cmd install` then `npm.cmd run dev`. Open the URL printed by Vite (normally http://localhost:5173/).
4. In another terminal run `npm.cmd run build` to check TypeScript and production build. `npm.cmd run preview` serves the build locally.
5. Review changes in GitHub Desktop and commit when satisfied. Do not commit node_modules or dist.

## Features and limitations
English/French interface and three A1 sample lessons per target language. Twelve language preferences and six CEFR levels; other courses are explicitly unavailable. Translation pairs are English/French only, regardless of native preference. Flashcards, grammar, listening, speaking, three-question assessment, local completion and best scores, light/dark mode, rule-based tutor. No live AI, accounts, cloud sync or certified assessment. Speech synthesis depends on installed browser voices; recognition may require microphone permission and an online browser service. No audio is stored by this application. LocalStorage is specific to browser and origin; clearing it removes progress. No personal student data should be entered in this prototype.

## Structure
src/curriculum.ts: typed curriculum and language catalog; src/services.ts: storage and browser speech adapters; src/App.tsx: UI and learning state; src/styles.css: responsive theme; src/main.tsx: entry point. Vite relative base supports static deployment later. No deployment configured.

## Manual acceptance checks
Select French interface, toggle theme, select English A1, complete lesson, flip flashcards, answer grammar, play listening, try microphone or typed fallback, submit assessment, reload and verify progress, select German and verify coming-soon message, test narrow browser width. Check production build before committing.
