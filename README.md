# THE LONG FOLIO — Dedicated Standalone Website (`thelongfolio.com`)

Self-contained, zero-dependency, **LLM-Proof** static website for **`THE LONG FOLIO`** (`thelongfolio.com`).

## Immutable Style & Commercial Model Lock (`v2.0.0-llm-proof`)
- **Never edit `index.html`, `style.css`, `fonts.css`, or `app.js` manually or via LLM prompt.**
- All prose, typography, colours, CSS, and the B2B Corporate + 150-Copy Private Print commercial structure are SHA-256 locked (`0444` read-only) in `/opt/data/the_long_folio/locked_website_template/website_lock.json`.
- To add a new issue (`Issue Nº 02`, `03`, ...), populate `/opt/data/the_long_folio/issues/issue_XX.json`, run `compile_issue.py`, and run:
  ```bash
  /opt/data/.venv/bin/python /opt/data/the_long_folio/update_website_releases.py
  ```

## Locked Commercial Model (`v2.0.0`)
- **Physical Print Edition (`150 Numbered Copies / Issue`):** Privately circulated free of charge by invitation to CISOs, CTOs, and Venture Partners (**Not for Retail Sale**). Inbound nominations captured via the *150-Copy Private Print Registry* modal.
- **Corporate Team & Boardroom Annual License (`10 Issues / Year`):**
  - **Team (`Up to 25 Seats`):** **`€ 450.00 / year`** (`team_annual_25`) — internal Slack/Intranet sharing, unlimited internal A4-to-A5 Office Print-Room Booklet Master copies, 4 high-res Boardroom Vector Plates (`SVG` & `300 DPI PNG`) cleared for internal executive slides, automated EU VAT / Corporate Tax Invoice.
  - **Enterprise (`Organization-Wide Unlimited Seats`):** **`€ 950.00 / year`** (`enterprise_annual`).
- **Individual Reader Digital Editions:**
  - **Individual Annual Subscription (`10 Issues / Year`, 1 personal reader):** **`€ 45.00 / year`** (`individual_annual`).
  - **Single Digital Issue (`Nº 02+`, 1 personal reader):** **`€ 5.00`** (`single_pdf`).
  - **Inaugural Evaluation Edition (`Issue Nº 01` PDF):** **`€ 0.00`** (complimentary download).
