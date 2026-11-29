# SkillBridge 2.0 – Smart Career Navigator

A responsive, local-first educational career-planning web application using **HTML, CSS and vanilla JavaScript**.

## Problem
Students may have difficulty identifying suitable ICT career paths, understanding gaps in their knowledge and turning those gaps into actionable learning steps.

## Implemented features
1. **Interest discovery** – multi-select interests matched to four sample career paths by transparent, predefined weights.
2. **Skill self-assessment** – rate skills from 0–4, compare against sample role targets and estimate skill-match percentage.
3. **Career comparison** – compare all four paths using self-rated data (unrated skills count as zero).
4. **Prioritized learning roadmap** – practice steps ordered by skill gap with completion tracking.
5. **Mini quizzes** – three original knowledge questions per role, immediate feedback and local result history (last attempt per role).
6. **Learning dashboard** – roadmap progress, last quiz, days with saved activity, weekly session goal, manually logged sessions.
7. **Printable report** – Print / Save PDF using your browser's print dialog.
8. **Browser persistence** – localStorage; no accounts, no server.

## Run
Unzip and double-click `index.html`, or use VS Code Live Server. No packages, setup, API key or internet required.

## Known limitations
- This is **not** AI-powered career counselling, an official career test, job-market forecasting or verified skills assessment.
- All four career profiles and knowledge questions are illustrative; scores depend on self-report, not objective competency.
- Data is saved in the current browser only. Clearing browser data may remove it; other devices won't sync.
- Weekly sessions are **manually logged**, and activity days are browser-local.
- Report uses browser print, where the user chooses **Save as PDF**.

## Suggested manual tests
- Select interests → find suggestions → switch to suggested career.
- Change sliders → Analyze → refresh → saved ratings and roadmap return.
- Compare careers, including ones not yet rated.
- Finish a roadmap step and verify saved checkbox.
- Take one mini quiz, check score and explanations; change career.
- Set weekly goal, log a session, refresh and check the count.
- Use Print / Save PDF and inspect print preview.
- Test on a narrow/mobile screen and by keyboard.

## Student portfolio description
**Problem:** ICT students need actionable direction when choosing a specialization. **Contribution:** built an interactive web app with interest-based rule scoring, role comparisons, skill assessments, guided practice steps, quizzes and self-tracking dashboard. **Tools:** HTML, CSS, JavaScript, localStorage.
