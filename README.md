# Palletiser Procedures - Photo Documentation

Organized photos + procedures from Line 2 and Line 3.

## Structure

### Line 2
- `finish-part-pallet/` — Finishing a partial pallet and pushing it out
- `machine-reset/` — Full machine reset sequence (UniOP + physical controls)

### Line 3
- `sscc-label-failure/` — Automatic SSCC label fail → manual Zebra reprint
- `load-product-pattern/` — Loading a new product/layer pattern via Robomatrix Wizard
- `film-roll-change/` — Replacing empty stretch film roll + safety reset
- `push-out-part-pallet/` — Discharging remaining layer + partial pallet for product change

Each folder contains the original photos + a `PROCEDURE.md` with the cleaned steps.

Line 1 and Line 4 are not covered yet.

## Training app (mobile-friendly)

Open the operator training app:

- Folder: `app/`
- File: `app/index.html`
- Instructions: `app/HOW-TO-OPEN.md`

Covers common Line 2 & Line 3 jobs for new workers (step-by-step + photos). Not an engineering manual.

## Run it

- Open `app/index.html` in a browser, or see `app/HOW-TO-OPEN.md`.
- On Windows, run `start-training-app.ps1` from this folder to serve the app at `http://localhost:8080/app/` (useful for phone access on the same Wi-Fi).
- Live demo: https://devamped1337.github.io/palletiser-procedures/
