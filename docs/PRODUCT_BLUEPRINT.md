# NDT VISION DZ — Product & Architecture Blueprint

## Approved product direction
- Delivery model: hybrid, offline-first, no AI model or AI API.
- Scope: complete CND/NDT technical knowledge library plus field-work tools.
- Primary repository: `ilyes2100/Ndt-vision-dz`.
- Current foundation: static PWA, local registers, Supabase Auth/private messaging and private file storage.
- Keep this application independent from LOUNA.

## Architecture

### 1. Offline application shell
- Keep the PWA installable over HTTPS.
- Cache the application shell, versioned public knowledge packages and required static assets.
- Store user-created field records and downloaded knowledge packages in IndexedDB.
- Do not treat browser cache as the only copy of user data.
- Provide explicit export/restore and show last successful sync time.
- Queue eligible user-record changes while offline; sync when a connection returns.
- Resolve conflicts explicitly; never silently overwrite a newer record.

### 2. Knowledge library
Knowledge content is packaged as versioned, searchable records. Each record must carry:
- stable ID, title, summary and topic taxonomy;
- method tags (VT, PT, MT, UT, RT, ET, LT and other methods as content is verified);
- language tags (Arabic, English, French);
- content type (learning note, field guide, glossary, checklist, calculation note, reference summary);
- source organization, document identifier, edition/revision, clause/page where permitted;
- publication/effective date, review date, verification status and reviewer;
- access classification (original content, public-domain/open source, licensed reference, user-owned document);
- relationships to related methods, materials, welding, piping and reports.

Do not copy or distribute copyrighted standards text without permission. The app may store bibliographic metadata, user-provided licensed documents, links, and independently written summaries where lawful. Acceptance criteria and code clauses must always identify the exact governing document, edition and clause.

### 3. Complete knowledge domains
- NDT fundamentals, terminology, physics and discontinuity vocabulary.
- VT, PT, MT, UT, RT, ET, LT and method-specific technique guides.
- Welding processes, weld joints, WPS/PQR/WPQ and weld traceability.
- Piping, line classes, materials, fittings, flanges, valves, schedules and dimensions.
- Isometric drawings, P&ID, line lists, weld maps and document control.
- Corrosion, thickness monitoring, inspection planning and API 570 support tools.
- Equipment, calibration, consumables, environmental conditions and checklists.
- Codes/standards register and edition tracking (ASME, API, ASTM, ISO, AWS and project specifications).
- Reporting, NCR/repair tracking, dossiers, qualifications and HSE/radiography safety references.
- Arabic–English–French technical glossary and unit conversions.

“Complete” describes the target coverage, not a claim that every standard or acceptance table is already included. Each topic moves from planned → drafted → source-checked → reviewed → published.

### 4. Field-work modules
- Project / site / line / isometric / weld register.
- Inspection requests and VT/PT/MT/UT/RT/ET/LT logs.
- Indication register and traceability to procedure, technique, equipment and report.
- Reports and reusable templates with PDF print/export.
- Document archive with metadata, tags, revisions and links to actual files.
- P&ID / ISO image and PDF viewer with manual pins/annotations; no automatic AI interpretation.
- Thickness readings and transparent calculations with assumptions and units.
- Equipment and calibration register; personnel and qualification register.
- Backup, restore, import/export and audit history.

### 5. Online services
Supabase remains responsible for authentication, private user records, authorized file storage, friend messaging and synchronization. Public technical content is published as reviewed, versioned packages. Use row-level security for every exposed table and private storage policies for user files. Never expose a service-role key in browser code.

### 6. Data ownership and privacy
- Personal field records are private to their owner or explicitly shared workspace.
- Technical library records are separated from personal inspection records.
- User-uploaded standards and project documents are private by default.
- Sharing is opt-in and access is revocable.
- Export must include a readable JSON backup and a clear manifest.

## Release gates
1. Inventory and stabilize the current PWA and Supabase social module.
2. Add the offline-first data layer and knowledge search.
3. Add reviewed taxonomy and source register.
4. Add structured method reference pages and multilingual glossary.
5. Add piping/welding/material lookup and field registers.
6. Add document viewer, annotations and report templates.
7. Add online synchronization and conflict handling.
8. Verify security, backup/restore, offline behavior and two-account workflows before production.

## Safety and technical integrity
This application is a reference and record-management aid, not an automated inspector. It must not fabricate standard clauses, acceptance limits, qualification status or pass/fail decisions. Calculators must show inputs, formulas, units, assumptions and limitations. Final technical decisions remain with the qualified person under the approved procedure and governing code.
