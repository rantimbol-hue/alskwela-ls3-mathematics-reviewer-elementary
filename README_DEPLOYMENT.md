# ALSKwela A&E 2027 — Elementary LS3 Mathematics

Bank 1.0.3 updates LS3M-ELEM-083, LS3M-ELEM-025. New attempts use the approved curriculum alignment. Saved attempts retain their original questions and scoring. Original authoring statistics describe the source draft. See bank/manifest.json for the current version and checksum.

Bank 1.1.0 adds approved Set D (LS3M-ELEM-091 through LS3M-ELEM-120). Its 30 items cover 30 of 48 competencies with 12 illustrations. Sets A–C and saved trials are preserved. The offline installer checks Set D before activation.

## Illustrated reviewer v4.2.0

Existing users can reopen the installed reviewer online or refresh its home screen once. Look for **Mathematics reviewer v4.2.0** and the offline confirmation. Keep the same browser and site data to preserve saved practice. If an older screen persists, open [the update checker](./verify-update-v3.html) online, select **Check and activate**, then open the reviewer.

This release checks for app updates on launch and reconnect. Use **Check for updates** on the home screen to check manually. If **Reload reviewer** appears, select it to open the installed update. During a quiz, finish or use **Save & exit** first. The separate question-bank button checks for additional sets.

For future app releases, use a fresh cache name in sw.js and keep VERSION, the index.html appVersion and display labels, the version header in bank/stimulus-figures.js, report-v3-check.json and verify-update-v3.html in sync. The worker checks both the page and illustration versions before replacing the offline copy. Test an upgrade with saved progress and reopen offline before rollout.

**Full app name:** Elementary ALS A&E Reviewer LS 3 - Mathematics  
**Home Screen label:** Elem A&E LS3 Math  
**Project status:** independent practice-reviewer draft, not an official 2027 A&E test.

## Deploy to GitHub Pages
1. Create a new repository: `alskwela-ls3-mathematics-reviewer-elementary`.
2. Extract this ZIP; upload its **contents**, not the ZIP itself, directly to the repository root.
3. On GitHub, open Settings > Pages > Deploy from a branch: `main`, `/(root)`.
4. Open the resulting HTTPS site in Android Chrome while online; verify offline files saved.
5. Install using Chrome's Install app / Add to Home screen option where available.
6. Launch the installed reviewer in airplane mode and complete a 30-question test; verify feedback and PDF export.
7. Add the published HTTPS link to ALSKwela using Open Link.

**Important:** The first visit needs an internet connection to cache resources. Offline storage is local to the phone and browser; uninstalling or clearing browser data may erase unfinished trials. No learner answers are sent to a server.

## Quality and accessibility
- Fixed Sets A, B, C and D each have 30 questions, with 14 Number/Algebra, 11 Geometry, 5 Data/Probability and 9/15/6 difficulty targets.
- Balanced random trial selects 30 different competencies at most once per trial, when feasible. Each question is self-contained and can appear in any order.
- Learners see encouraging correct/incorrect feedback, then Taglish worked computation.
- Direct PDF uses simplified ASCII math symbols for portability (`^2`, `x`, `PHP`); browser **Print > Save as PDF** preserves the original Unicode symbols.
- Questions require academic validation and pilot testing. Trial difficulty is provisional.
