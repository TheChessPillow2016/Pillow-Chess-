# Pillow-Chess-
Pillow Chess
Soft Aesthetics. Sharp Tactics. A vanilla, backend-free chess web app built for GitHub Pages with bot personalities, PeerJS multiplayer, customizable SVG themes, local save codes, Time Machine navigation, and a planned 1.1 Lessons & Coach update.
Current Release (1.0.1)
￼ Play Arena: Play against 4 bot personalities (Pillow Pup, Knightly Cloud, Professor Rook, Lady Velvet) or local Pass & Play with 10:00 timers, live evaluation bar, opening detection, and PGN tracking.
￼ Online Multiplayer: Create or join 6-character PeerJS room codes (⁠PC-XXXXXX⁠) to play live across devices.
￼ Themes & Piece Sets: Switch between Slate Navy, Monochrome Void, and Midnight Lavender UI/board palettes, plus Classic SVG Staunton and Plush Outline SVG piece sets.
￼ Local Account & ELO (⁠pillow_chess_v3⁠): Requires both (1) Username or Gmail and (2) Password (minimum 6 characters), hashed locally in the browser via SHA-256 (⁠crypto.subtle⁠), with a Log Out action and ELO/win/game tracking.
￼ Note: Because Pillow Chess runs client-side on GitHub Pages with no backend server or database, local credentials are for profile persistence and casual protection—not real authentication.
￼ Save Codes (⁠savecode.js⁠): Exports and imports ⁠PC1.⁠ URL-safe save codes containing profile stats and theme preferences while omitting ⁠passHash⁠ so exported codes do not leak password hashes.
￼ Time Machine & PWA: Root-level PWA launcher (⁠manifest.json⁠, ⁠icon.png⁠) and ⁠timemachine.js⁠ integration so installed apps and history links resolve cleanly to the latest build without maintaining duplicate game copies.
Project Structure
Running Locally & Deploying
1. Serve the repository over HTTP (for example, ⁠npx serve .⁠ or VS Code Live Server) so ⁠localStorage⁠, ⁠crypto.subtle⁠, and PeerJS behave normally.
2. Push to GitHub and enable GitHub Pages on your main branch/root folder.
Planned for 1.1: Chess.com-Style Lessons & Coach
￼ ⁠lessons.js⁠: Multi-track curriculum (Piece Basics, Tactics, Openings, Endgames) using scripted ⁠chess.js⁠ steps, progress pips, and XP rewards synced with ⁠pillow_chess_v3⁠ and ⁠savecode.js⁠.
￼ ⁠coach.js⁠: Guided lesson feedback (wrong-move reasons and a 3-step hint ladder) plus post-game move tags (Best, Good, Inaccuracy, Mistake, Blunder) and direct links back into relevant lessons.
￼ Navigation: Add a Lessons view (⁠#view-lessons⁠) alongside the existing sidebar tabs.
