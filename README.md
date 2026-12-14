# Arcane Clash

## Run it
    npm install
    npm run dev        # http://localhost:3000

## Folders
    public/assets/      your drawings (see docs/ART_LIST.md)
    src/app/            Next.js pages and pixel CSS
    src/components/     ui/ (buttons, bars), arena/, screens/
    src/game/data/      magic, weapons, battlefields, statuses
    src/game/engine/    one function per file: the rules
    src/game/ai/        opponent decisions
    src/game/storage/   save and load (browser for now)
    scripts/            art list generator, battle simulator

## Status
Working: character generation, turn-based combat, mana, cooldowns, status effects,
rule-based opponent, keyword-based Creative Action, browser save.

Not built yet: Supabase (accounts, database, RLS, history, profiles), LLM opponent and judge,
API routes and rate limits, surrender, Vercel deployment.
Because the engine runs in the browser today, players could cheat; it moves to the server
with the API routes. Tailwind is configured but the pixel styling is plain CSS.
