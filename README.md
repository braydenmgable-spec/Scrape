# wholesale-leon

Lead-generation workflow for **Leon County, FL pre-foreclosure** real estate wholesaling,
built around [ScrapeGraphAI](https://github.com/ScrapeGraphAI/Scrapegraph-ai) for
LLM-based extraction of public records.

This codebase implements the **fair-cash-exit ("Profile A") operator** workflow: honest
outreach that identifies the operator as a cash investor who assigns the contract, no fake
urgency, no high-pressure scripts. It deliberately contains **no deceptive or high-pressure
outreach tooling.**

> **Status:** Phase 0 (environment & legal setup). See `docs/` for the legal summary.
> Nothing scrapes a government site yet.

## Why no scraped-data or `.env` files are in the repo

- **Secrets** (`.env`) and **local data** (`*.db`, `data/raw/`) are git-ignored on purpose.
  Keys never go in source; scraped pages and the SQLite database stay on your machine.
- ScrapeGraphAI is installed from **PyPI**, not vendored into this repo.

## Architecture (v1)

| Concern        | Choice                                                            |
|----------------|------------------------------------------------------------------|
| Language       | Python 3.11+                                                      |
| Extraction     | ScrapeGraphAI (Playwright under the hood)                         |
| LLM            | **Local Ollama** (e.g. `llama3.2`) — free, no API key, local      |
| Storage        | SQLite (`leads.db`), stdlib `sqlite3`                             |
| Orchestration  | Plain Python scripts, run manually                               |
| Outreach       | Manual (no autodialers / mass-texting — TCPA exposure)           |

## Local setup (run on your own machine — this is not done in the cloud sandbox)

```bash
# 1. Python env
python3 -m venv .venv
source .venv/bin/activate            # Windows: .venv\Scripts\activate
pip install scrapegraphai python-dotenv pandas playwright
playwright install chromium

# 2. Local LLM (free, no API key)
#    Install Ollama from https://ollama.com, then:
ollama pull llama3.2

# 3. Secrets scaffold (for later paid vendors; no key needed for Ollama)
cp .env.example .env                 # then edit .env
```

## Phase status

- [x] **Phase 0** — environment + legal setup (Python verified, `.gitignore`, legal summary)
- [ ] **Phase 1** — build the cash-buyer list (runs in parallel; gates the first contract)
- [ ] **Phase 2** — scrape Leon County lis pendens
- [ ] **Phase 3** — enrich with Property Appraiser data
- [ ] **Phase 4** — skip trace (contact info)
- [ ] **Phase 5** — manual outreach + conversation logging
- [ ] **Phase 6** — comp analysis + contract
- [ ] **Phase 7** — assignment + close

## Legal

See [`docs/legal/florida-wholesaling-legal-summary.md`](docs/legal/florida-wholesaling-legal-summary.md).
**Not legal advice.** Get a one-hour Florida real-estate-attorney consult before the first contract.
