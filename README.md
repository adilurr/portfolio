# Adilur Rahman — Portfolio

Static personal portfolio and project case-study site for Adilur Rahman, showcasing ML, NLP, computer vision, and full-stack deployments.

- **Live Portfolio (GitHub Pages):** https://adilurr.github.io/portfolio/

---

## Architecture

```mermaid
flowchart LR
    HTML["index.html & project.html"] --> CSS["styles.css"]
    HTML --> JS["script.js (Project catalog + case studies + reveal/scroll)"]
    JS --> ASSETS["assets/ (Project screenshots & SVGs) + GFG.png, NP.png"]
```

*(Note: No custom GitHub Actions workflow exists in `.github/workflows/`; deployment uses GitHub's built-in `pages build and deployment` workflow.)*

---

## Run Locally (Verified Commands)

```powershell
python -m http.server 4173
```
- Visit `http://localhost:4173/` (verified HTTP `200`).

---

## Verification / Tests

No automated test suite is configured in this repository; JavaScript syntax was verified with:

```powershell
node --check script.js
```
- Exits `0` with no syntax errors.

---

## Screenshot

![Adilur Rahman Portfolio live site](docs/screenshot.png)

---

## Limitations & Missing Files

- **Missing `resume.pdf`:** `index.html` links to `resume.pdf`, which is not present in the repository.
- **No `LICENSE` or `.gitignore`:** Neither file currently exists in the repository root.
- **No automated tests or link checker:** HTML/CSS/JS behavior and external demo links are not covered by automated CI tests.
