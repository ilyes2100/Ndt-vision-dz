# NDT VISION DZ

Standalone CND/NDT field workspace for piping, welding and quality-control inspection. Built independently from LOUNA.

## Included CND tools
- Weld register: weld ID, line, ISO reference, welder, diameter, date, material and status.
- Inspection log for VT, PT, MT, UT and RT.
- Inspection report drafting and browser print-to-PDF.
- Document reference register.
- Local guided CND helper (rule-based, not a connected AI model).
- Equipment register and VT/PT/MT/UT/RT preparation checklists.
- Indicative thickness/corrosion calculator.
- Inspector/welder qualification reference register.
- French, English and Arabic terminology glossary.
- Local JSON export/import for records stored on the current device.

## Private accounts and messaging
- Supabase Auth email/password sign-in.
- Invitation-only registration, backed by a database trigger and hashed invitation codes.
- Private profiles and friend requests by exact username; requests must be accepted.
- One private conversation per accepted friend pair.
- Text messages with realtime refresh.
- Attachments: PDF, DOC/DOCX, XLS/XLSX, JPG/JPEG, PNG and WebP; client limit 10 MB.
- Private Supabase Storage bucket with row-level security. Files are stored in a conversation folder and only conversation members should access them.
- Personal "Mes fichiers envoyés" list for files the signed-in member has shared in chats.
- The Supabase project uses a publishable key in the browser. Never add a service-role or secret key to frontend files.

## Current setup
- Supabase project: `ndt-vision-dz` (EU West).
- Supabase URL: `https://uxtqawreagwdfdkeztbi.supabase.co`.
- Private storage bucket: `ndt-private-files`.
- The initial invitation code is provided separately to the project owner; do not publish it in this repository.
- Email confirmation and Auth redirect URLs must be configured in the Supabase dashboard for the final deployed HTTPS URL.
- The app must be served over HTTPS (e.g. GitHub Pages) for installation/service-worker support.

## Important: not yet production-ready
- Google Drive OAuth is NOT configured. Attachments currently use the app's private Supabase Storage bucket, not each member's personal Google Drive.
- No deployed/verified live app URL has been established yet. Enable GitHub Pages and configure the exact URL in Supabase Auth before real user onboarding.
- The invitation code currently has a limited use count and expiry; the project owner should rotate/revoke it before broad distribution.
- The UI and data workflows have not yet been end-to-end tested with two real user accounts on separate devices. Do not treat this as a fully verified release.
- Local CND registers remain on the current device; JSON backup/export is available. They are not yet synced to the signed-in account.
- Existing report/document records do not automatically upload source documents or perform OCR.
- The guided CND helper is not AI and does not verify codes, editions, acceptance criteria or qualifications.
- Corrosion calculations are indicative only, not an API 570 assessment or remaining-life certification.
- The app must not invent acceptance criteria or make accept/reject decisions. The qualified inspector remains responsible.

## Run locally
Open `index.html` through a local HTTPS/static server. The account and messaging module needs an internet connection to reach Supabase and the Supabase JS client CDN.
