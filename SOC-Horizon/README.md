<div align="center">
  <img src="./shield.svg" width="56" alt="">
  <h1>SOC Horizon</h1>
  <strong>Your Cybersecurity Career Intelligence Platform</strong>
  <p>Discover. Evaluate. Prepare. Succeed.</p>
  <img src="./horizon.svg" width="100%" alt="A cyan sunrise over the SOC Horizon skyline">
  <p>
    <a href="#quick-start">Quick start</a> ·
    <a href="#try-the-demo">Try the demo</a> ·
    <a href="#how-scoring-works">Scoring</a> ·
    <a href="./LEARN.md">Learning guide</a>
  </p>
</div>

**SOC Horizon** helps cybersecurity students decide which internships to pursue, what to practise and when to follow up. It brings **SOC Analyst L1** and **Incident Response** opportunities in Gujarat into one browser-based tracker.

I built SOC Horizon around a question I faced during my internship search. *If two roles look equally promising, which one fits my skills and college schedule?* The tracker makes those trade-offs visible by showing where each role earns points and which details still need confirmation.

## From job listing to follow-up

| Stage | What you can do |
| --- | --- |
| **Discover** | Open targeted job searches, add a listing manually and save its source for review. |
| **Evaluate** | Check eligibility and terms, then compare two to four opportunities side by side. |
| **Prepare** | See which required skills are missing from your profile and choose what to practise next. |
| **Track** | Record applications, interview stages, replies and follow-ups against a weekly goal. |

The dashboard highlights up to five active opportunities you have verified. A separate counter shows strong matches scoring **80/100 or higher**.

## Quick start

Open the folder containing `index.html` in VS Code. Select **Terminal → New Terminal** and start a local server with Python 3.

**Windows**

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

**macOS or Linux**

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open **[SOC Horizon at 127.0.0.1:8000](http://127.0.0.1:8000/)**. Keep the terminal open while using the app. Press **Ctrl+C** to stop the server.

Python only serves the files. You can also open `index.html` with the VS Code Live Server extension. No package installation, database or API key is required to run the app.

## Try the demo

The fictional **Aegis Cyber** listing shows how the tracker connects a skill gap to a specific opportunity.

1. In a fresh demo, find **Aegis Cyber** on the dashboard. Its fit score is **91/100**.
2. Open **Skill gaps** and select **Practical SIEM**.
3. Return to **Dashboard**. The score rises to **96/100** because the profile now covers all six tagged skills.
4. Clear the checkbox to reset the example. Choose **Demo data → Open my tracker** to start a separate personal workspace.

Why does the score stop at 96? The working hours still need confirmation. That gives the applicant a concrete question to ask before committing.

## How scoring works

The current weights reflect a Gujarat-based undergraduate looking for a January or February 2027 internship. The example below uses the original demo profile.

| Factor | What the tracker considers | Aegis Cyber | Maximum |
| --- | --- | ---: | ---: |
| Skills | Coverage of the listing’s required skills | 25 | 30 |
| Availability | Confirmed scheduling and college constraints | 16 | 20 |
| Timing | Start month and duration | 15 | 15 |
| Terms | Stipend, pre-placement offer (PPO) and company size | 15 | 15 |
| Role and location | Target role and preferred city | 10 | 10 |
| Eligibility | Whether the employer accepts undergraduates | 10 | 10 |
| **Total** | | **91** | **100** |

A fit score estimates how closely a listing matches the profile. It cannot predict selection or establish that a listing is genuine. Verify the employer, eligibility and any fees independently. The app leaves applications and recruiter messages to you.

## Data and privacy

SOC Horizon stores records in the browser’s `localStorage`. Demo and personal records stay separate. There is no account, backend or cloud sync.

> [!IMPORTANT]
> Export a JSON backup from **Settings & backups** before clearing browser data or changing browsers, hosts or ports. Restore replaces the selected workspace. Back it up first and only import files you trust.

Keep backups outside the repository. Records are stored as plain text, so avoid saving passwords, identity documents or confidential recruiter information.

## Inside the project

The front end uses **HTML, CSS and vanilla JavaScript**. The artwork and Inter font are bundled locally.

| Source | Responsibility |
| --- | --- |
| [index.html](./index.html) | Page structure and initial theme |
| [app.js](./app.js) | Scoring, filters, forms, navigation and browser storage |
| [styles.css](./styles.css) · [brand.css](./brand.css) | Responsive layouts, typography and light and dark themes |
| [shield.svg](./shield.svg) · [horizon.svg](./horizon.svg) | Brand mark and dashboard artwork |
| [Inter-license.txt](./Inter-license.txt) | SIL Open Font License for the bundled Inter font |
| [tests/check.cjs](./tests/check.cjs) | Automated checks using an in-memory browser substitute |

### Run the checks

With Node.js 20 or later installed, run this command from the project root.

```bash
node tests/check.cjs
```

Expected output is `All 16 checks passed.` For a hands-on walkthrough, follow [LEARN.md](./LEARN.md) to trace a record, calculate its score and debug a form in the browser.

---

**[Vatsal Nayak](https://www.linkedin.com/in/vatsal-nayak-021273331/)** · B.Sc. IT (Cybersecurity), Ganpat University  
Project design by Vatsal Nayak with AI-assisted development using ChatGPT.
