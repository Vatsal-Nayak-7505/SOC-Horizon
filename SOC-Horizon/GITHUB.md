# Put SOC Horizon on your GitHub profile

Use the extracted project files. Keep real application backups, personal notes and credentials outside the project. The source includes Vatsal Nayak as creator. Review this before making the repository public.

## Option A — GitHub website

1. Sign in to GitHub and create an empty repository named SOC-Horizon. Choose the visibility you want. Skip auto-generated files because this folder already contains a README.
2. Choose the upload files option and drag the extracted folder contents, including tests. Check that index.html and README.md are at the repository root. Include .gitignore if your file manager shows it.
3. Review the file list and commit. For a public portfolio, open your GitHub profile and use Customize your pins to feature the repository.

## Option B — VS Code terminal with Git

Use this instead of Option A. First create the empty repository. In the extracted folder run the following commands in order. Confirm the remote URL matches your own repository. Stop if Git reports an existing repository or unexpected files.

```powershell
git init -b main
git add .gitignore README.md LEARN.md GITHUB.md index.html styles.css brand.css app.js shield.svg horizon.svg Inter.woff2 Inter-license.txt tests/check.cjs
git status
git diff --cached --stat
```

Review the staged files. Then publish when ready.

```powershell
git commit -m "Add SOC Horizon internship tracker and scoring tests"
git remote add origin https://github.com/Vatsal-Nayak-7505/SOC-Horizon.git
git push -u origin main
```

Use the Git sign-in prompt. Never put a token into a source file. If the destination already has commits, use a fresh empty repository or review its existing work before merging.

Suggested description — A browser-based SOC and incident response internship tracker with transparent fit scoring, skill gap analysis and application follow-ups.

Suggested topics — javascript, cybersecurity, internship-tracker, localstorage, career-development.
