# Reference library contribution guidance

OpenDrill's reference library is a curated index of official publisher, author, university and government resources. It does not rehost third-party books or standards. Links are not licence grants; public accessibility does not imply permission to redistribute.

## Add a record

1. Edit `docs/reference-library.json`. Use a new stable ID, existing discipline where appropriate, resource type, access label, exact title, publisher attribution, official HTTPS URL, and a brief original description. Verify the link and access terms.
2. Run `node tools/sync-library.mjs`, then `node tools/sync-site.mjs` and `node --test tests/*.test.mjs`.
3. Explain the relevance and provenance in the pull request. Prefer authoritative landing pages over file URLs when available; tag historic editions.

## Accepted materials and private collections

Accept official publisher links to manuals or catalogues (including paid books), open learning materials, public government publications and original descriptions. A PDF may only be added to the repository after documenting a redistribution-compatible licence or written permission, checking its revision and attribution, and confirming it contains no confidential information. Do not upload copyrighted books from social media, course group attachments, scans, employer manuals, personal messages, account tokens, or private links. Do not assume a Telegram attachment is licensed. To propose material from such a collection, submit the title and official source or evidence of redistribution rights; use the public reference link by default.

No linked external document is incorporated into the project's MIT licence. Publisher terms apply. Check current editions and relevant local requirements. None of the links provides endorsement, accredited training or permission to conduct operational work.

## Public PDF links

Use the `Public PDF` access label only for a verified source-hosted PDF that is published for public reading, not a mirror, paywall-bypass service, private attachment, or publisher preview. The page opens the official PDF so the reader can save it through their browser. Licensed books and standards without authorized free full-text access stay under publisher listings or read-only portals. Do not add unauthorized copies or links to piracy services.
