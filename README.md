# Monty Extension Specification

- **Title:** Monty
- **Identifier:** <https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json>
- **Field Name Prefix:** monty
- **Scope:** Item, Collection
- **Extension [Maturity Classification](https://github.com/radiantearth/stac-spec/tree/master/extensions/README.md#extension-maturity):** Proposal
- **Owner**: [Montandon Core Team](https://github.com/orgs/IFRCGo/teams/montandon-core-team) (lead: @emmanuelmathot)

## About Monty

Monty, an abbreviated name for the Montandon - Global Crisis Data Bank, is a database that brings in hazard and impact data for current,
historical and forecasted disasters around the globe.
By combining lots of different sources of information, Monty aims to fill-in-the-gaps
and provide a more complete picture of disaster risk for the National Societies.
For more information about the Montandon project, please check out [this 5-minute video](https://www.youtube.com/watch?v=BEWxqYfrQek).

## The Three Pillars

![Monty in one picture: disaster data sources are mapped to one data model, and written as STAC with the Monty extension](docs/img/monty-overview.svg)

This repository is more than the field spec below. It is organized around three pieces that build on each other:

1. **[Extension Spec](#fields)** (this document) — the normative STAC fields, roles and relation types that carry Monty data in a STAC Item or Collection.
2. **[Model](https://ifrcgo.org/monty-stac-extension/model/)** (`docs/model/`) — the data model behind the spec: the [hazard/impact taxonomy](https://ifrcgo.org/monty-stac-extension/model/taxonomy/) (the canonical UNDRR-ISC reference), the [response taxonomy](https://ifrcgo.org/monty-stac-extension/model/response-taxonomy/), and the [event correlation](https://ifrcgo.org/monty-stac-extension/model/correlation_identifier/) algorithm.
3. **[Sources](https://ifrcgo.org/monty-stac-extension/model/sources/)** (`docs/model/sources/`) — per-source analyses mapping real-world disaster data feeds onto the model, <!-- gen_sources_index.py: BEGIN readme-source-count -->13<!-- gen_sources_index.py: END readme-source-count --> of them documented so far (CEMS, Charter, EM-DAT, GDACS, USGS, and more), each with a field mapping, license and integration status.

Start with whichever pillar matches what you're doing: implement against the spec, understand *why* a field means what it means, or add/update a data source.

## Quick Start

- **Validate an example against the spec** — clone the repo, run `npm install` then `npm test`. This checks every file under [`examples/`](examples/) against [`json-schema/schema.json`](json-schema/schema.json) and lints the markdown; see [Running tests locally](CONTRIBUTING.md#running-tests-locally) in `CONTRIBUTING.md`.
- **Find a field** — the [Fields](#fields) table below lists every `monty:*` property; each links to an [Additional Field Information](#additional-field-information) subsection with the full rules. For the values a field can take (hazard codes, impact types, response codes), see the [taxonomy](https://ifrcgo.org/monty-stac-extension/model/taxonomy/) and [response taxonomy](https://ifrcgo.org/monty-stac-extension/model/response-taxonomy/) in the model.
- **See a worked example** — the [Event](#event), [Hazard](#hazard), [Impact](#impact), [Exposure](#exposure) and [Response](#response) sections below each link example STAC Items from a real source.

## Repository Map

```text
.
├── README.md                # This document — the normative extension spec
├── CONTRIBUTING.md          # How to contribute to the spec, model or a source
├── CHANGELOG.md             # Release history
├── json-schema/schema.json  # Machine-checkable version of this spec
├── examples/                # STAC Items/Collections exercising every source and object type
├── scripts/                 # gen_sources_index.py + the CI checks that keep the docs honest
├── mkdocs.yml                # Site navigation and build config
└── docs/                     # Published at https://ifrcgo.org/monty-stac-extension/
    └── model/                # The Monty model: taxonomy, response docs, correlation
        └── sources/          # Per-source analyses + sources.yml, the source manifest
```

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for how to build the documentation site locally.

## Also See

- [Contributing](CONTRIBUTING.md) — code of conduct, running the test suite, and how to propose a change to the spec, model or a source
- [Changelog](./CHANGELOG.md) — release history
- [Published documentation site](https://ifrcgo.org/monty-stac-extension/) — the rendered model, sources and STAC API docs

## Specification Overview

This document explains the Montandon Extension to the [SpatioTemporal Asset Catalog](https://github.com/radiantearth/stac-spec) (STAC) specification.
It provides a way to include Montandon data from [Montandon model analysis](https://ifrcgo.org/monty-stac-extension/model/) in a STAC Item or Collection.
The specification is organized as follows

- [Fields](#fields): Describes the fields that are added to the STAC Item and Collection objects.
- [Relation types](#relation-types): Describes the relation types that should be used in the Monty extension.
- [Event](#event): Describes the mandatory fields for the event object.
- [Data](#data): Describes the mandatory fields for all data objects.
  - [Hazard](#hazard): Describes the mandatory fields for the hazard object.
  - [Impact](#impact): Describes the mandatory fields for the impact object.
  - [Exposure](#exposure): Describes the mandatory fields for the exposure object.
  - [Response](#response): Describes the mandatory fields for the response object.
- [Queryables](https://ifrcgo.org/monty-stac-extension/model/stac-api/queryables/): Describes the properties that can be used as queryables in a STAC API implementing the Filter Extension.

The specifications of the fields and the objects are grouped by their data types.

## Fields

The fields in the sections below can be used in these parts of STAC documents:

- [ ] Catalogs
- [x] Collections
- [x] [Item Properties](#item-properties) (incl. Summaries in Collections)
- [ ] Assets (for both Collections and Items, incl. Item Asset Definitions in Collections)
- [x] [Links](#link-attributes)
- [ ] Bands

### Item Properties

| Field Name            | Type                                            | Description                                                                                                                                                                                                                                                                                                         |
| --------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| monty:src_event_id    | string                                          | The identifier of the event in the source system. Used to group all items (event episodes, hazards, impacts, exposures) belonging to the same source event, independently of the STAC item `id`.                                                                                                                               |
| monty:episode_number  | integer                                         | The episode number of the event. It is a unique identifier assigned by the Monty system to the event                                                                                                                                                                                                                |
| monty:country_codes   | \[string]                                       | **REQUIRED**. The country codes of the countries affected by the event, hazard, impact, exposure or response. The country code follows [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) standard format                                                                                                 |
| monty:corr_id         | string                                          | **REQUIRED**. The unique identifier assigned by the Monty system to the reference event used to "pair" all the items of the same event. The correlation identifier follows a specific convention described in the [event correlation](https://ifrcgo.org/monty-stac-extension/model/correlation_identifier/) page |
| monty:hazard_codes    | \[string]                                       | **REQUIRED**. The hazard codes of the hazards affecting the event. For interoperability purpose, the array MUST contain at least one code from a [hazard classification system](https://ifrcgo.org/monty-stac-extension/model/taxonomy/#hazards)                                                                  |
| monty:hazard_detail   | [Hazard Detail object](#montyhazard_detail)     | The details of the hazard                                                                                                                                                                                                                                                                                           |
| monty:impact_detail   | [Impact Detail object](#montyimpact_detail)     | The details of the impact                                                                                                                                                                                                                                                                                           |
| monty:exposure_detail | [Exposure Detail object](#montyexposure_detail) | The details of the exposure |
| monty:response_detail | [Response Detail object](#montyresponse_detail) | The details of the response                                                                                                                                                                                                                                                                                         |

> [!TIP]
> To track which revision of the [`pystac-monty`](https://github.com/IFRCGo/pystac-monty) transformer produced a given item, declare the [`processing:` extension](https://github.com/stac-extensions/processing) and populate `processing:version` (the transformer's [Semantic Versioning](https://semver.org/) string) and `processing:software` (e.g. `{"pystac-monty": "1.0.0"}`), rather than adding a Monty-specific field — per the [extension layering principle](https://ifrcgo.org/monty-stac-extension/model/response-best-practices/#1-governing-principles). These fields always mean *the `pystac-monty` transformer*, even on items that also carry `processing:level` / `processing:lineage` for the source data's own processing chain — see [governing principle 2](https://ifrcgo.org/monty-stac-extension/model/response-best-practices/#1-governing-principles).

### Roles

A set of roles are defined to describe the type of the data. The following roles are defined:

| Role      | Description                   |
| --------- | ----------------------------- |
| event     | The data is an event          |
| reference | The data is a reference event |
| source    | The data is a source event    |
| hazard    | The data is a hazard          |
| impact    | The data is an impact         |
| exposure  | The data is an exposure       |
| response  | The data is a response        |

The roles are used at the item level in the `roles` field to characterize the data. It is also used in the link object to characterize the linked item.

For cross-item relationships represented by `rel="related"` links, the link `roles` field SHOULD include exactly one target type: `event`, `hazard`, `impact`, `exposure` or `response`.

### Link Attributes

| Field Name  | Type      | Description                                                                                                                                                        |
| ----------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| roles       | \[string] | Semantic classification for the linked entity as an array of strings. For `rel="related"` links between Monty items, use `event`, `hazard`, `impact`, `exposure` or `response` |
| occ_type    | string    | The type of the occurrence. It can be one of the following values: `known`, `potential`                                                                            |
| occ_prob    | string    | It is a qualitative assessment of the likelihood of the linked hazard occurring with the main hazard (e.g. `high`)                                                 |
| occ_probdef | uri       | It is a link to the definition of the probability for the hazard relationship                                                                                      |

#### Additional Field Information

##### monty:src_event_id

The identifier of the event in the source system. Used to group all items (event episodes, hazards, impacts, exposures) belonging to the same source event, independently of the STAC item `id`.

##### monty:episode_number

It is the unique identifier assigned by the Monty system to an episode of the event. An event can have multiple episodes and this number is used to identify them.

##### monty:country_codes

It is a list of country codes of the countries concerned by the item.
It must at least contain the countries intersected by the item's geometry.

When an item concerns more than one country, these rules apply:

1. **All the countries of the source.** The list contains every country that the source gives for the item.
   An event item takes the countries of all the source records of the event, not only of the first record.
2. **No duplicates.** Each code is in the list one time. `UNK` is used only when the source gives no country.
3. **The first code is the primary country.** The transformer must select it in the same way on every run:
   - if the source names a main country (for example GDACS `iso3`), that country is first;
   - if not, the first country in the order of the source records is first.

   The other codes follow in the order of the source. The order must never come from an unordered
   collection, such as a Python `set`: its order can change from one run to the next.
4. **A change of the primary country is a breaking change.** [`monty:corr_id`](#montycorr_id) uses the first
   code. If the rule that selects the primary country of a source changes, all the correlation ids of that
   source change.

A source document can set a better rule for its primary country. That rule must give the same result for
the same source data. Do not use a value that changes when the source adds data later, for example the
country with the largest figure.

##### monty:hazard_codes

It is a list of hazard codes of the hazards concerned by the item. There are multiple various classification systems for hazards so the field is open to any code.

Nevertheless, the field is recommended to follow at least one of the [referenced classification systems](https://ifrcgo.org/monty-stac-extension/model/taxonomy/#hazards)
and then to include their other system counterparts following the [crosswalk classification systems mapping](https://ifrcgo.org/monty-stac-extension/model/taxonomy/#cross-classification-mapping) to enforce interoperability.

Tables with the possible values are available in the [hazard section of the taxonomy](https://ifrcgo.org/monty-stac-extension/model/taxonomy/#hazards) with:

- **[UNDRR-ISC 2025 Hazard Information Profiles](https://ifrcgo.org/monty-stac-extension/model/taxonomy/#2025-update)** (Reference Classification)
- [UNDRR-ISC 2020 Hazard Information Profiles](https://ifrcgo.org/monty-stac-extension/model/taxonomy/#2020-hazard-information-profiles-historical-reference) (Historical Reference)
- [EM_DAT CRED Classification Key](https://ifrcgo.org/monty-stac-extension/model/taxonomy/#em-dat-cred-classification-tree)
- [GLIDE classification](https://ifrcgo.org/monty-stac-extension/model/taxonomy/#glide-classification)
- [A crosswalk classification systems mapping](https://ifrcgo.org/monty-stac-extension/model/taxonomy/#cross-classification-mapping)

> [!IMPORTANT]
> The **2025 UNDRR-ISC Hazard Information Profiles** is the **reference classification system** for all hazard codes in the Monty extension. This updated classification includes 281 hazards organized into 8 hazard types and 39 clusters, with improved organization and new chapeau HIPs for general hazard categories.

With those codes, it is possible to derive a set of additional properties associated with the hazard:

- The name of the hazard
- The type of the hazard
- The description of the hazard
- The cluster of the hazard

for which a human-readable keyword can be generated and stored in the `keywords` field.

> [!IMPORTANT]
> [Hazard items](#hazard) **MUST** have **exactly one UNDRR-ISC 2025 code** (format: 2 letters + 4 digits, e.g., GH0101, MH0600) in the `monty:hazard_codes` array. Optionally, the array may also include **at most one GLIDE code** (2 letters, e.g., FL, EQ) and **at most one EM-DAT code** (nat-xxx-xxx-xxx format) for maximum interoperability. The array is limited to a maximum of **3 codes total** (one per classification type) to maintain clarity while ensuring the hazard remains uniquely identifiable for the [correlation process](https://ifrcgo.org/monty-stac-extension/model/correlation_identifier/).
>
> **Valid examples**: `["MH0600"]`, `["FL", "MH0600"]`, `["FL", "nat-hyd-flo-flo", "MH0600"]`  
> **Invalid examples**: `["FL"]` (missing UNDRR code), `["FL", "MH0600", "MH0601"]` (multiple UNDRR codes), `["FL", "TC", "MH0600"]` (multiple GLIDE codes)
>
> **Note**: The JSON Schema can validate patterns and require at least one UNDRR-ISC 2025 code, but due to JSON Schema draft-07 limitations, it cannot fully enforce "at most one code per classification type." Additional validation logic may be needed in implementation to strictly enforce this constraint.

##### monty:corr_id

It is the unique identifier assigned by the Monty system to every item in the system.
This correlation identifier is critical to associate event, hazard, impact, exposure and response items together.
Each item *MUST* have one.
More information about the correlation identifier is available in the [event correlation](https://ifrcgo.org/monty-stac-extension/model/correlation_identifier/) page.

##### monty:hazard_detail

It is an object that contains the details of the hazard. Preferably used only in a Hazard item.
The following defined fields are available in the object:

| Field Name     | Type   | Description                                                                                                  |
| -------------- | ------ | ------------------------------------------------------------------------------------------------------------ |
| severity_value | number | **REQUIRED** The estimated maximum hazard intensity/magnitude/severity value, as a number, without the units |
| severity_unit  | string | **REQUIRED** The unit of the max_value                                                                       |
| estimate_type  | string | The type of the estimate. The possible values are `primary`, `secondary` and `modelled`                      |

Any other field can be added to the object to provide more details about the hazard.
For instance, `category` and `pressure` can be added to provide the category and the pressure of a cyclone.

##### monty:impact_detail

It is an object that contains the details of the impact estimate. It MUST be used only in an Impact item.
It has the [shared figure fields](#shared-figure-fields) and this field:

| Field Name | Type   | Description |
| ---------- | ------ | ----------- |
| type       | string | **REQUIRED** The estimated value type of the impact. The possible values are defined in [this table](https://ifrcgo.org/monty-stac-extension/model/taxonomy/#impact-type) |

##### monty:exposure_detail

It is an object that contains the details of the exposure figure. It MUST be used only in an Exposure item, and an Exposure item MUST have it.
It has the [shared figure fields](#shared-figure-fields) and these fields:

| Field Name      | Type   | Description |
| --------------- | ------ | ----------- |
| intensity_value | number | **REQUIRED** if the source gives an intensity. The hazard intensity that the figure counts, as a number, without the units. For example `39` for a wind field of 39 kt, or `6` for a shaking intensity of MMI VI |
| intensity_unit  | string | **REQUIRED** with `intensity_value`. The unit of `intensity_value`. For example `kt` or `mmi` |
| intensity_range | string | **REQUIRED** with `intensity_value`. How the figure relates to `intensity_value`. `at_or_above`: the figure counts all the people or assets where the intensity is at this value or above it. `band`: the figure counts only the people or assets at this intensity level. Figures with `at_or_above` for two values of one hazard overlap, and MUST NOT be added |
| intensity_label | string | A label for the intensity, as the source gives it. For example `MMI VI (strong)` |
| area_definition | string | **REQUIRED** if there is no `intensity_value`. The definition of the area that the figure covers, as the source gives it. For example `PDC Volcano Hazard Zone`. If the source gives no definition, the value is `not given by the source` |

##### Shared figure fields

`monty:impact_detail` and `monty:exposure_detail` are two different objects with a common base. The base is not a field and not a role: no item has it. It only gives one definition to the fields below, so that a client reads a figure in the same way in the two objects.

| Field Name    | Type   | Description |
| ------------- | ------ | ----------- |
| category      | string | **REQUIRED** The category of people or assets that the figure counts. The possible values are defined in [this table](https://ifrcgo.org/monty-stac-extension/model/taxonomy/#exposure-category) |
| value         | number | **REQUIRED** The value of the figure, as a number, without the units |
| unit          | string | The units of the figure |
| estimate_type | string | The type of the estimate. The possible values are `primary`, `secondary` and `modelled` |
| description   | string | The description of the figure |

An impact figure and an exposure figure MUST NOT be added together. See the [Exposure ↔ Impact boundary rules](https://ifrcgo.org/monty-stac-extension/model/exposure-impact-boundary/).

##### monty:response_detail

It is an object that contains the details of the response action or product. Preferably used only in a Response item.

The only strictly required field is `type` (the response type code). Other fields are optional and added when the source data supports them. Fields already covered by an STAC extension declared on the same item (e.g., Terradue [`disaster:`](https://github.com/Terradue/stac-extensions-disaster) for International Charter items) **MUST NOT** be duplicated in `monty:response_detail`. See the [Response Best Practices](https://ifrcgo.org/monty-stac-extension/model/response-best-practices/) document for the per-source extension-layering rules.

| Field Name        | Type      | Description                                                                                                                                                                                                                                                  |
| ----------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| type              | string    | **REQUIRED** Response type code from the [response taxonomy](https://ifrcgo.org/monty-stac-extension/model/response-taxonomy/) (`{domain}-{type}`, e.g., `eo-del`, `eo-gra`, `hum-shelter`, `fin-dref`)                                                    |
| source_id         | string    | Source-system identifier for the response (e.g., CEMS activation code `EMSR744`, Charter VAP id `1144-1`, DREF operation id)                                                                                                                               |
| status            | string    | Lifecycle status. One of `planned`, `in-production`, `published`, `finished`, `no-impact`, `withdrawn`. Use `disaster:activation_status` instead on items declaring the `disaster:` extension                                                                |
| monitoring_number | integer   | Iteration number for monitoring updates (mirrors CEMS `monitoringNumber`). The presence of this field marks the item as a monitoring update. The prior iteration this update monitors SHOULD be expressed via a `rel="prev"` link to that Response STAC item |
| producer          | string    | Organisation that produced the response (e.g., `JRC`, `UNOSAT`, `Airbus`, `IFRC`)                                                                                                                                                                            |
| methodology       | string    | Type of analysis. One of `human_interpreted`, `semi_automated`, `automated`, `modelled`                                                                                                                                                                      |
| sendai_targets    | \[string] | Subset of `["A","B","C","D","E","F","G"]` indicating the Sendai Framework targets this response contributes to. Defaults per response type are documented in the [response taxonomy](https://ifrcgo.org/monty-stac-extension/model/response-taxonomy/)     |
| sectors           | \[string] | For humanitarian (`hum-*`) items, the IASC clusters / IFRC EPoA sectors covered (e.g., `shelter`, `health`, `wash`)                                                                                                                                          |

Statistical / damage figures contained in EO products are **not** part of `response_detail` — they belong to separate Monty Impact items linked via `monty:corr_id`.

## Relation types

The following types should be used as applicable `rel` types in the
[Link Object](https://github.com/radiantearth/stac-spec/tree/master/item-spec/item-spec.md#link-object).

| Type                | Description                                                                                                                              |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| related             | This link points to another related STAC item. Use link `roles` with exactly one target type: `event`, `hazard`, `impact`, `exposure` or `response` |
| reference-event     | This link points to the reference event                                                                                                  |
| source-event        | This link points to the source event                                                                                                     |
| related-hazard      | This link points to a related hazard. For example, a flood related to the event                                                          |
| related-impact      | This link points to a related impact. For example, a flood related to the impact                                                         |
| related-exposure    | This link points to a related exposure. For example, the population inside the wind field of a cyclone |
| related-response    | This link points to a related response. For example, a CEMS Delineation product produced for the event                                   |
| triggers-hazard     | This link points to a triggered hazard. For example, an earthquake triggers a landslide                                                  |
| triggered-by-hazard | This link points to the hazard that triggered this hazard. For example, an earthquake that triggered a landslide                         |
| concurrent-hazard   | This link points to a concurrent hazard. For example, thunderstorms can occur together with windstorms or cyclones                       |
| complex-hazard      | This link points to a complex hazard when the relationship between the hazards is complex                                                |

## Event

This section describes the rules and best practises to apply on the STAC core fields for the event object.
More detail on the fields is available in the [Montandon model analysis](https://ifrcgo.org/monty-stac-extension/model#event).

- Examples:
  - [Reference Events Collection example](examples/reference-events/reference-events.json): Shows usage of the extension in a STAC Collection of reference events
  - [Reference Event example](examples/reference-events/20241027T150000-ESP-HM-FLOOD-001-GCDB.json): Shows usage of the extension for a reference event
  - [Source Collection example](examples/gdacs-events/gdacs-events.json): Shows the usage of the extension in a STAC Collection for source events
  - [Source Event example](examples/gdacs-events/gdacs-event-1102983-1.json): Shows usage of the extension for a source event
- [JSON Schema](json-schema/schema.json)
- [Changelog](./CHANGELOG.md)

### STAC Item fields for event

The table below describes the rules for the core fields in the representation of an event.

| Field Name            | Description                                                                                                                                                                                                                         |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| id                    | The unique identifier for the event assigned by the issuer (source) of the event                                                                                                                                                    |
| geometry              | Defines the location of the event, formatted according to RFC 7946. It is highly recommended to use a point                                                                                                                         |
| **properties object** |                                                                                                                                                                                                                                     |
| title                 | The name of the event assigned by the issuer (source) of the event                                                                                                                                                                  |
| roles                 | It MUST include the `event` role. The reference event MUST also contain `reference`                                                                                                                                                 |
| keywords              | A list of keywords that describe the event. This list includes the human-readable names of<br/>- the countries affected by the event<br/>- the hazard types affecting the event<br/>- Any additional useful keyword from the source |

The event class is the core of the Monty model. It represents a disaster event that has occured or is forecasted to occur.
The global crisis data bank records multiple instances of events that are related to a single event:

- One **unique reference** event that is used to "[pair](https://ifrcgo.org/monty-stac-extension/model/correlation_identifier/)" all the instances of the event
- Multiple instances of the event that are recorded for different sources. Each source event **must** have the following:
  - A link to the reference event with the [relationship](#relation-types) type `reference-event`
  - A link to the resource from which the event was sourced with
    the [relationship](https://github.com/radiantearth/stac-spec/blob/master/best-practices.md#using-relation-types) type `via`

## Data

### STAC Item fields for all data objects

The table below describes the rules for the core fields in the representation of a data (Hazard, Impact, Exposure or Response).

| Field Name            | Description                                                                                                                 |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| id                    | The unique identifier for the data assigned by the issuer (source) of the data                                              |
| geometry              | Defines the location of the data, formatted according to RFC 7946                                                           |
| **properties object** |                                                                                                                             |
| title                 | The name of the data assigned by the issuer (source) of the data                                                            |
| roles                 | It MUST include the data type role: `hazard`, `impact`, `exposure` or `response`                                                      |
| keywords              | A list of keywords that describe the data. This list includes the human-readable names of any codification used in the item |
| created               | The date and time of the creation of the data by the issuer (source) of the data                                            |

### Hazard

This section describes in details the usage of the fields and links for the hazard object.
More detail on the field definition is available in the [Montandon model analysis](https://ifrcgo.org/monty-stac-extension/model#hazard).

- Examples:
  - [Flood Hazard example](examples/gdacs-hazards/gdacs-hazard-1102983-1.json): Shows usage of the extension for a flood hazard

The hazard class represents a process, phenomenon or human activity that may cause loss of life, injury or other health impacts,
property damage, social and economic disruption or environmental degradation. UNDRR - <https://www.undrr.org/terminology/hazard>.

In the Monty model, a hazard is **ALWAYS** linked to one or multiple event(s) and each event **MUST** be linked to at least one hazard.
Therefore, a hazard item **MUST** have at least one link with the [relationship type](#relation-types) `source-event`.
It is also recommended to have a link with the relationship type `source-event` pointing to the event of the same source if available.

An hazard object **MUST** have the [`monty:hazard_detail`](#montyhazard_detail) field with all the details of the hazard.

Hazards may be linked between each others.
This linkage is called "concurrent hazard" and is linking the observed and potentially unobserved hazards together with a `*-hazard` [relationship](#relation-types).
The link may also have specific `occ-*` [attributes](#link-attributes) to describe the occurrence of the linked hazard.

> [!IMPORTANT]
> [Hazard items](#hazard) **MUST** have **exactly one UNDRR-ISC 2025 code** (format: 2 letters + 4 digits, e.g., GH0101, MH0600) in the `monty:hazard_codes` array. Optionally, the array may also include **at most one GLIDE code** (2 letters, e.g., FL, EQ) and **at most one EM-DAT code** (nat-xxx-xxx-xxx format) for maximum interoperability. The array is limited to a maximum of **3 codes total** (one per classification type) to maintain clarity while ensuring the hazard remains uniquely identifiable for the [correlation process](https://ifrcgo.org/monty-stac-extension/model/correlation_identifier/).
>
> **Valid examples**: `["MH0600"]`, `["FL", "MH0600"]`, `["FL", "nat-hyd-flo-flo", "MH0600"]`  
> **Invalid examples**: `["FL"]` (missing UNDRR code), `["FL", "MH0600", "MH0601"]` (multiple UNDRR codes), `["FL", "TC", "MH0600"]` (multiple GLIDE codes)
>
> **Note**: The JSON Schema can validate patterns and require at least one UNDRR-ISC 2025 code, but due to JSON Schema draft-07 limitations, it cannot fully enforce "at most one code per classification type." Additional validation logic may be needed in implementation to strictly enforce this constraint.

### Impact

This section describes in details the usage of the fields and links for the impact object.
More detail on the field definition is available in the [Montandon model analysis](https://ifrcgo.org/monty-stac-extension/model#impact).

- Examples:
  - [Impact for flood in Spain example](examples/gdacs-impacts/gdacs-impact-1102983-2-a-death-spain-andalusia-11.json): Shows usage of the extension for a flood impact

The impact class represents the consequences of a hazard on the affected assets or population.

In the [Monty model](https://ifrcgo.org/monty-stac-extension/model#data-overview), an impact is **ALWAYS** linked to a hazard as a source of the impact, impacts are recorded from multiple [sources](https://ifrcgo.org/monty-stac-extension/model/sources/).

An impact object **MUST** have the [`monty:impact_detail`](#montyimpact_detail) field with all the details of the impact.

A count of the people or assets inside a hazard area is not an impact. It is an [Exposure](#exposure).

### Exposure

This section describes in details the usage of the fields and links for the exposure object.
The rules that separate an exposure from an impact are in the [Exposure ↔ Impact boundary rules](https://ifrcgo.org/monty-stac-extension/model/exposure-impact-boundary/).

- Examples:
  - [Population exposed to MMI VI shaking in China](examples/usgs-exposure/us6000pi9w-exposure-CHN-mmi6.json): Shows usage of the extension for a population exposure from USGS PAGER

The exposure class represents the people or assets that are inside the area of a hazard, for a stated intensity of this hazard or for an area that the source defines. It counts presence. It does not count harm.

- An exposure object **MUST** have the [`monty:exposure_detail`](#montyexposure_detail) field. The JSON Schema enforces this rule.
- `monty:exposure_detail` **MUST** say what the figure covers. If the source gives a hazard intensity, the object has `intensity_value`, `intensity_unit` and `intensity_range` together. If it does not, the object has `area_definition`. The JSON Schema enforces this rule. Do not put an alert level or a distance in `intensity_value`.
- An exposure object **MUST** have a `related` link with `roles: ["hazard"]` to the Hazard item that it refers to. The JSON Schema enforces this rule.
- An exposure object **MUST NOT** have the `impact` role or the `monty:impact_detail` field, and it is in a `<source>-exposure` collection. An item with a different role **MUST NOT** have the `monty:exposure_detail` field. The JSON Schema enforces the rules on the role and the two fields.
- The `geometry` of an exposure object is the area that the figure covers. When the source does not give this area, and the transformer cannot compute it from the Hazard item, the `geometry` **MUST** be `null`. It **MUST NOT** be a point copied from the hazard, and it **MUST NOT** be an area larger than the area that the figure covers (for example a full country for a figure that covers a part of it). An item with a `null` geometry is not found by a spatial search: use the hazard link, `monty:country_codes` or `monty:corr_id`.
- When the figure is a count of people or assets, its `unit` **MUST** be `count`. The `category` says what is counted.
- The `datetime` of an exposure object is the time of the hazard situation that the figure describes.

### Response

This section describes in details the usage of the fields and links for the response object.
More detail on the field definition is available in the [Montandon model analysis](https://ifrcgo.org/monty-stac-extension/model#response).
The taxonomy of response type codes, the framework survey and the Sendai Framework crosswalk are documented in the [Response Taxonomy](https://ifrcgo.org/monty-stac-extension/model/response-taxonomy/).
The extension-layering rules per response type are documented in the [Response Best Practices](https://ifrcgo.org/monty-stac-extension/model/response-best-practices/).
The rules for deciding whether a given piece of data belongs on a Response item, on a paired Impact item, or on neither — the data-pattern catalogue, decision tree, ETL splitting algorithm, and query patterns — are documented in the [Response ↔ Impact Boundary Rules](https://ifrcgo.org/monty-stac-extension/model/response-impact-boundary/).

- Examples:
  - [Synthetic Response ↔ Impact pairing](examples/_response-impact-pairing/) (illustrative fixture exercising the multi-thematic split, pattern P4)

The Response class represents an **action taken or a product produced in response to a disaster** — e.g., a Copernicus EMS Grading map, an International Charter Value-Added Product, a UNOSAT damage assessment, an IFRC DREF operation, or a humanitarian shelter distribution. The scope boundary with Impact is strict: **Response = action / product; Impact = estimated effect on people or assets**. A CEMS Grading Product is a Response that *informs* Impact items; it is not itself an impact.

In the Monty model, a Response is **ALWAYS** linked to one or multiple event(s) through `monty:corr_id`. A response item:

- **MUST** include the `response` role in its `roles` field
- **MUST** include the [`monty:response_detail`](#montyresponse_detail) object with at least the `type` code from the [response taxonomy](https://ifrcgo.org/monty-stac-extension/model/response-taxonomy/)
- **SHOULD** include `monty:hazard_codes` indicating which hazard(s) the response addresses
- **SHOULD** link to the reference event with `reference-event`
- **SHOULD** link to acquisition / source imagery items via STAC `derived_from` (those acquisition items typically carry `sar:` / `eo:` / `sat:` / `processing:` fields)
- **SHOULD** link to the source-system product page (e.g., the CEMS activation page, the Charter activation page, the UNOSAT product page) via a STAC `derived_from` link rather than embedding the URL in `monty:response_detail`
- **MAY** link to Impact items the response informs via `rel: related` with `roles: ["impact"]` (or `related-impact`). The canonical provenance edge is the reverse — each Impact item carries a `rel: derived_from` link back to the Response item it was derived from.
- **SHOULD** declare any additional STAC extensions whose fields are reused on the item. Fields already covered by an adopted extension **MUST NOT** be duplicated in `monty:response_detail`.

#### Response collection partitioning

Response collections SHOULD be partitioned **per source** (e.g., `cems-responses`, `charter-responses`, `unosat-responses`, `ifrc-dref`) to match upstream catalog boundaries, rather than per response domain (`eo-*`, `hum-*`, `fin-*`). Within a per-source collection, items of multiple response type codes coexist (e.g., a single `cems-responses` collection contains `eo-ref`, `eo-fep`, `eo-del`, `eo-gra`, `eo-sr` items).

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the code of conduct, how to run
the test suite and build the documentation site locally, and how to propose
a change to the spec, the model, or a source.
