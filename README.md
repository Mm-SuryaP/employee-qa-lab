# EmployeeHub — QA Bug Hunting Lab

A static **Employee Data Management** web app intentionally seeded with **60 documented bugs** (20 UI, 20 Validation/Functional, and 20 Spelling/Typo errors) for QA practice and interviews.

## Files Included
- `index.html` — Main static web application (relative paths, no build step required)
- `styles.css` — Styling including intentional UI/responsive defects
- `app.js` — Static employee dataset & client-side CRUD logic with intentional validation/functional defects
- `.nojekyll` — Ensures GitHub Pages serves files directly without Jekyll processing
- `BUG_SHEET.md` — Full answer key & bug sheet in Markdown (60 bugs)
- `bug_sheet.csv` — Importable spreadsheet version for Excel, Google Sheets, or Jira

> **Note:** Remove `BUG_SHEET.md` and `bug_sheet.csv` from your public repository if you don't want candidates/testers to find the answer key on GitHub.

## Deploy to GitHub Pages (2 minutes)
1. Create a new repository on GitHub (e.g., `employee-qa-lab`).
2. Push this folder's contents to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial QA employee app with 60 seeded bugs"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In your GitHub repo, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose Branch: `main`, Folder: `/ (root)`, then click **Save**.
6. Wait ~1 minute; your app will be live at:
   `https://<your-username>.github.io/<your-repo>/`
