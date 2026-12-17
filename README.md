# SOC Horizon

**An internship tracker for students pursuing SOC Analyst L1 and incident response roles in Gujarat.**

SOC Horizon helps answer two questions before applying. Which openings fit my college schedule, and which skill would improve my fit for a specific role? The dashboard connects each opportunity to a score, a list of missing skills and the next application step.

[Scoring guide](SOC-Horizon/README.md#how-scoring-works) · [Learning guide](SOC-Horizon/LEARN.md) · [Application code](SOC-Horizon/app.js)

## Try it locally

From the repository root, run the following commands with Python 3 installed.

```sh
cd SOC-Horizon
python -m http.server 8000 --bind 127.0.0.1
```

Open [SOC Horizon](http://127.0.0.1:8000/). Use `py` on Windows or `python3` on macOS and Linux if needed. Python only serves the static files.

## See what changes a score

1. In the fresh demo, find **Aegis Cyber** on the dashboard. This fictional internship starts at **91/100**.
2. Open **Skill gaps**, select **Practical SIEM**, then return to **Dashboard**. The score rises to **96/100**.
3. Check the remaining gap. The working hours still need confirmation, so the next step is to ask whether the schedule fits college commitments.

Clear the checkbox to undo the experiment. Choose **Demo data → Open my tracker** to work with your own listings.

## How it works

| Workflow | What the tracker does |
| --- | --- |
| Review openings | Save a listing and its source, record verification and compare two to four roles side by side. |
| Rank opportunities | Allocate 30 points to skills, 20 to availability, 15 each to timing and terms, and 10 each to role/location and eligibility. |
| Plan practice | Connect missing skills to the openings that require them. |
| Follow up | Track application stages, responses and follow-up dates against a weekly goal. |

The weights reflect a Gujarat-based undergraduate seeking a January or February 2027 start. A high score measures fit with those preferences. Verify the employer and terms separately.

## Implementation and checks

The interface uses HTML, CSS and JavaScript. Browser local storage keeps demo and personal records separate. Export a backup before clearing browser data or changing devices.

With Node.js installed, run `node tests/check.cjs` from the application folder to check scoring, listing filters and workspace separation.

## My role and learning

I’m **Vatsal Nayak**, the student developer behind SOC Horizon. I translated my internship criteria into scoring rules and used fictional listings to test how a change in one skill affects the ranking. That exercise helped me separate a technical gap I can practise from a scheduling question only an employer can answer.
