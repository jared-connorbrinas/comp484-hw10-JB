# HW10 — Gengar Chrome DevTools
Independent copy of Project 2. Original gameplay is unchanged. Animated Gengar GIF supplied with Project 2; Pokémon belongs to its respective rights holders.

Run using VS Code Live Server or `python3 -m http.server 8000` from this folder and open http://localhost:8000. Internet is required for jQuery. Open Chrome DevTools (Cmd+Option+I on Mac). Enable all console levels including Verbose and clear filters before testing.

## Screenshot walkthrough
1. Click each of the six logging buttons and capture its output (expand the group).
2. Click 404, TypeError and Performance Violation separately. For violation enable Verbose; if absent, enable violation reporting in Console settings if offered, or enter `violation` in the filter after triggering. Chrome versions differ; capture actual browser output, not a simulated warning.
3. Use Default levels to isolate Info, Warnings and Errors (capture each). Restore all levels. Filter text `Gengar WARNING`; clear, then regex `/Gengar (INFO|WARNING)/`; clear. For source filtering use `url:debug.js` or the console sidebar source categories; clear and select User Messages in the sidebar. Capture each.
4. Reset, click Test Happiness Bug: 50 → 40. Capture. In Sources open debug.js, set a breakpoint on `pet_info.happiness = before - treatBonus;`. Reset and click Test Happiness Bug. Capture breakpoint and Scope. Add Watch expressions `before`, `treatBonus`, `pet_info.happiness`, `before + treatBonus`. Press Esc for Console drawer and evaluate `before + treatBonus`. Capture. Resume execution. In VS Code change subtraction to addition, save, reload, reset, click again: 50 → 60. Capture corrected source and result. Keep corrected code for submission.
5. Create a PDF with labeled screenshots and explanations, save under assets/, then push this folder to a NEW GitHub repository and submit its URL to Canvas.

The intentional bug is left unfixed for screenshot collection. Normal Treat still works. No screenshots or PDF have been fabricated.
