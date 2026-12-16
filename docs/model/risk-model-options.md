# Risk Model Options: Ontology and Integration Levels

> **Status:** Proposal for discussion, version 2 (12 November 2026). It is not a decision.
> It answers the action from the core-partner call of 23 September 2026 in
> [discussion #110](https://github.com/IFRCGo/monty-stac-extension/discussions/110):
> "propose options for an updated data model, with diagrams".
> Version 2 adds the production analysis of 29 September and the review of 20 October (§1.1, §1.2),
> and records the answers given so far (§10).
> Update of 16 December: the outlook (§2), forecast impact (§5.4), losses by return period (§5.5) and
> food insecurity (§5.6), from the comments and the source list of @arnauroviramuntada.
> This document is about the **ontology**: the concepts, their definitions and their relations.
> It does not define schema fields. Schema work starts after the partners choose a level (§7).
>
> **Contributors:** @emmanuelmathot (author), @arunissun (production analysis), @arnauroviramuntada
> (review and forecast metadata), @wrynearson, @p-phung, @nicolepaul.
> Comments on this version are collected in the
> [shared working document](https://docs.google.com/document/d/164gsPcwCcwIMZDuTXfi_lk4Vg7eEeBoS/edit).
> This file follows that discussion.

## 1. The question

Discussion #110 started with two gaps in the impact model:

- **Forecast vs observed.** The partners agree that Montandon must identify a forecast, and keep the class of
  the item (Hazard, Exposure or Impact). The form is open: an item-level `monty:forecast` object (option 1b),
  the STAC [`forecast` extension](https://github.com/stac-extensions/forecast), or both
  ([#168](https://github.com/IFRCGo/monty-stac-extension/discussions/168),
  [#178](https://github.com/IFRCGo/monty-stac-extension/issues/178)).
- **Exposure vs impact.** The partners agree that exposure is not impact. The representation is open:
  a clear exposure value inside Impact as an interim step (option 2b), or a separate class with its own
  collections (option 2c). The source-by-source review is in
  [#169](https://github.com/IFRCGo/monty-stac-extension/issues/169).

The core-partner calls of 9 and 23 September 2026 moved the question up one level:

- Can a hazard exist **without an event**? If yes, Montandon collects data outside of an event.
- The partners prefer the **INFORM** concepts: Hazard & Exposure, Vulnerability, Lack of coping capacity.
- The north star is to **estimate people in need** for forecast, imminent and recent events.

This document gives the concepts (§2–§4), the ontology (§5), and a ladder of **integration levels** (§7).
The partners choose a target level on the ladder.

### 1.1 Where Montandon is today

On 29 September 2026, @arunissun sampled all 27 collections of the production API: about 107 000 recent
items from 11 sources ([analysis in #110](https://github.com/IFRCGo/monty-stac-extension/discussions/110#discussioncomment-18662791)).
It is a sample, not a full audit. The main results:

| Level (§7) | What production holds | Evidence |
|---|---|---|
| 0 | Events, hazards, impacts | 23 of the 27 collections fit one concept as published. All 11 event and all 7 hazard collections fit |
| 1 (exposure) | The content exists, but it is filed as impact | 18 710 exposure items: 29 % of the sampled impact items. All of `pdc-impacts`, 63 % of `gdacs-impacts`, part of `ifrcevent-impacts` |
| 2 (forecast) | Only on GDACS cyclone impacts, with an undeclared `forecasted` flag | It is a forecast of exposure, not of harm |
| 3 (people in need) | Nothing | `in_need` and `targeted` are used by 0 items |
| 4 (Context, baseline hazards) | Nothing | No such collection |

The four collections that do not fit are all impact collections: `pdc-impacts`, `gdacs-impacts`,
`usgs-impacts` (PAGER alert bins are probabilistic loss, not exposure) and `ifrcevent-impacts`
(loss, response reach and at-risk figures together).

**Consequence:** Montandon is at Level 0, and the content of Level 1 already exists, filed in the wrong place.

**Second audit, 20 November 2026.** @arunissun repeated the analysis on a sample five times larger:
537 175 items from all 34 collections and 13 sources, over eight years
(comment on [pull request #180](https://github.com/IFRCGo/monty-stac-extension/pull/180)). It is also a
sample, not a full audit. It confirms the results above, and it changes four points:

| Point | September sample | November audit |
|---|---|---|
| Collections that do not fit | 4, all impact collections | 7: add `cems-impacts` (the total population of the mapped area is stored as `affected_total` when the source gives no affected value), `charter-hazards` (the size of the mapped area is in the hazard severity field) and a part of `idmc-idu-impacts` (evacuation and shelter figures) |
| Exposure filed as impact | 29 % of the sampled impact items | At least 33 137 of 146 795 impact items. The percentage depends on the sources in the sample, so the counts per source are the reference: all 27 605 `pdc-impacts` items, at least 5 483 of 13 796 `gdacs-impacts` items |
| The `forecasted` flag | On GDACS cyclone impacts | It has two meanings: a forecast track point on 1 707 GDACS items, and a PAGER alert figure on 1 632 USGS items, which is a loss estimate made after the earthquake |
| Hazard footprint | Not measured | A missing footprint is common: the Charter and CEMS hazard items can be the mapped area, and the PDC and GLIDE hazard items are points |

The audit gives one example of the cost. For typhoon HATO-17, one GDACS item stores 17 055 714 people as
`affected_total` (the people in the wind field of one track point). EM-DAT reports about 22 600 people
affected by the same storm. The two figures have the same label, and they differ by a factor of about 750.

### 1.2 Status of the discussion

**Agreed** in [#110](https://github.com/IFRCGo/monty-stac-extension/discussions/110):

| Point | Source |
|---|---|
| Exposure is not impact. A count of people or assets in a hazard footprint does not imply harm | @wrynearson, @p-phung, @arunissun, @arnauroviramuntada |
| Montandon identifies forecasts, and keeps the class of the item (Hazard, Exposure, Impact) | @arnauroviramuntada (20 October), @arunissun |
| Target for the current phase: up to Level 2 | @arnauroviramuntada: "consolidate Montandon up to Level 2"; @arunissun: "target Level 2" |
| Level 2 applies only to hazards that have forecasts. The minimum fields can differ per hazard type | @arunissun; @arnauroviramuntada; §9.2 (earthquakes) |
| Exposure is a **separate class** (option 2c), not a value inside Impact | @arunissun (20 November audit): only a separate class lets the schema require the hazard link and the threshold; agreed on 26 November |
| The work is split in four chunks, with a target for the first two (§7.2) | @arnauroviramuntada and @emmanuelmathot, 26 November |
| Levels 3 and 4 are not in the current phase | @arnauroviramuntada: "in later phases"; @arunissun: Level 3 only as an experiment, Level 4 as links |

The two topics run as **parallel tracks** (@arnauroviramuntada, 20 October): exposure and impact is mainly an
ontology question; forecast is mainly a metadata question.

**Open:** the questions in §10.

![Risk is where hazard, exposure and vulnerability overlap, and capacity reduces it. Montandon today covers the phase after an event; the proposal extends toward the phases before an event](img/risk-model/risk-intro.svg)

## 2. Three meanings of "hazard"

The word "hazard" has three meanings. The question "can a hazard exist without an event?" mixes them.

| | Hazard **occurrence** (case A) | **Outlook** (case C) | **Baseline** hazard (case B) |
|---|---|---|---|
| Example | Cyclone NOUL-26 track, 26 July 2026 | "Less rain than normal is likely in the next three months" | 1-in-100-year flood depth map of Nepal |
| Time | A date, or a forecast valid time with an issue time | A validity period, with an issue time | No occurrence time |
| Content | The position or the intensity of one hazard | The probability of conditions, compared with normal | The intensity for a return period, an annual probability, or a hazard class made from them |
| Becomes an event? | Yes, or it is one already, or it dissipates | Never. But it changes the odds of many events | Never. It is a statistic over many possible events |
| Sources | GDACS, USGS, PDC, IBTrACS | WMO Global Seasonal Climate Update, GloFAS seasonal outlook, fire danger forecasts (GWIS) | JRC flood hazard maps, GEM seismic hazard, GIRI, ThinkHazard! |
| In Montandon today | Yes | No | No |

![Three cases. An occurrence has a position at each time, observed then forecast. An outlook gives a probability over a coming period. A baseline hazard has only a return period](img/risk-model/hazard-meanings.svg)

Thus there are three cases of "hazard without an event":

- **Case A — a pre-event occurrence.** A forecast track exists, but nobody has declared an event yet.
  It becomes an event, or it dissipates.
- **Case B — a baseline hazard.** It describes a place, not an occurrence. It never becomes an event.
- **Case C — an outlook.** It describes how likely some conditions are over a coming period
  (@arnauroviramuntada, [3 December](https://github.com/IFRCGo/monty-stac-extension/pull/180#issuecomment-7382065319)).
  Many early actions for drought and food insecurity start from an outlook. An outlook is not only
  seasonal: a fire danger forecast for the next 10 days is an outlook too.

Cases A and B are a **Hazard without an event**. A qualifier must tell a baseline hazard from an
occurrence. Without it, a 100-year flood map is counted in a query such as "hazards in Nepal in 2026".
The class of case C is open: "less rain than normal" is a driver of drought, not a drought (question 18).

**A hazard class is a baseline, not a fourth case.** ThinkHazard! gives each admin unit a level: high,
medium, low or very low. For most hazards, the level is made from return periods. It is "high" when the
hazard is more than a damaging threshold at the shortest return period. For a river flood, this means more than
0.5 m of water at the 10-year return period
([ThinkHazard! method](https://gfdrr.github.io/thinkhazardmethods/)). So it is a short form of the same
statistic. For example, the river flood level of
[Nepal](https://thinkhazard.org/en/report/175-nepal/FL) is "medium", and the page explains it: a chance of
more than 20 % that a damaging flood occurs in the next 10 years. It needs no new class and no subclass,
only a baseline hazard item with a label in place of a number, for example in the existing
`severity_label` (question 20). ThinkHazard! gives the levels of a country or an admin unit as
[JSON](https://thinkhazard.org/en/report/175.json), so a link can be sufficient: a copy is not necessary.

## 3. A risk function with an open signature

The UNDRR defines disaster risk as the potential loss "determined probabilistically as a function of
hazard, exposure, vulnerability and capacity"
([UNDRR terminology](https://www.undrr.org/terminology/disaster-risk)). We write it as a function with
an **open signature**:

```text
Risk = f(Hazard, Exposure, [Vulnerability], [Capacity], ...)
```

Hazard and exposure are always present. The other arguments are optional. Each framework is **one
implementation** of `f`. Each one selects its arguments and draws its own boundaries between them:

| Implementation of `f` | Arguments | How it partitions |
|---|---|---|
| UNDRR | hazard, exposure, vulnerability, capacity | four terms |
| INFORM Risk | (hazard & exposure), vulnerability, lack of coping capacity | hazard and exposure in one dimension; social vulnerability |
| IPCC AR5 | hazard, exposure, vulnerability | vulnerability includes "lack of capacity to cope and adapt" |
| Loss models (RDLS, GEM) | hazard, exposure, fragility | physical vulnerability (damage curves) |
| Rapid people-in-need estimate (§4) | hazard footprint, exposed population, vulnerability factor | per admin unit |

![Grid of the arguments of the risk function that each framework uses](img/risk-model/risk-function.svg)

**Consequence for Montandon:** Montandon stores the **arguments**. The analysis selects `f`.
This matches the position from the 23 September call: analytical frameworks belong to specialised
processors, and Montandon collects, structures and documents the source data.

A dataset that one framework calls "vulnerability" and another calls "coping capacity" is then a
value to discuss. It is not a change of the model.

## 4. The key test, and what people in need requires

### 4.1 Is the data tied to a hazard?

Use this test: **if the hazard footprint changes, does the number change?**

![People and buildings inside a hazard footprint are exposure; all of them are context](img/risk-model/key-test.svg)

| Figure | Tied to a hazard? | Concept |
|---|---|---|
| 103 M people in the 39 kt wind field (GDACS `pop39`) | Yes | Exposure |
| 12 hospitals in the flood extent | Yes | Exposure |
| 1200 deaths reported | Yes | Impact |
| WorldPop population grid of Nepal | No | Context (§5.2) |
| 40 % of a district below the poverty line | No | Context — vulnerability |
| 0.3 physicians per 1000 people | No | Context — coping capacity |
| Admin boundaries (CODs) | No | Context |

**Exposure is where the two kinds of data meet:**
`Exposure = hazard footprint ∩ population or assets`.

Exposed elements are people **and** assets: buildings, infrastructure (roads, bridges, hospitals, schools,
ports, airports, power plants), crops and livestock. The Montandon
["Exposure Category" taxonomy](taxonomy.md#exposure-category) already lists them. A people-in-need
estimate uses only the people part of the exposure.
This is why INFORM puts "Hazard & Exposure" in one dimension. It is also why the 23 September
call noted that "the exposure and hazard link is pretty obvious".

### 4.2 How people in need is estimated

The humanitarian chain is: total population → exposed → affected → **in need** → targeted → reached.

![Schematic funnel from total population to people reached, with the data that feeds each stage](img/risk-model/pin-funnel.svg)

There are two families of method:

| | Assessment-based | Rapid, model-based |
|---|---|---|
| Used by | OCHA HNO, JIAF 2.0 | Anticipatory action, DREF, first 72 hours |
| When | Weeks after the event | Before the event (forecast) or in the first days |
| Method | Severity per area and population group, from needs assessments | Exposure per intensity band, multiplied by a vulnerability factor |
| Role of Montandon | Very small (field survey data) | **This is the Montandon case** |

A simple form of the rapid method, per admin unit:

```text
PIN(admin) = sum over intensity bands b of
             exposed_population(admin, b) × p_need(b, vulnerability(admin))
```

| Input | Concept | In Montandon today? |
|---|---|---|
| Hazard footprint with intensity bands | Hazard | Yes |
| Exposed population per band | Exposure | Partly (GDACS, filed as impact) |
| Population grid, vulnerability, admin boundaries | Context | No |
| Past impacts, to calibrate `p_need` | Impact | **Yes** — the impact archive is a strong asset |

**Consequence:** a people-in-need estimate needs exposure at the time of the event **and**
vulnerability data that exists before the event. An event-only Montandon gives the first input and
the calibration data. It does not give the second input.

## 5. The ontology

### 5.1 Concepts and relations

```mermaid
flowchart LR
    Response[Response]
    Event([Event])
    Hazard[Hazard<br/>occurrence or baseline]
    Exposure[Exposure<br/>= footprint ∩ people, assets]
    Impact[Impact]
    Need[People in need<br/>estimate]
    Context[(Context<br/>population · assets<br/>vulnerability · coping capacity)]

    Response == addresses ==> Event
    Event -. groups .-> Hazard
    Hazard == "footprint of" ==> Exposure
    Hazard -. causes .-> Impact
    Exposure -. "is the base of" .-> Impact
    Exposure == "input to" ==> Need
    Impact -. "calibrates (past events)" .-> Need
    Response -. informs .-> Impact
    Context -. "population, assets in" .-> Exposure
    Context -. "vulnerability, coping" .-> Need
```

- **Thick arrow = mandatory:** every instance of the source concept must have this relation.
  **Dashed arrow = optional.**
- Mandatory relations: a Response addresses an Event; an Exposure always refers to a Hazard;
  a People-in-need estimate always uses an Exposure. All other relations are optional.
- **Relations are links.** Two linked concepts do not share a data model.
- **Forecast is a qualifier, not a concept.** It applies to Hazard, Exposure, Impact and People in need.
  It carries an issue time and a valid time (`monty:forecast`, #110 option 1b).
  §8.3 proposes a more general form: a temporal status for each item, derived from its time fields.
- **Context has no stored link** to an event or a hazard. It is found at query time, by location or by country.

### 5.2 Context: data that is not tied to a hazard

Population grids, poverty indices, coping indicators and admin boundaries are not tied to a hazard.
Montandon calls this concept **Context**: the conditions of a place or a population that do not depend
on a hazard.

![Context as stacked layers: admin boundaries, population, buildings and infrastructure, vulnerability, coping capacity. A hazard footprint cuts the population and building layers; the cut is exposure](img/risk-model/context-layers.svg)

The term comes from the JIAF 2.0 pillar "Context": the political, socio-cultural, economic, demographic,
security and infrastructure characteristics of the area. Humanitarian analysts know it, and it does not
belong to one risk framework.

**A note on the word "exposure".** In risk modelling, "exposure" often means the inventory of people or
assets in an area, before any hazard footprint is applied. The
[RDLS exposure component](https://docs.riskdatalibrary.org/en/1.0/reference/schema/exposure/) and the
[CLIMADA exposures](https://climada-python.readthedocs.io/en/v5.0.0/tutorial/climada_entity_Exposures.html)
use it this way, and so does PAGER internally. The 20 October review in #110 recommends two precise terms
to avoid this ambiguity: **population and asset inventories**, and **hazard exposure**. This document uses
them as follows:

- **Context** holds the population and asset inventories (with the other data not tied to a hazard).
- **Exposure** always means hazard exposure: the part of the inventories inside a hazard footprint,
  for a stated intensity threshold. The hazard need not be an event (§2, case B).

The link to a hazard is mandatory. The footprint geometry is not. A hazard item can be a point that
gives a location and no extent, and a source can publish an exposure figure without its footprint.
In these cases, the Exposure item keeps the spatial and method information that the source gives,
and it states that the footprint is not available. Such a figure cannot be checked or computed again.
The source review in [#169](https://github.com/IFRCGo/monty-stac-extension/issues/169) must count
these cases (see also question 8).

Context is a **main** input of a people-in-need estimate (§4.2). It is not secondary data.

**"Context" is not an INFORM term.** INFORM Risk puts this data in two dimensions: *Vulnerability* and
*Lack of coping capacity*. INFORM Severity uses three dimensions: *Impact of the crisis*, *Conditions of
affected people*, *Complexity of the crisis*. The glossary (§6) shows the INFORM terms next to Context.

### 5.3 Vulnerability and coping capacity: concepts, or kinds of Context?

If Context holds population, poverty and coping indicators, two answers are possible:

- **Kinds of Context.** Vulnerability and coping capacity are categories of Context data.
  - For: fewer concepts. The partition of each framework (§3) becomes a category value.
  - Against: they are less visible than Hazard and Exposure.
- **Concepts of their own.** Vulnerability and Coping capacity are at the same level as Hazard and Exposure.
  - For: this matches the INFORM picture that the partners prefer.
  - Against: a dataset on the boundary (for example health access) forces a choice that another framework does not make.

In both answers, the glossary gives Vulnerability and Coping capacity one precise definition each.

### 5.4 Forecast exposure and forecast impact

Two questions are independent, and one figure answers the two:

- **What does the figure count?** This gives the **class**: Hazard, Exposure or Impact.
- **When is it true?** This gives the **time status**: observed, forecast or baseline.

![Grid with the classes Hazard, Exposure and Impact as columns, and observed, forecast, outlook and baseline as rows, with a cyclone example in each cell](img/risk-model/class-and-time.svg)

The change from "observed" to "forecast" moves a figure to a different row. It never moves it to a
different column. In particular, **a forecast impact is not an exposure**. The two are about the future,
but they do not count the same thing:

| | Forecast exposure | Forecast impact |
|---|---|---|
| One person or house is counted if ... | it is in the area where the hazard is expected | a model expects that the hazard harms or destroys it |
| Needs | the expected hazard area, and a population or asset dataset | the same, **and** a vulnerability: how people and buildings resist |
| Example | GDACS `pop39` for a forecast track point | Houses that a typhoon model expects to be completely destroyed (510, Netherlands Red Cross); people that a model expects to be displaced (IDMC) |
| A common error | To read it as "people who will be affected" | To add it to the reported impact of the same event |

The step from exposure to impact is the vulnerability, for a forecast as for an observation. Thus the
test of the [Exposure ↔ Impact boundary rules](exposure-impact-boundary.md) does not change.

**Level 2 includes the three classes**: forecast hazard, forecast exposure and forecast impact. The same
dimension applies to People in need, if this class is added (Level 3). It does not apply to a Response: a
planned action is a plan, not a forecast, and `monty:response_detail` has the status `planned`.

**The Event is open** (question 22). The glossary (§6.1) says that an event can be "observed or forecast", but
§2 says that a forecast hazard can exist before anybody declares an event. The two do not agree.

GDACS shows that the question is real. Episode 1 of the event of cyclone NOUL-26 (`1001294`) is
the first advisory, of 23 July 2026 at 06:00. The storm was then a tropical depression over the sea, with no country and no
people in its wind field. All the other points of that advisory were forecasts, with people in the Philippines
and in China. The storm itself was observed, but its effect on land was only forecast.

### 5.5 Losses by return period

Some sources publish a loss that is not the loss of an event, for example the displacement models of
IDMC and the loss models of GEM and CIMA. This is how to read them. The figures are illustrative:

| A flood of this size occurs on average ... | Chance in each year | Loss in this town |
|---|---|---|
| one time in 10 years | 10 % | 1 million USD |
| one time in 100 years | 1 % | 20 million USD |
| one time in 1000 years | 0.1 % | 100 million USD |

- **Return period:** "1 in 100 years" is a chance of 1 % in each year. It is not a date, and two such
  floods can occur in two consecutive years.
- **Loss exceedance curve:** the line through the points of this table. It answers "what is the chance
  that the loss of one year is more than X?".
- **Probable maximum loss:** one point of the curve. Here, the 100-year loss is 20 million USD.
- **Average annual loss:** the mean loss per year over a very long time. It is the area under the curve.
  An insurer or a ministry uses it to plan a yearly budget.

The definitions follow the [UNDRR risk metrics](https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology).

Such a figure is the **result** of the risk function of §3: hazard, exposure and vulnerability, over all
the possible events. It counts an effect, so it looks like an Impact. But nothing occurred and nothing is
forecast. In a sum of impacts, it would add losses that do not exist. The options (question 19):

| Option | For | Against |
|---|---|---|
| (a) Link only: one dataset item per model release, as for Context (§8.2) | No new class. No risk of a false sum. The curve stays complete with its publisher | A query cannot read one loss value |
| (b) Impact, with the baseline qualifier of §2 | No new class. The same qualifier as for a baseline hazard | Each client must exclude these items from each sum of impacts |
| (c) A class of its own, "Risk" | The clearest meaning | One more class, for few sources. It belongs to Level 4, which is not in the current phase |

First proposal: option (a). It decides nothing that is difficult to change later.

### 5.6 Food insecurity: exposure, impact or people in need?

IPC and FEWS NET publish the number of people in each phase of food insecurity, for now and for a coming
period. It is tempting to read it as an exposure. The counting rule says that it is not:

> One person is counted in Phase 3 (Crisis) if the household has food consumption gaps, or can eat only
> by selling what it needs to make a living.

This is a **condition** of the household, not a location. FEWS NET notes that households in one area can be
in different phases ([IPC scale, FEWS NET](https://fews.net/about/integrated-phase-classification)). The
exposure is a different figure, one step before:

| Figure | Class |
|---|---|
| People who live in the area of the drought | Exposure |
| People in IPC Phase 3 or above | Impact, or People in need: open (question 21) |
| The same figure for the next season | The same class, with the status "forecast" |

Two points make the choice between Impact and People in need difficult:

- **Several causes.** Drought, conflict and prices act together. An Impact has `monty:hazard_codes`, and here
  there is often no single hazard.
- **It is already an analysis.** Partners make the phase figures from many inputs. Phase 3 and above is often
  used as the number of people who need urgent food assistance, which is near to People in need (§4.2).

## 6. Glossary and crosswalk

### 6.1 Montandon terms next to other frameworks

| Montandon term | Definition (draft) | UNDRR | INFORM | JIAF 2.0 | RDLS | IPCC AR5 |
|---|---|---|---|---|---|---|
| Event | A real-world disaster occurrence, observed or forecast, as reported by a source | hazardous event, disaster | crisis (Severity) | shock | event | — |
| Hazard, occurrence | A hazard process at a given time and place, with an intensity. Observed or forecast | hazardous event | Natural, Human hazard | shock | hazard footprint | hazard |
| Hazard, baseline | The probability or return period of a hazard intensity at a place. No occurrence time | hazard | Hazard & Exposure (hazard part) | — | hazard | hazard |
| Exposure (hazard exposure) | People or assets inside a hazard area, for an intensity threshold | exposure | Hazard & Exposure (exposure part) | — | exposure (with a hazard footprint) | exposure |
| Context | Conditions of a place or a population that do not depend on a hazard. Includes the population and asset inventories | — | Vulnerability; Lack of coping capacity | context | exposure (inventory) | — |
| Vulnerability | Social and economic conditions of a population that increase the harm | vulnerability | Vulnerability | context; humanitarian conditions (in part) | vulnerability (**physical**) | vulnerability (includes lack of coping capacity) |
| Coping capacity | Ability of institutions and infrastructure to absorb the shock | capacity, coping capacity | Lack of coping capacity (inverse) | humanitarian conditions: coping mechanisms (households) | — | inside vulnerability |
| Impact | Observed or estimated effect of a hazard on people or assets | disaster impact, loss | Impact of the crisis (Severity) | impact | loss | impact |
| People in need | Estimated number of people who need assistance | — | Conditions of affected people (Severity) | humanitarian conditions → people in need | — | — |
| Response | An action taken, or a product made, in response to an event | response | — | — | — | — |
| Forecast (qualifier) | A figure about a future valid time, with an issue time | early warning | INFORM Warning (in development) | forecast needs | analysis type | projection |

Two traps:

1. **Social or physical vulnerability?** INFORM means social vulnerability: indices per country or admin
   unit. RDLS and engineering mean physical vulnerability: damage curves per building type. The proposed
   Montandon meaning is **social**. Physical vulnerability is out of scope for now.
2. **Past impacts can be an input to vulnerability.** INFORM uses "recent shocks" as a vulnerability
   indicator. The Montandon impact records can feed such an indicator. They stay Impact records.

### 6.2 Montandon terms in the STAC collections

This table shows **where** each concept lives in STAC, and **how** it links. It does not define fields.
Names in *italics* are working names.

| Term | Level (§7) | STAC role | Collections | Detail object | `monty:hazard_codes` | Time |
|---|---|---|---|---|---|---|
| Event | 0 | `event` + `source` or `reference` | `<source>-events` | — | required | occurrence |
| Hazard, occurrence | 0 | `hazard` | `<source>-hazards` | `monty:hazard_detail` | required | occurrence; `monty:forecast` if forecast |
| Hazard, baseline | 4 | `hazard` | `<dataset>-hazards` | `monty:hazard_detail` + *baseline qualifier* | required | validity period |
| Exposure | 1 | *`exposure`* | `<source>-exposure` | *`monty:exposure_detail`* | required | time of its hazard |
| Context | 4 | `context` | one per dataset, for example `worldpop-population`, `inform-risk` | *`monty:context_detail`*, + [product extension](https://github.com/stac-extensions/product) | **not required** | release or reference year |
| Vulnerability, Coping capacity | 4 | a category of Context, **or** their own roles (§5.3) | as Context | as Context | not required | as Context |
| Impact | 0 | `impact` | `<source>-impacts` | `monty:impact_detail` | required | period of the estimate |
| People in need | 3 | *`need`* | `<workflow>-need` | *to define* | required | time of the estimate; `monty:forecast` if before the event |
| Response | 0 | `response` | `<source>-response` | `monty:response_detail` | required | publication or action window |
| Forecast | 2 | — (qualifier) | — | `monty:forecast` | — | issue time, valid time |

| Relation | Meaning | Carried by | Level |
|---|---|---|---|
| Hazard → Event | the occurrence belongs to the event | `related` link with `roles: ["event"]`; query-time correlation for pre-event items (§8.1) | 0, 2 |
| Exposure → Hazard | exposure to this hazard and threshold. The footprint geometry is optional (§5.2) | `related` link with `roles: ["hazard"]`, **required** | 1 |
| Exposure → Context | the population or asset data used to compute the exposure | `derived_from` link | 1, 4 |
| Impact → Hazard | effect of this hazard | `related` link with `roles: ["hazard"]` | 0 |
| Impact → Response | figure taken from a response product | `derived_from` link | 0 |
| People in need → inputs | exposure, context and impacts used, with their versions | `derived_from` links (external URL if the input is not in Montandon) | 3 |
| Context ↔ Hazard, Event | the context of a place | **no stored link**: query by location or `monty:country_codes` | 4 |
| Response → Event, Hazard | what the response addresses | as today ([Response](README.md#response)) | 0 |

## 7. Levels of integration

The options are a **ladder**. Each level adds concepts to Montandon. The partners choose a **target level**
and a path to it. The levels are mostly cumulative. Level 3 can come without level 2.

![Roadmap of the five integration levels; each level is a place to stop, and level 2 is optional](img/risk-model/level-roadmap.svg)

| Level | Montandon holds | What it adds | Rules relaxed | New pipelines | People-in-need support | Main risk |
|---|---|---|---|---|---|---|
| **0 — Today** | Events, hazards, impacts, responses | — (exposure filed as impact, `potentially_affected`) | — | — | Low | Exposure read as impact (credibility) |
| **1 — Event-linked exposure** | + Exposure for event occurrences | Exposure separate from impact | None | Migrate GDACS, CEMS, USGS PAGER | Exposure available | Small |
| **2 — Pre-event occurrences** | + forecast hazards, exposure and impact before an event exists | Anticipatory action | "A hazard is always linked to an event" (forecasts) | Forecast feeds (GDACS, PDC) | Early exposure | Links only at query time |
| **3 — Analytical results** | + people-in-need estimates, linked to their inputs and versions | North-star figure in the catalogue | None | Write-back from notebooks (open decision, 16 September call) | Result stored | Montandon publishes a people-in-need figure: accountability |
| **4 — Context catalogue** | + Context (population, vulnerability, coping, boundaries) + baseline hazards | Preparedness with no active event | "A hazard is always linked to an event" (baseline hazards); `monty:hazard_codes` required (not for Context) | Yearly harvests (INFORM, WorldPop, CODs, hazard maps) | All inputs in one place | Scope change; duplicate of INFORM, HDX, RDL catalogues; drift to IFRC-specific needs |

```mermaid
flowchart LR
    Event([Event]):::l0
    Hazard[Hazard<br/>occurrence]:::l0
    Impact[Impact]:::l0
    Response[Response]:::l0
    Exposure[Exposure]:::l1
    Forecast{{forecast<br/>qualifier}}:::l2
    Need[People in need]:::l3
    Context[(Context)]:::l4
    Baseline[Hazard<br/>baseline]:::l4

    Response ==> Event
    Event -.-> Hazard
    Hazard -.-> Impact
    Hazard ==> Exposure
    Exposure -.-> Impact
    Forecast -.-> Hazard
    Forecast -.-> Exposure
    Forecast -.-> Impact
    Exposure ==> Need
    Impact -.-> Need
    Context -.-> Need
    Context -.-> Exposure
    Baseline -.-> Exposure

    classDef l0 fill:#86b6ef,stroke:#5598e7,color:#0d1f33
    classDef l1 fill:#5598e7,stroke:#2a78d6,color:#0d1f33
    classDef l2 fill:#2a78d6,stroke:#1c5cab,color:#fff
    classDef l3 fill:#1c5cab,stroke:#104281,color:#fff
    classDef l4 fill:#104281,stroke:#0d366b,color:#fff
```

Colours: light blue = level 0, darkest blue = level 4.
Thick arrow = mandatory relation. Dashed arrow = optional relation (see §5.1).

### 7.1 The arguments, per level

**Level 1** closes the credibility gap raised in #110: 103 million people in a wind field must not read
as 103 million people affected. It changes no rule. It is a precondition for every higher level.

**Level 2** supports anticipatory action. The data keeps its current shape (occurrences). The cost is
forecasts that never become events. They stay as items with no event, and a client finds related events
at query time (§8.1).

**Level 3** puts the north-star figure in the catalogue, but Montandon does not harvest the baselines.
The inputs stay external and are cited with their versions. The cost is accountability. A people-in-need
figure published by Montandon will be used as an official figure.

The production analysis ([#110](https://github.com/IFRCGo/monty-stac-extension/discussions/110#discussioncomment-18663095))
recommends Level 3 **only as an experimental collection**: labelled modelled and experimental, versioned,
and not presented as official IFRC figures. It sets four conditions first:

| Condition | Meaning |
|---|---|
| Level 1 is stable | Exposure is stored as its own concept. Otherwise an estimate starts from mislabelled input |
| Provenance | Each estimate records its method and version, and its inputs and their versions (`derived_from` links) |
| A named accountable owner | One team answers for the method and its results |
| Back-testing | The method is tested on past events with the impact archive, and its skill is published first |

**Level 4** gives all the inputs in one catalogue, and supports preparedness when no event is active.
It is the largest change of scope. Montandon has historically focused on event data. Each new dataset
adds quality work, and the event list itself is not complete yet. INFORM, HDX and the Risk Data Library
already publish many of these datasets.

The production analysis recommends **links before hosting**: Montandon points to the Context datasets
of their publishers (for example WorldPop, which has its own STAC API), and hosts a dataset only when a
use case cannot work with a link. Hosting data is a scope and cost decision of its own
([#178](https://github.com/IFRCGo/monty-stac-extension/issues/178)).

### 7.2 Agreed split and targets (26 November 2026)

The partners agreed to split the work in four chunks, one for each level above Level 0:

| Chunk | Level | Content | Target | Status |
|---|---|---|---|---|
| 1 | 1 | Event-linked exposure: exposure is a class of its own, separate from impact | Q1 2027, Monty STAC extension v2.0 | Started, with this proposal, in [pull request #180](https://github.com/IFRCGo/monty-stac-extension/pull/180) |
| 2 | 2 | Pre-event occurrences: forecast hazards, forecast exposure and forecast impact, before an event exists (§5.4). The examples include one cyclone and one outlook, for example the GloFAS seasonal outlook | Q2 2027, Monty STAC extension v2.1 | Next. One pull request, after chunk 1 |
| 3 | 3 | Analytical results: people-in-need estimates | To be defined | Not started |
| 4 | 4 | Context catalogue: population, vulnerability, coping capacity | To be defined | Not started |

Working mode:

- Each chunk has its own pull request and its own tracking issue. The review is asynchronous.
- The blocking points go to the partner meetings.
- For each chunk, the specification comes first: the schema, the source documents and the worked
  examples. The transformers follow the specification, and the examples are the test.
- This document is a proposal, not a normative text. The agreed content moves to the
  specification with each chunk, and the specification is the reference.

## 8. Supporting choices

### 8.1 Pre-event items: link at query time

A pre-event item does not store a link to an event. The
[dynamic correlation](stac-api/correlation_algorithms.md) finds related items at query time
(hazard codes, countries, time, and optionally location).

- One forecast can match several events (for example one event per country). This is the reality. It is not
  an error. A client that wants one best match needs a ranking.
- The result depends on the correlation rules. Thus the correlation query must be **named and versioned**,
  and an analysis must record the version that it used.

### 8.2 Context datasets in STAC

A Context dataset is a **dataset**, not a stream of records. It is one item per dataset release (or per
country, if the dataset is large), with raster (COG) or table (Parquet) assets. It is not one item per
indicator and per admin unit.

The [product extension](https://github.com/stac-extensions/product) can describe the product family
(`product:type`) and the release cadence (`product:timeliness`, for example `P1Y` for a yearly release).
It describes packaging and distribution, not meaning. Its maturity is "Proposal".
`product:status` overlaps `monty:response_detail.status`. Do not use it before this overlap has a rule.

### 8.3 Temporal status from the STAC time fields (proposal)

A comment of 25 November on §5.1 proposes a **temporal status** for each item of each class, and not a
qualifier for forecasts only: future prediction, current or past estimate, hypothetical scenario
(question 12). This section proposes one way to do it. It is an option for the partners, not a decision.

**The idea:** do not add a status field. Give each item its time fields, and derive the status from them.
STAC already has the necessary fields:

| Question | Field | Defined in |
|---|---|---|
| What time is the figure about? | `datetime`, or `start_datetime` and `end_datetime` | STAC core |
| When did the source publish it first? | `published` | [timestamps extension](https://github.com/stac-extensions/timestamps) |
| Until when is it valid? | `expires` | timestamps extension |
| When did the source remove it? | `unpublished` | timestamps extension |
| When was the Montandon record made, and changed? | `created`, `updated` | STAC core |
| For a forecast: what is the issue time, and the lead time? | `forecast:reference_datetime`, `forecast:horizon` | [forecast extension](https://github.com/stac-extensions/forecast) |

**The rule:**

| Temporal status | Rule | Fields necessary |
|---|---|---|
| Future prediction | The item has an issue time, and its `datetime` is after the issue time | `datetime`, `forecast:reference_datetime` |
| Current or past estimate | The `datetime` of the item is not after its `published` time | `datetime`, `published` |
| Hypothetical scenario | The time fields cannot give this status. An explicit marker is necessary (the baseline qualifier of §2) | — |

The examples of the comment, and the two worked examples of §9:

| Item | `datetime` (about) | Issue or `published` time | Status |
|---|---|---|---|
| NOUL-26 forecast track position (§9.1) | 27 Jul 2026 00:00 | issued 26 Jul 2026 00:00 (`forecast:horizon` = `PT24H`) | Future prediction |
| Seasonal rainfall outlook (§2, case C) | the period of three months | issued before the period (`forecast:reference_datetime`) | Future prediction |
| Houses that a typhoon model expects to be destroyed (§5.4) | the time of the landfall | issued before the landfall | Future prediction |
| PAGER fatalities, us6000pi9w (§9.2) | 7 Jan 2025 01:05 | published after the earthquake | Past estimate |
| National Society assessment | the period assessed | published after the period | Past estimate |
| Satellite-derived flood extent | the acquisition time | published after the acquisition | Past estimate |
| 1-in-100-year flood map | no occurrence time | release date | Hypothetical scenario (explicit marker) |

**For:**

- No new vocabulary to agree on. The status cannot contradict the dates, because it comes from them.
- A forecast stays a forecast after its valid time. Its issue time does not change.
- `expires` solves a second problem: when advisory 14 replaces advisory 13, advisory 13 gets an `expires`
  time. A client can then ask for the forecasts that are in effect.
- The fields are those of the STAC ecosystem. This agrees with the first mapping in
  [#178](https://github.com/IFRCGo/monty-stac-extension/issues/178).

**Against:**

- A derived status is harder to query than a stored value: a filter must compare two dates.
- The time fields do not give the third status. STAC requires a `datetime` or a period for each item.
  A 100-year flood map thus has dates (its validity period), and only an explicit marker tells it from an
  occurrence.
- The time fields say nothing about the evidence behind a figure (question 13). PAGER, a National Society
  assessment and a satellite flood extent get the same status here. That difference is a second axis.
- In the timestamps extension, `published` in the item properties is the time of the **metadata**, not of
  the source data. Montandon needs a written rule: `published` is the first publication by the source,
  and `created` and `updated` are the times of the Montandon record.
- One item can cover an observed part and a forecast part (a cyclone track from 21 to 31 October in one
  item). The rule must say which status such an item gets.
- The maturity of the timestamps extension is "Pilot". The maturity of the forecast extension is
  "Proposal", and it is written for weather forecasts.
- The 20 November audit found none of these fields in production: no item has `published`, `expires`,
  `forecast:reference_datetime` or `forecast:horizon`. On the GDACS cyclone items, `created` is equal
  to `datetime` (the time of the track point), so `created` is not the time of the Montandon record.
  Each source transformer must fill the fields before the rule can run.
- The audit also makes one point above smaller for GDACS: production stores each cyclone track point
  as its own item, so each item gets one status.

- The rule gives the same status to a cyclone forecast and to a seasonal outlook: "future prediction". This is
  correct, but a client cannot tell the two apart. If the two need different queries, question 18 must also
  give the field that separates them. The probability of an outlook has no field today
  ([#127](https://github.com/IFRCGo/monty-stac-extension/issues/127),
  [#128](https://github.com/IFRCGo/monty-stac-extension/pull/128)).

**Safeguard:** before adoption, apply the rule to one forecast source (GDACS cyclones) and one
non-forecast source (USGS PAGER) from production. Each item must get one status, and only one. The
time fields must be added to these two sources first, because production does not have them. Decide
with the forecast fields in [#168](https://github.com/IFRCGo/monty-stac-extension/discussions/168).

## 9. Worked examples

### 9.1 Cyclone NOUL-26 up the ladder

GDACS event 1001294, episode 13 ([#110](https://github.com/IFRCGo/monty-stac-extension/discussions/110)).

![NOUL-26 population inside the 39 kt and 74 kt wind fields, observed then forecast](img/risk-model/noul26-exposure.svg)

| Level | What Montandon holds for NOUL-26 |
|---|---|
| 0 | Event and hazard items. `pop39` = 103 014 755 filed as an impact, type `potentially_affected` |
| 1 | `pop39` and `pop74` become **Exposure** items. Each one links to the hazard item and states its wind threshold (39 kt, 74 kt). The impact collection holds only effects |
| 2 | The forecast track positions (advisory 13, `actual: False`) are hazard items with `monty:forecast` (issue time 26 Jul 00:00, valid time 27 Jul 00:00). Their exposure items exist before any event is declared |
| 3 | A notebook combines the exposure per wind band with district vulnerability, and writes a people-in-need estimate per district. The item links to the exposure items and to the vulnerability dataset release that it used |
| 4 | The population grid and the district vulnerability dataset are Context items in Montandon. The notebook finds them by location |

### 9.2 Earthquake in the Southern Tibetan Plateau up the ladder

USGS event `us6000pi9w`: M 7.1, Dingri County, 7 January 2025. PAGER alert: red for economic losses,
orange for fatalities. The repository already has its [event](https://github.com/IFRCGo/monty-stac-extension/blob/main/examples/usgs-events/us6000pi9w.json),
[ShakeMap hazard](https://github.com/IFRCGo/monty-stac-extension/blob/main/examples/usgs-hazards/us6000pi9w-shakemap.json) and
[PAGER impact](https://github.com/IFRCGo/monty-stac-extension/blob/main/examples/usgs-impacts/us6000pi9w-fatalities.json) items.

PAGER population exposure by shaking intensity (MMI), from `json/exposures.json`:

| Country | MMI IV (light) | MMI V | MMI VI | MMI VII | MMI VIII | MMI IX (violent) |
|---|---:|---:|---:|---:|---:|---:|
| China | 611 107 | 145 506 | 61 485 | 27 679 | 6 964 | 2 998 |
| Nepal | 19 339 548 | 1 942 | 0 | 0 | 0 | 0 |
| India | 96 979 504 | 4 | 0 | 0 | 0 | 0 |
| Bangladesh | 13 802 713 | 0 | 0 | 0 | 0 | 0 |
| Bhutan | 131 747 | 0 | 0 | 0 | 0 | 0 |
| All countries | 130 864 619 | 147 452 | 61 485 | 27 679 | 6 964 | 2 998 |

![Population exposed by shaking intensity for earthquake us6000pi9w, log scale](img/risk-model/tibet-mmi-exposure.svg)

| Level | What Montandon holds for the earthquake |
|---|---|
| 0 | Event, ShakeMap hazard, and two PAGER impact items: 858 fatalities and USD 1 billion of losses, both `modelled`. `exposures.json` is only an asset. It is not mapped |
| 1 | One **Exposure** item per country and MMI level, linked to the ShakeMap hazard. The 130.9 million people at MMI IV felt light shaking. They were not harmed. As an exposure, this figure cannot be read as an impact. The reported toll (126 deaths, Chinese authorities) and the PAGER estimate (858) are both Impact items. Their provenance is different (`primary` vs `modelled`) |
| 2 | **Not applicable.** An earthquake is not forecast. This is why level 2 is optional: for some hazard types, it adds nothing |
| 3 | A people-in-need estimate uses the exposure at MMI VI and above. Here the main vulnerability factor is **physical**: PAGER notes that most people live in "adobe block and unreinforced brick" buildings. Social vulnerability (§6.1) is a second factor |
| 4 | Context holds the population grid and building-stock data for the region. A seismic hazard map of the Himalaya (GEM) is a **baseline hazard**: a hazard without an event. INFORM has no subnational model for Nepal (§11) |

What this example adds to NOUL-26:

- **Level 2 depends on the hazard type.** Cyclones and floods have forecasts. Earthquakes do not.
- **Exposure crosses borders.** The event is in China, but most of the exposed people are in India and Nepal.
  Exposure items per country make this visible.
- **Physical vulnerability matters.** For earthquakes, building type drives the harm. The decision to use
  only social vulnerability (§6.1, question 3) must consider this case.
- **Secondary hazards.** PAGER reports landslides and liquefaction. They are concurrent hazards of the same event.

## 10. Questions for the partners

The answers so far come from #110: the production analysis of 29 September
([answers](https://github.com/IFRCGo/monty-stac-extension/discussions/110#discussioncomment-18663518),
[new questions](https://github.com/IFRCGo/monty-stac-extension/discussions/110#discussioncomment-18663599))
and the review of 20 October
([comment](https://github.com/IFRCGo/monty-stac-extension/discussions/110#discussioncomment-19063320)).

| # | Question | Answers so far | Status |
|---|---|---|---|
| 1 | What is the **target level**, and what is the path to it? | Level 2 for the current phase. Path: Level 1 first (reclassify PDC, split GDACS, move DREF at-risk figures, add PAGER exposure, re-type PAGER alert bins), then the forecast qualifier, starting with GDACS cyclones. The 20 November audit adds two items to the path: correct the CEMS population totals, and stop the use of the Charter mapped area as the hazard severity. The PAGER alert items are removed, not re-typed | **Agreed** (26 November): Level 1 in v2.0 for Q1 2027, Level 2 in v2.1 for Q2 2027 (§7.2) |
| 2 | How is exposure represented: interim value in Impact (2b), or separate class (2c)? | First answer: 2b as an interim step. After the 20 November audit: 2c is the target, because the exposure figures have four different shapes (GDACS, PDC, PAGER, CEMS) and only a separate class lets the schema require the hazard link and the threshold | **Agreed** (26 November): separate class (2c). The source review continues in [#169](https://github.com/IFRCGo/monty-stac-extension/issues/169) |
| 3 | Which forecast fields, and where? A `monty:forecast` object, the STAC `forecast` extension, or both? Which fields are mandatory per hazard type? | Proposed table of forecast metadata (20 October). First mapping to the STAC `forecast` extension in #178 | Open, [#168](https://github.com/IFRCGo/monty-stac-extension/discussions/168) |
| 4 | Are Vulnerability and Coping capacity concepts of their own, or kinds of Context (§5.3)? | Concepts of their own: this matches INFORM, and they are separate inputs of a people-in-need estimate. Counterpoint (25 November comment): if the Context categories follow JIAF 2.0 (question 14), vulnerability and coping capacity go across the categories | Two positions; open |
| 5 | Does Vulnerability mean **social** vulnerability in Montandon (§6.1)? | Yes, but reserve a name for physical vulnerability (building stock). PAGER results already include physical vulnerability, so they are modelled Impact, not exposure | One answer; to confirm |
| 6 | For Level 3: who is accountable for a people-in-need figure that Montandon publishes? | A named owner per method. Montandon stores inputs and results unaltered, with the version trail. The partners' governance decides if a figure is official | One answer; Level 3 is not in the current phase |
| 7 | For Level 4: which Context datasets are necessary, and which stay with their publishers (INFORM, HDX, RDL)? | Few datasets, all linked, none hosted: population (WorldPop or GHSL), admin boundaries (OCHA CODs), vulnerability (INFORM, HDX HAPI), hazard maps (JRC, GEM — GEM needs a licence review) | One answer; Level 4 is not in the current phase |
| 8 | Are Hazard and Exposure for physical hazards only? Epidemics, road accidents and fires have no footprint (72 % of DesInventar events are disease outbreaks) | — | New |
| 9 | Which `estimate_type` values can be trusted? GDACS marks modelled figures as `primary` | — | New |
| 10 | How are "affected" figures defined? Do the populations overlap? Is total affected the sum of directly and indirectly affected? | — | New (20 October review) |
| 11 | Does Montandon stay a catalogue of metadata and links, or also store harmonised copies of hazard data? Who pays and operates the store? | — | New, [#178](https://github.com/IFRCGo/monty-stac-extension/issues/178) |
| 12 | Is forecast one value of a **temporal status** that each item of each class carries (future prediction, current or past estimate, hypothetical scenario), and not a qualifier for forecasts only (§5.1)? Is the baseline qualifier (§2) a value of the same status? | Proposal in §8.3: derive the status from the STAC time fields (core, timestamps and forecast extensions). The hypothetical scenario needs an explicit marker | New (25 November comment), related to question 3 |
| 13 | Does each item record the **evidence** behind its figure (direct observation, reported, modelled, inferred, analysed, mixed, unknown)? What is the relation to `estimate_type`? | — | New (25 November comment), related to question 9 |
| 14 | Which categories structure Context? A comment of 25 November proposes JIAF 2.0 as the reference (five areas: human, financial, natural, social and political, physical), with three principles: hazard independence, temporal relevance, analytical interoperability. How does Montandon record that Context changes with time (§8.2)? | Hazard independence is the definition of §5.2. Interoperability agrees with §3: Montandon stores the inputs, and the analysis selects the method. The categories and the release frequency are open | New (25 November comment); Level 4 is not in the current phase |
| 15 | CEMS and Charter items have no `monty:src_event_id`: the activation code is only in the item identifier. Is the activation code the source event identifier? | Yes, proposed by the 20 November audit: without it, a query for all the items of one activation by source identifier returns nothing | New (20 November audit) |
| 16 | How does Montandon record the versions of a product (CEMS `-m1`, `-m2`), and the three times of a satellite product (start of the event, image acquisition, delivery of the map)? | A version number and a link to the replaced version, so that a query keeps only the last valid version. Related to §8.3 | New (20 November audit) |
| 17 | Hazards with an extent and no intensity scale (flood extent, burnt area, storm surge zone): what is the threshold of their exposure figure? | No threshold is required. The intensity fields are optional, and they go together. With no intensity, `area_definition` is required: the definition of the area in the words of the source, or `not given by the source`. This also covers the PDC figures, which have a hazard zone and no intensity | **In the draft** (16 December), to confirm in the review of #180 |
| 18 | Is an **outlook** (§2, case C) a Hazard item, or a kind of Context? Which field separates it from the forecast of one hazard? | — | New (@arnauroviramuntada, 3 December). To decide before chunk 2 |
| 19 | Where do **losses by return period** go (§5.5): link only, Impact with the baseline qualifier, or a class of their own? | First proposal: link only | New (IFRC source list) |
| 20 | Does a baseline hazard item accept a **hazard class** (ThinkHazard!: high, medium, low, very low) in place of a return period (§2)? | First proposal: yes, as a label, with no new class. Level 4, not in the current phase | New (IFRC source list) |
| 21 | Is the number of people in an **IPC phase** an Impact or People in need (§5.6)? Is `monty:hazard_codes` required when no single hazard is the cause? | It is not an exposure: the phase is a condition of the household. The rest is open. Related to question 8 | New (IFRC source list) |
| 22 | Can an **Event** be a forecast (§5.4)? | First proposal: no. A forecast hazard exists with no event (§2, case A), and the event comes when a source reports it. **Checked on GDACS (§11): a source can report an event before landfall, and also for a storm that never reaches land.** Thus "reported by a source" does not mean "a disaster occurred", and the present glossary text (§6.1), "a real-world disaster occurrence", does not fit these events. The group must select: (a) an event is each occurrence that a source reports, also before any effect on land, or (b) an event needs an effect, and an earlier report gives only a hazard item | New (16 December), GDACS checked (16 December). To decide before chunk 2 |

## 11. Facts checked, and open points

| Fact | Status |
|---|---|
| UNDRR disaster risk: "function of hazard, exposure, vulnerability and capacity" | Checked ([UNDRR](https://www.undrr.org/terminology/disaster-risk)) |
| IPCC AR5 vulnerability includes "lack of capacity to cope and adapt" | Checked (IPCC WGII AR5 glossary) |
| JIAF 2.0 pillar "Context" covers demographic, socio-economic, infrastructure characteristics | Checked ([IASC JIAF 2.0](https://interagencystandingcommittee.org/operational-policy-and-advocacy-group/iasc-technical-manual-joint-and-intersectoral-analysis-framework-jiaf-20)) |
| JIAF 2.0: exact name of the fifth pillar (current and forecast priority needs) | **To verify** in the JIAF technical manual |
| JIAF 2.0 structures its context analysis on the Five Capitals framework (human, financial, natural, social and political, manufactured or physical) | **To verify** in the JIAF technical manual (25 November comment) |
| INFORM Severity dimensions: impact, conditions of affected people, complexity | Checked ([ACAPS](https://www.acaps.org/en/thematics/all-topics/inform-severity-index)) |
| INFORM Warning is in development | Checked ([DRMKC](https://drmkc.jrc.ec.europa.eu/inform-index)) |
| INFORM subnational models: Bangladesh and Myanmar exist; **no model for Nepal** | Checked ([DRMKC](https://drmkc.jrc.ec.europa.eu/inform-index/INFORM-Subnational-Risk)). Important for the Nepal use case |
| The MapAction method for Use Case 1 follows the rapid form of §4.2 | **To verify** with MapAction |
| Earthquake `us6000pi9w`: PAGER exposure per MMI, alert levels, building-type comment | Checked (USGS PAGER `exposures.json`, `alerts.json`, `comments.json`, read 25 September 2026) |
| Earthquake `us6000pi9w`: reported toll of 126 deaths | Checked (Chinese state media, 7 January 2025). Other sources report higher figures |
| ThinkHazard! levels come from a damaging threshold and return periods. River flood: 0.5 m at 10, 50 and 1000 years | Checked ([method](https://gfdrr.github.io/thinkhazardmethods/), [FAQ](https://thinkhazard.org/en/faq)). Not for all hazards: the landslide level comes from a susceptibility index. The levels have the licence CC-BY ([about](https://thinkhazard.org/en/about), read 16 December 2026) |
| Average annual loss is the area under the loss exceedance curve. Probable maximum loss goes with a return period | Checked, from the search extract of the [UNDRR page](https://www.undrr.org/building-risk-knowledge/risk-and-resilience/methodology) |
| IPC phase: a condition of the household; current and projected figures | Checked, from the search extract of the [FEWS NET page](https://fews.net/about/integrated-phase-classification). **To verify** in the IPC technical manual |
| GDACS opens a cyclone event before landfall | Checked on the GDACS API (read 16 December 2026). The timeline of episode 1 of event `1001294` (NOUL-26) has 1 observed point, at sea, with no country and 0 people, and 8 forecast points. The time of publication is not in the API; this result comes from the content of the episode |
| GDACS keeps an event for a cyclone that affects no country | Checked on the GDACS API (read 16 December 2026). Of the 28 cyclone events from 1 October to 16 December 2026, 9 have an empty `country` |
| GDACS opens a cyclone event from a forecast only, with no observed point | **Not seen** in the event that was read. Not checked for other events or other hazards |

## References

- [Discussion #110](https://github.com/IFRCGo/monty-stac-extension/discussions/110) — two gaps in the impact model
- [Production analysis, 29 September 2026](https://github.com/IFRCGo/monty-stac-extension/discussions/110#discussioncomment-18662791) — 27 collections, about 107 000 items
- [Review of 20 October 2026](https://github.com/IFRCGo/monty-stac-extension/discussions/110#discussioncomment-19063320) — exposure terms, forecast metadata table
- [Discussion #168](https://github.com/IFRCGo/monty-stac-extension/discussions/168) — forecast products and STAC attributes
- [#169](https://github.com/IFRCGo/monty-stac-extension/issues/169) — exposure across Montandon sources
- [#174](https://github.com/IFRCGo/monty-stac-extension/issues/174) — impact model restructuring
- [#178](https://github.com/IFRCGo/monty-stac-extension/issues/178) — hazard data and forecasting interoperability
- [Risk module data pipeline](https://docs.google.com/spreadsheets/d/18fYUwd-srOHlItI7L4geUNlZn257sBhupm_7w1TwJSY/edit) — source list of the IFRC IM team (2021 to 2025)
- [Montandon model overview](README.md)
- [Response ↔ Impact Boundary Rules](response-impact-boundary.md)
- [STAC-based correlation algorithms](stac-api/correlation_algorithms.md)
- [INFORM](https://drmkc.jrc.ec.europa.eu/inform-index) — Risk, Severity, Warning, subnational models
- [Risk Data Library Standard](https://docs.riskdatalibrary.org/) and its [exposure component](https://docs.riskdatalibrary.org/en/1.0/reference/schema/exposure/)
- [CLIMADA exposures](https://climada-python.readthedocs.io/en/v5.0.0/tutorial/climada_entity_Exposures.html)
- [STAC forecast extension](https://github.com/stac-extensions/forecast)
- [STAC timestamps extension](https://github.com/stac-extensions/timestamps)
- [UNDRR terminology](https://www.undrr.org/terminology)
- [STAC product extension](https://github.com/stac-extensions/product)
