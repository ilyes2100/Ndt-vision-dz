# API & ASME implementation — NDT VISION DZ

## Goal
Build a searchable, multilingual, offline-first technical workspace organized around API and ASME references. The application is a reference and record-management tool, not an AI system and not an automatic code interpreter.

## First standards index
The initial navigation index is stored in `data/api-asme-index.json`. It includes API 570, 571, 574, 577, 578, 653 and ASME BPVC V, BPVC IX, B31.3 and B16.5. This list is a starting scope, not a claim that all editions are current or that every standard is licensed for redistribution.

## Evidence rules
Every technical knowledge record must contain:
- standard designation and publisher;
- exact edition, addenda and errata state;
- clause/paragraph and page (when source permits);
- concise source-faithful summary;
- language;
- review status, reviewer and review date.

Never invent clause numbers, acceptance criteria, examination extent, thresholds or code interpretations. If the source edition or clause cannot be checked, mark the item `planned` or `edition_to_verify` and do not present it as a requirement.

## Library architecture
- GitHub: application code, schemas and non-copyright metadata only.
- Local device: IndexedDB cache for user-authorized documents and knowledge records.
- Supabase (next phase): private Storage bucket for authorized documents; metadata and access rules in database; signed access only for authenticated, authorized users.
- Offline: previously downloaded documents and published knowledge notes remain available on that device.

## Copyright
API and ASME standards are copyrighted. Do not upload or distribute their full PDFs to a shared application library unless the organization/user has explicit redistribution or hosting rights. Prefer linking to an organization's licensed repository or storing a user's own authorized copy privately.

## Current source inventory
See `data/reference-library.json`. The registered copies listed there have not yet been validated for current edition, addenda, errata or title-page details. A filename alone is not sufficient proof of edition.
