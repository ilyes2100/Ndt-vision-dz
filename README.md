# NDT VISION DZ

A standalone CND/NDT field workspace built independently for piping, welding and quality-control inspection. It is not based on LOUNA or the previous application.

## Scope and current modules

- Dashboard for local inspection activity.
- Weld register with weld ID, line number, isometric reference, welder ID, diameter, date, material and status.
- NDT inspection log for VT, PT, MT, UT and RT, with procedure/report references, inspector, documented result and observations.
- Inspection report drafting and browser print-to-PDF.
- Document register for procedures, WPQ, isometrics, P&IDs, codes/standards and other references.
- Local guided CND helper. It is rule-based, not a connected AI model and does not validate acceptance.
- Equipment register with method, model, serial number, status and calibration/verification due date.
- General preparation checklists for VT/PT/MT/UT/RT.
- Piping thickness/corrosion calculation: estimated corrosion rate = (initial thickness - current thickness) / elapsed years; indicative remaining life = (current thickness - entered minimum thickness) / corrosion rate.
- Inspector and welder profile register for recording qualification/certificate references, level and expiry date.
- CND mini glossary with French, English and Arabic terminology.
- Interface language switch: French, English and Arabic; Arabic uses right-to-left layout.
- JSON backup export/import for local records.
- Responsive browser interface and basic offline caching.

## Important technical and safety limits

- Data is stored in the browser on the current device. It is not automatically synchronized between phone and PC. Export backups regularly.
- The document register stores references and notes; it does not yet upload, OCR or interpret the source PDFs/images.
- The local assistant is not an AI model and cannot verify codes, standards, revisions or acceptance criteria.
- Corrosion calculations are indicative only. Confirm measurement history, units, assumptions, minimum required thickness, applicable code edition and project rules with the responsible engineer/inspector. This is not an API 570 assessment or remaining-life certification.
- Qualification records are a register only; the app does not certify personnel or validate credentials.
- Never invent acceptance criteria or make accept/reject decisions from a checklist. Use approved procedures and verified applicable criteria. The qualified inspector remains responsible.

## Run

Open `index.html` in a modern browser. For install/offline behavior, serve the repository over HTTPS (for example, after enabling GitHub Pages).
