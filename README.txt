SCOOPSPOT v0.11.0 — COMMUNITY STATIONS UPDATE

This update adds WH-007 through WH-013 and their seven real contributor photos. It preserves the existing WH-001 through WH-006 records and all existing app code.

CONTENTS
- stations.js: complete replacement for the existing root stations.js (13 stations total)
- sw.js: complete replacement for the existing root sw.js; cache version updated and new photos precached
- WH-007.webp through WH-013.webp: station photos, mapped as follows:
  WH-007 = IMG_9854(1).webp (bags, no bin)
  WH-008 = IMG_9832.webp (bags + bin)
  WH-009 = IMG_9826.webp (bags + bin)
  WH-010 = IMG_9844.webp (bags + bin)
  WH-011 = IMG_9843.webp (bags + bin)
  WH-012 = IMG_9831.webp (bags + bin)
  WH-013 = IMG_9827.webp (bags + bin)
- index.html-update.txt: two precise text replacements for the pilot count and app version

INSTALL
1. Make a backup of the current GitHub repository files.
2. In the repository root, replace stations.js and sw.js with the included versions.
3. Upload WH-007.webp through WH-013.webp to the same repository root, beside WH-001.webp through WH-006.webp.
4. In the existing root index.html, apply the two exact replacements in index.html-update.txt. Do not overwrite the rest of index.html.
5. Commit the changes and allow GitHub Pages to publish.
6. Open the live app, reload/update it, and verify the checks below.

GITHUB COMMIT
Title (under 50 characters): Add seven community stations

Extended description:
Add WH-007 through WH-013 with contributor-provided coordinates, bag/bin availability, and station photos. Update the service-worker cache to v0.11.0 and include all seven new images. Update the pilot station count and visible app version.

TEST CHECKLIST
[ ] App loads and map shows 13 stations.
[ ] WH-007 appears at 34.097177, -118.363132 with bags and no bin.
[ ] WH-008 appears at 34.096014, -118.363153 with bags and bin.
[ ] WH-009 appears at 34.088248, -118.366895 with bags and bin.
[ ] WH-010 appears at 34.089405, -118.349802 with bags and bin.
[ ] WH-011 appears at 34.089465, -118.3487589 with bags and bin.
[ ] WH-012 appears at 34.089003, -118.371615 with bags and bin.
[ ] WH-013 appears at 34.087137, -118.370952 with bags and bin.
[ ] Each new station card and map detail opens its matching actual photo.
[ ] Photo viewer opens and closes correctly.
[ ] Filter options (bags, bin, both) still work.
[ ] Existing WH-001 through WH-006 remain present with their original photos.
[ ] Service-worker update prompt appears when appropriate; after update, new photos load.

DATABASE NOTE
This package updates the live static app's station source (stations.js). It intentionally does not include Supabase SQL: the exact current stations table schema/import reference was not available for verification, and the app's map reads from the root stations.js file. Do not run an unverified SQL import. No Supabase schema, policies, or backend functions are changed by this package.
