# How to open the training app

## Easiest on this PC

1. Open File Explorer.
2. Go to:
   `Desktop\Palletiser line project\palletiser-procedures\app`
3. Double-click **`index.html`**  
   Opens in Chrome / Edge.

## One-click server (PC + phone)

1. Go up one folder to `palletiser-procedures`.
2. Right-click **`start-training-app.ps1`** → **Run with PowerShell**.
3. Browser should open to the app. Leave the window open while you use it.

- **This PC:** `http://localhost:8080/app/`
- **Phone (same Wi‑Fi):** `http://YOUR-PC-IP:8080/app/`  
  (run `ipconfig` on the PC → **IPv4 Address**)

If Windows blocks the script, open PowerShell and run:

```powershell
cd "C:\Users\Admin\Desktop\Palletiser line project\palletiser-procedures"
Set-ExecutionPolicy -Scope Process Bypass
.\start-training-app.ps1
```

Optional: on the phone use **Add to Home Screen** for an app-like icon.

## What this app is / isn’t

- **Is:** Quick how-to for common Line 2 & Line 3 jobs for new workers.
- **Isn’t:** Full engineering manual, Line 4 fixes, or a replacement for site induction.

Line 1 photos and Line 4 notes can be added later.
