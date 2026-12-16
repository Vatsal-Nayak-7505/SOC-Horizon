# Learn SOC Horizon in VS Code

Use **Ctrl+P** to open a file, **Ctrl+F** to find a function and **Alt+Z** to wrap long HTML strings. Use **Ctrl+Shift+V** to preview this guide. Work in Demo data while learning.

## 1. Follow the first page load

Open index.html. Find the empty main element and the script below it. Now go to the last three lines of app.js.

- `read()` loads a workspace or creates the initial data.
- `save()` writes JSON to browser storage.
- `render()` builds the HTML shown in the navigation bar and main area.

Change the slogan in the horizon constant in app.js, save with Ctrl+S and refresh the browser. Undo the change. Try changing --cyan in brand.css and observe the active navigation underline.

## 2. Trace one record

Find examples() and then record(id). The first demo company is Aegis Cyber. In the browser, press F12 and open Console. In a fresh demo, run these expressions one at a time.

```js
record(1).company
record(1).req.map(index => skills[index])
gaps(record(1)).map(index => skills[index])
parts(record(1))
score(record(1))
```

The array req contains skill indices. The first eight skills are baseline strengths. Index 8 means Practical SIEM. The ok array stores confirmed availability checks. Keep array order stable because old backups use these numbers.

## 3. Calculate the score by hand

Open parts(r) in app.js. Here r stands for one record. For a fresh Aegis Cyber demo record, the calculation is as follows.

| Component | Earned | Maximum | Reason |
| --- | ---: | ---: | --- |
| Role and location | 10 | 10 | SOC L1 and Ahmedabad |
| Eligibility | 10 | 10 | Undergraduate eligibility marked Yes |
| Skills | 25 | 30 | Five of six tagged requirements covered |
| Timing | 15 | 15 | January 2027 and six months |
| Terms | 15 | 15 | ₹15,000, PPO and mid-sized employer |
| Availability | 16 | 20 | Working hours remain unresolved |
| **Total** | **91** | **100** | |

In **Skill gaps**, check **Practical SIEM** in the demo. Return to Dashboard. The score should rise from 91 to 96. Undo the check. In your personal tracker, mark a skill only when you can demonstrate it.

A score alone cannot verify a role. Read active(), verified(), ranked() and strong(). The dashboard shows the top five verified active entries. Its strong-match counter separately requires 80 or more.

## 4. Debug a form

1. Open the browser developer tools, select Sources, open app.js and put a breakpoint inside calculate().
2. Click Add opportunity. Inspect the draft record and resume execution. Change a field and observe the new value. Remove the breakpoint.
3. Follow edit(), draft(), calculate() and submit() in VS Code. Notice how previewing the score differs from saving the record.
4. Add a fictional pending company named Practice One. Try saving the same company, role and city again. Expect a duplicate warning. Change its deadline to yesterday and check the Excluded filter.

## 5. Understand storage

In developer tools, inspect Application → Local Storage. ceDemo and ceReal hold separate JSON objects. ceMode selects the workspace and socTheme remembers the colour scheme. Open My tracker, then return to the demo. Your fictional record should still be there.

## 6. Make a small independent improvement

Add a count of active pending listings to the dashboard. Start by trying this expression in the browser console.

```js
ranked().filter(item => !verified(item)).length
```

Expect 3 in the untouched demo. Display the result near Strongest matches, create a fourth pending record and check that the counter changes. Run the automated checks again and document your change in your own words.

## 7. Explain the project in an interview

Practise explaining why someone can score highly and still have no rank, what happens when the browser data is cleared and why a manually entered verification flag cannot prove a listing is legitimate. Describe which parts you personally implemented, tested or modified and where you used AI assistance.
