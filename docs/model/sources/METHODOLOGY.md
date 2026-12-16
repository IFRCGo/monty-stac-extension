# Source Analysis Methodology

How a disaster data source goes from a raw upstream feed to a running Monty
pipeline. This is the process behind every source doc in this folder, and
[`SOURCE_TEMPLATE.md`](./SOURCE_TEMPLATE.md) is the skeleton stage 2 produces.

[Charter](./Charter/README.md) and [CEMS](./CEMS/README.md) are its fullest
reference implementations — the most recent, and the closest to the template
below — so read them for the **shape** of a source doc. But every documented
source in the [source index](./README.md) is worth reading: the earlier
analyses (for example [GDACS](./GDACS/README.md), [IDMC](./IDMC/README.md),
[PDC](./PDC/README.md), [USGS](./USGS/README.md)) predate this template and use a
lighter structure, yet they carry source-specific **substance** — API quirks,
hazard-code crosswalks, field mappings — that a template can't. Read the source
closest to the one you're adding alongside CEMS/Charter.

The five stages below are reverse-engineered from the Charter and CEMS
integrations, which are identical in shape. Each stage has a concrete **output**,
a **home**, and a **gate** that must hold before the next stage starts.

Before the five stages, [stage 0](#stage-0-source-selection-and-acceptance)
records why Montandon takes the source and who agreed.

## Stage 0: source selection and acceptance

The five stages tell how a source enters Montandon. Stage 0 tells why, and who
agreed. It comes from
[Discussion #166](https://github.com/IFRCGo/monty-stac-extension/discussions/166)
and from the Technical Working Group (TWG) meeting of 2026-10-29.

Persons do stage 0. An agent can collect the evidence. It does not give the
scores and it does not make the decision.

| Stage | Output | Where |
|-------|--------|-------|
| 0. Selection and acceptance | assessment + acceptance record | the "Selection and acceptance" section of `docs/model/sources/<SOURCE>/README.md` |

Write one assessment for each **product**, not for each provider. One provider
can supply products with different answers (for example an event feed and an
impact database). [`SOURCE_TEMPLATE.md`](./SOURCE_TEMPLATE.md) has the tables to
fill in. [GDACS](./GDACS/README.md#selection-and-acceptance) is the first
reference case.

### Assessment dimensions

| Dimension | Question |
|-----------|----------|
| Humanitarian relevance | Is the source relevant to humanitarian and disaster-risk work, for operations, analysis or research? Who will probably use it? The source does not have to answer a specific request that exists now. |
| Added value | What does the source add to the sources that Montandon has? Does it fill a gap, complete a source, or corroborate one? |
| Credibility and transparency | Are the origin, the methods and the evidence of the source clear and trustworthy? |
| Fitness for intended use | Are the coverage, the timeliness and the quality sufficient for the intended use? Are the limits known? |
| Responsible use | Can Montandon use and share the data with the necessary permissions and with acceptable risks? |
| Sustainability | Is continued access probable? If not, are the coverage period and the methods documented, so that the data stays usable? |
| Fit with the Monty model | Which parts of the model does the source supply (events, hazards, impacts, response)? Can its classifications map to the [taxonomy](../taxonomy.md) without loss and without guesswork? |

### Scoring guide

| Score | Interpretation |
|-------|----------------|
| 1 | Does not meet the criteria |
| 2 | Meets the criteria with major limitations |
| 3 | Meets the criteria with known caveats |
| 4 | Fit for the intended use |
| 5 | Fully meets the needs of the intended use |
| N/A | Not applicable. Give the reason |
| Not assessed | The evidence is not sufficient for a judgement |

### Rules for the assessment

1. **Each score has a rationale.** Write the evidence and the limits. Give a
   link to the source documentation or to a fixture where one exists.
2. **The scores support the discussion.** No sum and no average decides the
   acceptance.
3. **Sustainability sets scope and priority.** It is not, alone, a reason to
   decline a source. A time-bound or discontinued source can be accepted if its
   coverage period and its methods are documented.
4. **The source does not change the model.** If the source needs a hazard,
   impact or response code that does not exist, that is a taxonomy proposal. It
   gets its own discussion and its own decision first (rule 1 of
   [the source-doc rules](#rules-every-source-doc-follows)). Until then, the
   decision can be "Accept with conditions".
5. **A gap stays a gap.** If a part of the source does not fit the model, record
   it as a known limit. Do not fill it with an approximate code.
6. **The model-fit dimension needs a first look only.** The full mapping is the
   work of stage 2.

### Decision and governance

The decision is one of **Accept in principle**, **Accept with conditions**,
**Defer** or **Decline**. "Accept in principle" means agreement to include the
source for the stated use. The technical analysis of stages 1 and 2 can change
the scope.

The Core Technical Partners make the decision, with input from the TWG members.
The pull request that adds or changes the acceptance record is the trace of the
decision: it shows the reviewers, the date and the conditions.

A funding opportunity, a partner initiative or available technical capacity can
start an assessment. The record then also says how these conditions set the
scope and the schedule of the implementation.

The sources that were in Montandon before this stage existed get a retrospective
assessment. These records are the reference cases for new requests.

**Gate:** the acceptance record has a decision of "Accept in principle" or
"Accept with conditions", and the reviewers approved the pull request that
contains it.

## The five-stage pipeline

| Stage | Output | Where |
|-------|--------|-------|
| 1. Access & data-model familiarisation | `FINDINGS.md` + real fixtures | `docs/model/sources/<SOURCE>/FINDINGS.md` + `docs/model/sources/<SOURCE>/api-files/` |
| 2. Analysis & Monty mapping | source analysis README | `docs/model/sources/<SOURCE>/README.md` |
| 3. Collection templates + worked examples | collections + ≥1 item each | `examples/<source>-{events,hazards,impacts,exposure,response}/` |
| 4. ETL transformer spec | spec issue | [`IFRCGo/pystac-monty`](https://github.com/IFRCGo/pystac-monty) |
| 5. ETL implementation + deployment | transformer + pipeline | [`pystac-monty`](https://github.com/IFRCGo/pystac-monty) + [`montandon-etl`](https://github.com/IFRCGo/montandon-etl) |

These stages map onto the `status` field in [`sources.yml`](./sources.yml): a
source is `undocumented` before stage 1, `analysis` during stage 1, `templates`
once stage 3's mapping is fully specified, `etl` once a transformer exists
(stage 4/5), and `production` once the pipeline is proven behind the shipped
examples.

### Stage 1 — Access & data-model familiarisation

Hands-on exploration of the live source: what the endpoints/bucket are, how they
authenticate and paginate, what the payload actually contains, and which single
call is the "ETL unit". The output is a `FINDINGS.md` (see
[CEMS/FINDINGS.md](./CEMS/FINDINGS.md) for the model) plus **real** captured
payloads in `api-files/`.

**Gate:** the object model is understood well enough to name every entity Monty
will emit, and the fixtures to prove it are committed.

### Stage 2 — Analysis & Monty mapping

Write the source README from [`SOURCE_TEMPLATE.md`](./SOURCE_TEMPLATE.md): the
collections, the object model, and one field-carriage table per Monty type,
every claim grounded in a stage-1 fixture. Resolve the hazard-code crosswalk
here (see the rules below). Register the source in [`sources.yml`](./sources.yml)
and run `python scripts/gen_sources_index.py`.

**Gate:** every mapping decision is settled — the "Decisions (resolved)" table
has no open rows — so nothing blocks the ETL.

### Stage 3 — Collection templates + worked examples

Add the STAC collections and at least one worked item per collection under
`examples/<source>-<type>/`. These validate against `json-schema/schema.json`
via `npm test` and are what the README's "Examples" section links to.

**Gate:** `npm test` passes on the new examples.

### Stage 4 — ETL transformer spec

Specify the transformer as an issue in
[`pystac-monty`](https://github.com/IFRCGo/pystac-monty) — the mapping from
stage 2 restated as an implementation contract.

### Stage 5 — ETL implementation + deployment

Implement the transformer in
[`pystac-monty`](https://github.com/IFRCGo/pystac-monty) and wire it into the
pipeline in [`montandon-etl`](https://github.com/IFRCGo/montandon-etl). The
transformer becomes the source of truth for the examples (see rule 3), and the
source moves to `status: production` once the pipeline is proven.

## Rules every source doc follows

These are the unwritten conventions the recent integrations actually followed —
made explicit so the next one doesn't have to rediscover them.

1. **The taxonomy is the gate.** A mapping that needs a taxonomy or response-type
   code that doesn't exist yet is blocked until that code lands — as its **own**
   PR, first. [#50](https://github.com/IFRCGo/monty-stac-extension/issues/50)
   extended `response-taxonomy.md` with `eo-dat` *before*
   [#43](https://github.com/IFRCGo/monty-stac-extension/issues/43) could use it.

2. **Every claim is grounded in a committed fixture.** No field mapping, enum, or
   "the API ignores X" assertion goes in a source doc unless a real payload under
   `api-files/` backs it. This is what makes an analysis auditable.

3. **Hand-written examples are provisional** until regenerated from the real
   transformer. [#53](https://github.com/IFRCGo/monty-stac-extension/issues/53)
   replaced [#43](https://github.com/IFRCGo/monty-stac-extension/issues/43)'s
   by-hand examples wholesale once the transformer existed. Write examples by hand
   to prove the mapping; expect the transformer to overwrite them.

4. **`schema.json` and `README.md` field descriptions stay verbatim-identical.**
   A schema field change means editing both `json-schema/schema.json` and the
   field description in the root `README.md` in the same PR.

5. **Verify every hazard code against [`taxonomy.md`](../taxonomy.md) before
   writing the crosswalk.** A syntactically valid UNDRR-ISC 2025 code can still
   be the *wrong* code for the mapped class, and `get_canonical_hazard_codes()`
   does **not** catch that — it preserves any valid code without checking it is
   the right one for the class. The mapping must therefore be correct **at the
   source**. The
   [`scripts/check_hazard_codes.py`](https://github.com/IFRCGo/monty-stac-extension/blob/main/scripts/check_hazard_codes.py)
   checker (wired into `npm test`) verifies every code in `examples/` against
   `taxonomy.md`.

## Fixture policy

Stage-1 fixtures live in `api-files/` and are the evidence base for the whole
analysis. To keep the repo clonable:

- **Placement: `api-files/` only.** Do not scatter fixtures at the source root.
  (Charter currently has some at both levels — new sources should not.)
- **Size: trim aggressively.** Cap **new** fixtures at roughly **1 MB** — keep
  the minimum payload that grounds the claims (one representative activation, not
  the whole catalogue; drop unused fields/features where it doesn't weaken the
  evidence).
- **Leave existing large files alone.** The repo already carries some heavy
  fixtures (a 9.6 MB `IDMC/idu-export.json`, multi-MB GDACS geometry, `.zip`/
  `.xlsx`/PDF). Purging them would mean rewriting git history — changing every
  commit hash and breaking existing clones and forks — which is not worth it for
  a repo this size. The cap applies going forward.

## Keeping a doc alive after stage 5

Stage 5 hands the mapping to [`pystac-monty`](https://github.com/IFRCGo/pystac-monty),
and from then on the transformer, not this repo, decides what Monty actually
publishes. The doc keeps asserting item id formats, field carriages, hazard-code
crosswalks and item counts that a transformer PR can invalidate without anyone
here noticing —
[pystac-monty#181](https://github.com/IFRCGo/pystac-monty/pull/181) changes IFRC
DREF impact items from one-per-impact-type to one-per-field-report and rewrites
their id format, both of which [IFRC-DREF/README.md](./IFRC-DREF/README.md)
states verbatim.

Two automated checks close that loop, run daily by
[`.github/workflows/etl-drift.yml`](https://github.com/IFRCGo/monty-stac-extension/blob/main/.github/workflows/etl-drift.yml).
Both raise (and keep updating) one issue per affected source; the watch list for
both is [`.github/etl-watch.yml`](https://github.com/IFRCGo/monty-stac-extension/blob/main/.github/etl-watch.yml).

| | [`check_etl_drift.py`](https://github.com/IFRCGo/monty-stac-extension/blob/main/scripts/check_etl_drift.py) | [`check_example_drift.py`](https://github.com/IFRCGo/monty-stac-extension/blob/main/scripts/check_example_drift.py) |
|---|---|---|
| Reads | the upstream diff since `reviewed`, merged on the default branch | the transformer's actual output |
| Method | classifies changed lines against rules for what a doc claims (`item-id`, `hazard-mapping`, `cardinality`, …) | re-runs the transformer over the fixtures committed here and compares with `examples/` |
| Covers | every source with an `etl` URL | sources with a `regenerate:` recipe |
| Says | "these lines suggest section X is stale", and who wrote them | "this example item is no longer produced / now differs in these fields" |

They are deliberately kept together: the first is a tripwire that always fires
and names an author to assign; the second is the evidence, and only exists where
a machine-readable fixture and a registered upstream batch exporter both exist.
Widening the second is the cheapest way to make the loop stronger — recapture a
fixture that was saved from a browser (those start with a `// timestamp`
preamble and are not valid JSON), or ask upstream to register a batch exporter
for the source.

Working on a drift issue:

```sh
python scripts/check_etl_drift.py --dry-run --source <id>       # what changed upstream
python scripts/check_example_drift.py --source <id> --diff      # what that did to the examples
python scripts/check_example_drift.py --source <id> --write     # regenerate them (rule 3)
```

Only what is **merged** upstream counts as drift — a doc can't be wrong about
code that hasn't landed. When a large transformer PR is in flight and you want
the doc update to land alongside it, ask for it explicitly with
`--include-open-prs` locally, or the `include_open_prs` input when dispatching
the workflow by hand. Scheduled runs never look at open PRs.

**Before the merge: the contract check.** The daily checks find a contract
change only after it is merged and maybe deployed. `check_etl_drift.py --pull N`
applies the same rules to one open upstream PR. If the PR matches a rule in
`contract_check.blocking_rules` of `.github/etl-watch.yml` (today `item-id`,
`hazard-mapping` and `value-mapping`), the check fails until one of
`contract_check.reviewers` approves the PR head commit. The other rules are
listed but do not block. The check also reads `contract_check.shared_paths`
(for example `sources/utils.py`), which hold mappings of several sources.

```sh
python scripts/check_etl_drift.py --pull 243    # exit 1: contract change, no reviewer approval
```

> [!IMPORTANT]
> `check_example_drift.py` reports on whichever `pystac-monty` is importable, so
> install it from **`main`** — a stale local checkout replays drift that upstream
> has already fixed, which is how the first run of this tool re-reported the
> hazard-code bug [#74](https://github.com/IFRCGo/monty-stac-extension/pull/74)
> had fixed weeks earlier. Every run prints the commit it used; check it before
> acting on a result.

Then fix the doc, bump that source's `reviewed` in `.github/etl-watch.yml` to
the sha named in the issue, and close the issue in the same PR. Bump `reviewed`
even when the doc turned out to be fine — that records the review and stops the
change being re-reported.

## The document template

[`SOURCE_TEMPLATE.md`](./SOURCE_TEMPLATE.md) is the skeleton for a source README,
capturing the structure [CEMS](./CEMS/README.md) and [Charter](./Charter/README.md)
converged on: Selection and acceptance → Collections → Object model (+ Mermaid) → per-type field-carriage
tables → Tracking over time → Cross-source linkage → Hazard codes → Examples →
Reference files → Decisions → Resources. Copy it to
`docs/model/sources/<SOURCE>/README.md` and fill it in. CEMS and Charter are the
worked references to read alongside it.
