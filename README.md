# AI Fortune Master

AI Fortune Master is a simple static website for generating an entertainment-only BaZi-style fortune report.

No backend is required. Everything runs in the browser with HTML, CSS, and JavaScript.

Important disclaimer:

```text
本结果仅供娱乐与自我反思，不构成任何专业建议。
```

## Project Structure

```text
ai-fortune-master/
├── index.html
├── results.html
├── vercel.json
├── README.md
└── static/
    ├── script.js
    └── style.css
```

## How It Works

1. The user fills out the form on `index.html`.
2. JavaScript saves the form data in the browser with `sessionStorage`.
3. The user is sent to `results.html`.
4. JavaScript reads the saved data and generates the fortune report directly in the browser.

There is no Flask server, no database, and no real AI API call.

## Run Locally

Because this is now a static website, you can open it directly:

1. Open the project folder.
2. Double-click `index.html`.
3. Fill out the form.
4. Click `Generate my fortune`.

Optional local server method:

```powershell
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Create A GitHub Repository

1. Go to https://github.com.
2. Log in.
3. Click the `+` button in the top-right corner.
4. Click `New repository`.
5. Repository name: `ai-fortune-master`.
6. Choose `Public` if you want Vercel to access it easily.
7. Do not add a README on GitHub because this project already has one.
8. Click `Create repository`.

## Push This Code To GitHub

Open PowerShell in this project folder:

```powershell
cd "C:\Users\静\Documents\Codex\2026-06-23\i-want-to-build-a-simple"
```

Initialize Git:

```powershell
git init
```

Add all files:

```powershell
git add .
```

Commit:

```powershell
git commit -m "Convert app to static site"
```

Connect your local folder to your GitHub repository. Replace `YOUR-USERNAME` with your GitHub username:

```powershell
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/ai-fortune-master.git
git push -u origin main
```

## Deploy To Vercel

1. Go to https://vercel.com.
2. Sign up or log in.
3. Click `Add New...`.
4. Click `Project`.
5. Under `Import Git Repository`, find `ai-fortune-master`.
6. Click `Import`.
7. Framework Preset: choose `Other`.
8. Root Directory: leave it as the project root.
9. Build Command: leave empty.
10. Output Directory: leave empty.
11. Install Command: leave empty.
12. Click `Deploy`.

After deployment finishes, Vercel will show a public URL like:

```text
https://ai-fortune-master.vercel.app
```

Anyone can open that URL.

## Deployment Checklist

- `index.html` exists at the project root.
- `results.html` exists at the project root.
- `static/script.js` contains all fortune generation logic.
- `static/style.css` contains the UI styling.
- No Flask server is required.
- No `requirements.txt` is required.
- Code is pushed to GitHub.
- Vercel project imports the GitHub repository.
- Vercel Framework Preset is `Other`.
- Build, Output, and Install commands are empty.
- The deployed Vercel URL opens in a browser.
