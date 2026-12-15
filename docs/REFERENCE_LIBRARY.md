# NDT VISION DZ — Reference Library Register

This register records the technical source documents supplied for the NDT VISION DZ knowledge library. It is metadata and an implementation plan, not a reproduction of the standards.

## Project rules
- Keep this project independent from LOUNA and do not add AI features.
- Support offline-first use with local IndexedDB and later online synchronization.
- Provide Arabic, English, and French learning/navigation content.
- Treat standards as controlled references: record exact edition, publication date, amendments/addenda, source page/section, and verification status.
- Do not copy or redistribute copyrighted standards text, tables, figures, or complete PDFs into this repository unless the project owner has confirmed the necessary distribution rights. A private GitHub repository is not automatically permission to redistribute.
- Build original summaries, terminology, checklists, and report aids with traceable citations to source clauses. Do not present summaries as substitutes for the governing standard.
- Never mark an edition as current until verified against the publisher's official catalogue.

## Supplied reference inventory

| ID | Reference | Edition / date shown in supplied file | Main use in the app | Status |
|---|---|---|---|---|
| REF-API-574 | API Recommended Practice 574 — Inspection Practices for Piping System Components | 4th Edition, November 2016 | Piping components, inspection practices, piping inspection reference | Received; edition currency not verified |
| REF-API-577 | API Recommended Practice 577 — Welding Processes, Inspection, and Metallurgy | 2nd Edition, December 2013 | Welding inspection, processes, metallurgy, weld discontinuities | Received; edition currency not verified |
| REF-API-578 | API Recommended Practice 578 — Guidelines for a Material Verification Program (MVP) for New and Existing Assets | 3rd Edition, February 2018 | Material verification and PMI program concepts | Received; edition currency not verified |
| REF-API-570-ADD1 | API 570 Addendum 1 | Date of issue: May 2017; affects API 570 4th Edition, February 2016 | Addendum tracking for piping inspection code | Received; base API 570 document not included in this register |
| REF-ASME-V-2017 | ASME Boiler and Pressure Vessel Code, Section V — Nondestructive Examination | 2017 Edition; July 1, 2017 | NDE method requirements and examination references | Received; edition currency not verified |
| REF-ASME-B16.5-2017 | ASME B16.5-2017 — Pipe Flanges and Flanged Fittings, NPS 1/2 Through NPS 24 | 2017 (from supplied filename; verify title page before use) | Flanges and flanged fittings reference | Supplied attachment; metadata/title page verification pending |
| REF-ASME-B31.3-2016 | ASME B31.3-2016 — Process Piping | 2016 (from supplied filename; verify title page before use) | Process piping design/fabrication/inspection context | Supplied attachment; metadata/title page verification pending |
| REF-ASME-IX-2017 | ASME BPVC Section IX — Welding, Brazing, and Fusing Qualifications | 2017 (from supplied filename; verify title page before use) | Welding procedure and personnel qualification reference | Supplied attachment; metadata/title page verification pending |

## Implementation workflow

1. Register each source with a stable ID and bibliographic metadata.
2. Verify title page, edition, issue date, addenda, errata, and current status from the publisher.
3. Create original knowledge records in the app's schema. Every record must include source ID, clause/section, printed page (if available), language, author/reviewer, and review status.
4. Separate educational explanations from mandatory code requirements and acceptance criteria.
5. Add cross-references between Piping, Welding, Materials, and NDT methods.
6. Review technical records before publishing them to the offline catalogue.
7. Store user-owned working documents and reports separately from publisher-controlled standards.

## Limitations and safety
The supplied editions are not automatically the latest editions. Users must verify applicable contract editions, jurisdictional requirements, employer procedures, and approved inspection plans before field use. This application is a reference and documentation aid; it does not certify personnel, approve procedures, or replace the governing code, engineering judgment, or authorized inspection decisions.

## Repository handling
The original PDF files are not committed by this change. This register records their identity and planned use only. Add original binaries only after confirming redistribution rights and choosing an access-controlled storage strategy.
