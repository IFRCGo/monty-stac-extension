# GDACS

GDACS is a cooperation framework between the United Nations, the European Commission and disaster managers worldwide to improve alerts, information exchange and coordination in the first phase after major sudden-onset disasters.

## Selection and acceptance

This is a retrospective assessment
([stage 0 of the methodology](../METHODOLOGY.md#stage-0-source-selection-and-acceptance)).
GDACS was in Montandon before stage 0 existed. The rationale column gives the
evidence that this document and the source manifest already hold. The scores and
the decision are empty: the Core Technical Partners give them.

| Assessment details | Entry |
|--------------------|-------|
| Source / product | GDACS event feed: events, episodes, alert levels and impact estimates, from the `gdacsapi` endpoints in [Data](#data) |
| Provider and source URL | European Commission - Joint Research Centre (JRC), <https://www.gdacs.org> |
| Intended use and users (operational, analytical, research) | To be completed by the reviewers |
| Proposed collections / data types | `gdacs-events` (event), `gdacs-hazards` (hazard), `gdacs-impacts` (impact) |
| Coverage period and status (ongoing / time-bound / discontinued) | Ongoing. This document does not record the start date of the archive |
| Assessment date | Draft of 2026-12-02 (retrospective) |

| Dimension | Score | Rationale and limitations |
|-----------|-------|---------------------------|
| Humanitarian relevance | To be scored | GDACS exists to improve alerts, information exchange and coordination in the first phase after major sudden-onset disasters. The users of the GDACS data in Montandon are not recorded here. |
| Added value | To be scored | One feed for seven event types (FL, EQ, TC, TS, VO, DR, WF). An alert level (`Green`, `Orange`, `Red`) for each episode ([Hazard Detail](#hazard-detail)). Exact identifiers of the same event in GLIDE and USGS, given by the provider ([Cross-references](#cross-references)). Modelled population exposure for TC and WF. |
| Credibility and transparency | To be scored | GDACS is a cooperation framework of the United Nations and the European Commission. It publishes the model behind the alert level of each event type (see the links in the [hazard mapping](#mapping-from-gdacs-event-type-to-hazard-profile)). |
| Fitness for intended use | To be scored | Limits: no structured impact figures for EQ, DR, TS and VO ([Event types without an impact mapping](#event-types-without-an-impact-mapping)). The `impacts[]` figures are modelled exposure, not observed losses ([Decision: exposure is not impact](#decision-exposure-is-not-impact)). The GLIDE number is set on a minority of events ([Cross-references](#cross-references)). This document has no measurement of timeliness. |
| Responsible use | To be scored | [`sources.yml`](../sources.yml) records the license as "MIT License". The reviewers must confirm that this license applies to the data, not only to software. The figures in the fixtures are counts for an event or an area. |
| Sustainability | To be scored | Status: ongoing. The API endpoints in this document need no key. The methods are public (see "Credibility and transparency"). |
| Fit with the Monty model | To be scored | GDACS supplies events, hazards and impacts. It supplies no response data. Six event types map to one UNDRR-ISC 2025 code each ([hazard mapping](#mapping-from-gdacs-event-type-to-hazard-profile)). Known limits: the hazard mapping table has no row for WF (the `gdacs-events` collection example lists `EN0205` for it). Monty has no exposure class, thus `potentially_affected` carries the exposure figures as a compromise. Monty cannot mark an estimate as a forecast ([Open questions](#open-questions-raised-by-this-mapping)). |

| Acceptance record | Agreement |
|-------------------|-----------|
| Decision | Pending |
| Reason for the decision | |
| Agreed uses and conditions | |
| Reviewers and approving authority | |
| Decision date and next review | |

## Collection: `gdacs-events`

A STAC collection hold all the GDACS events. An example of the GDACS collection is [here](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/gdacs-events/gdacs-events.json).

- Name: Global Disaster Alert and Coordination System (GDACS)
- Code: `GDACS`
- Source organisation: European Commission - Joint Research Centre (JRC)
- Source code: EC-JRC
- Source Type: Regional Intergovernmental Organization
- Source organization email: <coordination@gdacs.org>
- Source URL: <https://www.gdacs.org>
- Source Data license: MIT License
- Source for: event, hazard, impact, exposure

- previous implementation (R): <https://github.com/IFRCGo/GCDB/blob/main/RCode/MainlyHazardData/GetGDACS.R>

### Data

Accessible data is a set of GDACS entries. Each entry is a disaster event. The event data list is available in the form of a geojson collections via the API endpoint `https://www.gdacs.org/gdacsapi/api/events/geteventlist/SEARCH?`.
Individual events can be accessed via the API endpoint `https://www.gdacs.org/gdacsapi/api/events/geteventdata?eventtype=FL&eventid=1102983`.

- Documentation: <https://www.gdacs.org/floodmerge/data_v2.aspx>

> [!IMPORTANT]  
> It is important to note that GDACS has its [own specific models](https://www.gdacs.org/Knowledge/models_eq.aspx) according to the type of event. This must be taken into account when mapping the data to the STAC model. When necessary, the present document will provide the specific mapping for each type of event.

### Event Item

A GDACS event and episode will **ALWAYS** produce an [**event STAC item**](https://github.com/IFRCGo/monty-stac-extension#event) as in the example for the [flood in Spain from 27 Oct 2024 04 Nov 2024](https://www.gdacs.org/report.aspx?eventid=1102983&episodeid=1&eventtype=FL).

- The source events are
  1. Episode #1 in the file [1102983-1-geteventdata-source.json](1102983-1-geteventdata-source.json) and is the output of the [`geteventdata`](https://www.gdacs.org/gdacsapi/api/events/geteventdata?eventtype=FL&eventid=1102983&episodeid=1) API endpoint.
  2. Episode #2 in the file [1102983-2-geteventdata-source.json](1102983-2-geteventdata-source.json) and is the output of the [`geteventdata`](https://www.gdacs.org/gdacsapi/api/events/geteventdata?eventtype=FL&eventid=1102983&episodeid=2) API endpoint.
- The produced event STAC items are
  1. Episode #1 in the file [gdacs-events/gdacs-event-1102983-1.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/gdacs-events/gdacs-event-1102983-1.json).
  2. Episode #2 in the file [gdacs-events/gdacs-event-1102983-2.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/gdacs-events/gdacs-event-1102983-2.json).

The event URL of the `geteventdata` API endpoint is stored in the `links` field of the STAC item with the `via` relation.

Here is a table with the fields that are mapped from the GDACS event to the STAC event:

| STAC field                                                                                                             | GDACS field                                           | Description                                                                                                                                 |
| ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| [id](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#id)                                  | properties.eventid + properties.episodeid             | Unique identifier for the event per episode                                                                                                 |
| [bbox](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#bbox)                              | bbox                                                  | Bounding box of the event                                                                                                                   |
| [geometry](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#geometry)                      | geometry                                              | Geometry of the event                                                                                                                       |
| [collection](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#collection)                  | `gdcas-events`                                        | The collection for GDACS events                                                                                                             |
| [title](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)                       | properties.name                                       | Name of the event                                                                                                                           |
| [description](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)                 | properties.description<br/>properties.htmldescription | Description of the event. HTML description should be privileged over plain text description and translated to markdown                      |
| [datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time)             | properties.fromdate                                   | Date and time of the event converted in UTC ISO 8601 format                                                                                 |
| [start_datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time-range) | properties.fromdate                                   | Start date of the event converted in UTC ISO 8601 format                                                                                    |
| [end_datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time-range)   | properties.todate                                     | End date of the event converted in UTC ISO 8601 format                                                                                      |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes)\[0]                           | properties.iso3                                       | ISO3 code of the country where the event occurred. Keywords shall also contain the human readable country name                              |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes)\[1..*]                        | properties.affectedcountries.iso3                     | List of ISO3 codes of the other countries affected by the event                                                                             |
| [monty:hazard_codes](https://github.com/IFRCGo/monty-stac-extension#montyhazard_codes)                                 | properties.eventtype                                  | List of hazard codes converted following the [GDACS event type to Hazard profile mapping](#mapping-from-gdacs-event-type-to-hazard-profile) |
| [assets.icon](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md)                                 | properties.icon                                       | Asset with the icon of the event                                                                                                            |
| [asset.report](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md)                                | properties.url.report                                 | Asset with the link to the GDACS report                                                                                                     |
| [`via` link](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md) in \[links]                      | properties.url.details                                | Link to the GDACS event details page                                                                                                        |
| `related` link in [links] | properties.glide | If `glide` is a GLIDE number, a link to `glide-event-{glide}` in `glide-events`, with `roles: ["event"]`. See [Cross-references](#cross-references) |
| `related` link in [links] | properties.source and<br/>properties.sourceid | Only if `source` is `NEIC`: a link to `usgs-event-{sourceid}` in `usgs-events`, with `roles: ["event"]`. See [Cross-references](#cross-references) |
| [monty:src_event_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:src_event_id) | Source event ID | Unique identifier of the event |
| [monty:corr_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:corr_id)                                   | Generated                                          | Generated following the [event correlation](../../correlation_identifier.md) convention |
| [processing:version](https://github.com/stac-extensions/processing) | Generated | Semantic version of the transformer that generated the item, via the `processing:` extension |
| [processing:software](https://github.com/stac-extensions/processing) | Generated | Dependency/provenance chain (`{"pystac-monty": "<version>"}`), via the `processing:` extension |

#### Cross-references

GDACS gives, for each episode, the identifiers that other providers use for the same event. They are
exact matches made by the provider, so Monty keeps them as `related` links on the **event item**. The
hazard and impact items do not repeat them.

| GDACS field | Condition | Link target | Example |
| ----------- | --------- | ----------- | ------- |
| `glide` | A GLIDE number (`XX-YYYY-NNNNNN-ISO`), after trim and upper case. Other values are ignored with a warning | `glide-event-{glide}` in `glide-events` | `TC-2025-000196-HTI` → `glide-event-TC-2025-000196-HTI` |
| `source` + `sourceid` | `source` is `NEIC` (the USGS National Earthquake Information Center) and `sourceid` is not empty | `usgs-event-{sourceid}` in `usgs-events` | `NEIC` / `us7000txz3` → `usgs-event-us7000txz3` |

Each link has `rel: related`, `type: application/geo+json`, `roles: ["event"]` and a title that gives the
source and its identifier (`GLIDE TC-2025-000196-HTI`, `USGS event us7000txz3`). The `href` has the same
form as the other links between collections: `{eoapi_url}/collections/{collection}/items/{item_id}`.

Rules:

1. **Other sources get no link.** GDACS also names `GLOFAS` (floods), `GWIS` (wildfires), `JTWC`, `NOAA` and
   `RSMC` (tropical cyclones), `GDO` (droughts) and the volcanic ash advisory centres (`DARWIN`, `TOKYO`, …).
   Monty has no collection for these sources, so their `sourceid` is not kept.
2. **The link does not need a target item.** GDACS gives the link. The target can be missing from the
   catalog, for example a small quake that the USGS ETL did not ingest, or a GLIDE number that GLIDE has
   not published yet. The link stays: it records what GDACS says.
3. **A GLIDE number is for one country.** GLIDE gives one number for each affected country
   (`TC-2025-000196-HTI`, `TC-2025-000196-JAM`, …). GDACS gives one of them, so the link goes to one of the
   GLIDE events of that disaster.
4. **The USGS id is the id at the time of the alert.** USGS can change the preferred id of an event after
   GDACS reads it. Then `usgs-event-{sourceid}` does not match the id that the USGS ETL wrote.
5. **Links are not queryable.** A STAC API filter cannot search on `links`. A process that pairs events
   across sources (for example [#190](https://github.com/IFRCGo/monty-stac-extension/issues/190)) reads them
   from the items.

How often GDACS gives them (live API, events from 2025-01-01 to 2026-11-13, checked on 2026-11-13):
`sourceid` was set on all of 40 `EQ` events from `NEIC` (`geteventdata`), and `glide` was set on 22 of 62
`DR`, 16 of 100 `TC`, 15 of 47 `VO`, 5 of 100 `FL` and 0 of 100 `EQ` and `WF` events (`geteventlist`).

> [!WARNING]
> The transformer does not write these links before
> [IFRCGo/pystac-monty#272](https://github.com/IFRCGo/pystac-monty/pull/272). The same change corrects the
> CEMS link to GDACS, which used the id `{eventid}-{episodeid}` instead of `gdacs-event-{eventid}-{episodeid}`.

### Hazard Item

A GDACS event and episode will **ALWAYS** produce one [**hazard STAC item**](https://github.com/IFRCGo/monty-stac-extension#hazard) as in the example for the [flood in Spain from 27 Oct 2024 04 Nov 2024](https://www.gdacs.org/report.aspx?eventid=1102983&episodeid=2&eventtype=FL).

- There are 2 sources for the hazards:
  1. The general event [1102983-1-geteventdata-source.json](1102983-1-geteventdata-source.json) that is the output of the [`geteventdata`](https://www.gdacs.org/gdacsapi/api/events/geteventdata?eventtype=FL&eventid=1102983) API endpoint.
  2. the detailed geometries [1102983-1-getgeometry-source.json](1102983-1-getgeometry-source.json) that is the output of the [`getgeometry`](https://www.gdacs.org/gdacsapi/api/polygons/getgeometry?eventtype=FL&eventid=1102983&episodeid=2) API endpoint. This output is a feature collection and can be pretty big as it contains multiple geojson features representing multiple levels of the hazard. The STAC item is created by finding the feature that represent the **affected** areas. It has a property `properties.Class` set to `Poly_Affected`.
- The produced hazard STAC item is in the examples [gdacs-hazards/gdacs-hazard-1102983-1.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/gdacs-hazards/gdacs-hazard-1102983-1.json).

Here is a table with the STAC fields that are mapped from the GDACS event to the STAC hazard:

| STAC field                                                                                                             | GDACS field                                                                            | Description                                                                                                             |
| ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| [id](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#id)                                  | properties.eventid + properties.episodeid                                              | Unique identifier for the hazard per episode                                                                            |
| [bbox](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#bbox)                              | bbox                                                                                   | Bounding box of the hazard                                                                                              |
| [geometry](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#geometry)                      | geometry                                                                               | Geometry of the hazard                                                                                                  |
| [collection](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#collection)                  | `gdcas-hazards`                                                                        | The collection for GDACS hazards                                                                                        |
| [title](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)                       | properties.name                                                                        | Name of the hazard                                                                                                      |
| [description](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)                 | properties.description<br/>properties.htmldescription                                  | Description of the hazard. HTML description should be privileged over plain text description and translated to markdown |
| [datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time)             | properties.fromdate                                                                    | Date and time of the hazard converted in UTC ISO 8601 format                                                            |
| [start_datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time-range) | properties.fromdate                                                                    | Start date of the hazard converted in UTC ISO 8601 format                                                               |
| [end_datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time-range)   | properties.todate                                                                      | End date of the hazard converted in UTC ISO 8601 format                                                                 |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes)\[0]                           | properties.iso3                                                                        | ISO3 code of the country where the hazard occurred. Keywords shall also contain the human readable country name         |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes)\[1..*]                        | properties.affectedcountries.iso3                                                      | List of ISO3 codes of the other countries affected by the hazard                                                        |
| [monty:hazard_codes](https://github.com/IFRCGo/monty-stac-extension#montyhazard_codes)                                 | [mappings from properties.eventtype](#mapping-from-gdacs-event-type-to-hazard-profile) | List of hazard codes converted following the GDACS hazard type to Hazard profile mapping                                |
| [assets.icon](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md)                                 | properties.icon                                                                        | Asset with the icon of the hazard                                                                                       |
| [asset.report](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md)                                | properties.url.report                                                                  | Asset with the link to the GDACS report                                                                                 |
| [`via` link](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md) in \[links]                      | properties.url.details                                                                 | Link to the GDACS hazard details page                                                                                   |
| [monty:hazard_detail](https://github.com/IFRCGo/monty-stac-extension#montyhazard_detail)                               | properties.hazard_detail                                                               | Detailed description of the hazard (more details in next section)                                                       |
| [monty:src_event_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:src_event_id) | Source event ID | Unique identifier of the event |
| [processing:version](https://github.com/stac-extensions/processing) | Generated | Semantic version of the transformer that generated the item, via the `processing:` extension |
| [processing:software](https://github.com/stac-extensions/processing) | Generated | Dependency/provenance chain (`{"pystac-monty": "<version>"}`), via the `processing:` extension |

#### Hazard Detail

The [hazard_detail](https://github.com/IFRCGo/monty-stac-extension#montyhazard_detail) field is a JSON object that contains the detailed information about the hazard. The object is a mapping of the hazard codes to the detailed information. The detailed information is a JSON object with the following fields:

| STAC field     | GDACS field                  | Description                                                            |
| -------------- | ---------------------------- | ---------------------------------------------------------------------- |
| severity_value | properties.episodealertscore | GDACS alert score of the episode (number, for example `1.0`)           |
| severity_unit  | `GDACS Severity Score`       | Constant                                                               |
| severity_label | properties.episodealertlevel | GDACS alert level of the episode: `Green`, `Orange` or `Red`           |
| estimate_type  | `primary`                    | Constant                                                               |

The alert level is for the **episode**. The event level `alertlevel` is the highest level of all the
episodes until now. Monty does not keep it: a consumer can get it as the highest `severity_label` of the
hazard items with the same `monty:src_event_id`.

##### Mapping from GDACS event type to Hazard profile

GDACS event types map to multiple classification systems for cross-system interoperability. The **2025 UNDRR-ISC** code is the **reference classification** for the Monty extension:

| GDACS Type                                           | GLIDE | EM-DAT          | **UNDRR-ISC 2025** (Reference) | Cluster   | Description           |
| ---------------------------------------------------- | ----- | --------------- | ------------------------------ | --------- | --------------------- |
| [FL](https://www.gdacs.org/Knowledge/models_fl.aspx) | FL    | nat-hyd-flo-flo | **MH0600**                     | MH-WATER  | Flooding (chapeau)    |
| [EQ](https://www.gdacs.org/Knowledge/models_eq.aspx) | EQ    | nat-geo-ear-gro | **GH0101**                     | GEO-SEIS  | Earthquake            |
| [TC](https://www.gdacs.org/Knowledge/models_tc.aspx) | TC    | nat-met-sto-tro | **MH0309**                     | MH-WIND   | Tropical Cyclone      |
| [TS](https://www.gdacs.org/Knowledge/models_ts.aspx) | TS    | nat-geo-ear-tsu | **MH0705**                     | MH-MARINE | Tsunami               |
| [VO](https://www.gdacs.org/Knowledge/models_vo.aspx) | VO    | nat-geo-vol-vol | **GH0201**                     | GEO-VOLC  | Lava Flows            |
| [DR](https://www.gdacs.org/Knowledge/models_dr.aspx) | DR    | nat-cli-dro-dro | **MH0401**                     | MH-PRECIP | Drought               |

> [!NOTE]
> All three classification codes (GLIDE, EM-DAT, UNDRR-ISC 2025) should be included in the `monty:hazard_codes` array for maximum interoperability. More specific [hazard codes](../../taxonomy.md#complete-2025-hazard-list) can be added following the characteristics of the event.

##### Hazard Magnitude and Units

In GDACS, the alert level is a score that is calculated based on the event type. Each event ype uses a specific model to calculate the alert level. The alert level is a score that is used to determine the magnitude of the event.
The following table shows the magnitude scale and unit to be used for each event type:

| GDACS event type                                                                                                                         | Magnitude scale | Magnitude unit               |
| ---------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ---------------------------- |
| [Flood [FL]](https://www.gdacs.org/Knowledge/models_fl.aspx) event type uses a severity score based on the Global Flood Detection System | 1-3             | `GDACS Flood Severity Score` |

### Impact Item

According to the event type and the fields available in the GDACS event, one or more [**impact STAC items**](https://github.com/IFRCGo/monty-stac-extension#impact) or [**exposure STAC items**](https://github.com/IFRCGo/monty-stac-extension#exposure) can be created.
The following sections describe the mapping of specific GDACS event information to these two items.

GDACS carries figures in two different places. The mapping to use depends on the event type:

| GDACS event type | Source field                             | Monty class | Section                                                                     |
| ---------------- | ---------------------------------------- | ----------- | --------------------------------------------------------------------------- |
| FL               | `properties.sendai`                      | Impact      | [Sendai indicators](#sendai-indicators)                                     |
| TC               | `properties.impacts[].resource.timeline` | Exposure    | [Tropical cyclone advisory timeline](#tropical-cyclone-advisory-timeline)   |
| WF               | `properties.impacts[].resource.impact`   | Exposure    | [Wildfire population exposure](#wildfire-population-exposure)               |
| EQ, DR, TS, VO   | none                                     | None        | See [Event types without an impact mapping](#event-types-without-an-impact-mapping) |

> [!IMPORTANT]
> The `impacts[]` figures are **exposure estimates**, not observed losses. GDACS
> computes them with a model. It counts the population inside a hazard footprint.
> It does not count the persons that the hazard harmed. The figures built from
> `impacts[]` are therefore [**exposure STAC items**](https://github.com/IFRCGo/monty-stac-extension#exposure)
> in the `gdacs-exposure` collection, with `estimate_type: modelled`. They are not impact items.
> See [Decision: exposure is not impact](#decision-exposure-is-not-impact).

> [!WARNING]
> The TC and WF sections below are the agreed mapping. The transformer does not
> follow it yet. Today it makes one TC item for each timeline entry, with the value
> of `pop`, and an id that ends with the advisory number. The work to align the
> transformer is tracked in
> [IFRCGo/pystac-monty#188](https://github.com/IFRCGo/pystac-monty/issues/188).

#### Sendai indicators

When the `sendai` field is present in the GDACS [event](#event-item), it contains an array of Sendai indicators.
Each Sendai indicator is a JSON object that shall produce an [impact item](https://github.com/IFRCGo/monty-stac-extension#impact).
The impact item shall have the following fields from both the GDACS event and the Sendai indicator:

| STAC field                                                                                                             | GDACS field                                                                                                                                                    | Description                                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| [id](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#id)                                  | properties.eventid + properties.episodeid + properties.sendai.sendaitype + properties.sendai.sendainame + properties.sendai.country + properties.sendai.region | Unique identifier for the impact                                                                                              |
| [bbox](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#bbox)                              | bbox of the geocoding of the properties.sendai.country + properties.sendai.region                                                                              | Bounding box of the impact                                                                                                    |
| [geometry](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#geometry)                      | geometry of the geocoding of the properties.sendai.country + properties.sendai.region                                                                          | Geometry of the impact                                                                                                        |
| [collection](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#collection)                  | `gdcas-impacts`                                                                                                                                                | The collection for GDACS impacts                                                                                              |
| [title](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)                       | properties.name + properties.sendai.sendaitype + properties.sendai.sendainame + properties.sendai.country + properties.sendai.region                           | Name of the impact                                                                                                            |
| [description](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)                 | properties.sendai.description                                                                                                                                  | Description of the impact. HTML description should be privileged over plain text description and translated to markdown       |
| [datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time)             | properties.sendai.onset_date                                                                                                                                   | Date and time of the event converted in UTC ISO 8601 format                                                                   |
| [start_datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time-range) | properties.sendai.onset_date                                                                                                                                   | Start date of the event converted in UTC ISO 8601 format                                                                      |
| [end_datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time-range)   | properties.sendai.expires_date                                                                                                                                 | End date of the event converted in UTC ISO 8601 format                                                                        |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes)\[0]                           | properties.iso3                                                                                                                                                | ISO3 code of the country where the event occurred. Keywords shall also contain the human readable country name                |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes)\[1..*]                        | properties.affectedcountries.iso3                                                                                                                              | List of ISO3 codes of the other countries affected by the event                                                               |
| [monty:hazard_codes](https://github.com/IFRCGo/monty-stac-extension#montyhazard_codes)                                 | [mappings from properties.eventtype](#mapping-from-gdacs-event-type-to-hazard-profile)                                                                         | List of hazard codes converted following the GDACS event type to Hazard profile mapping                                       |
| [monty:src_event_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:src_event_id) | Source event ID | Unique identifier of the event |
| [assets.icon](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md)                                 | properties.icon                                                                                                                                                | Asset with the icon of the event                                                                                              |
| [asset.report](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md)                                | properties.url.report                                                                                                                                          | Asset with the link to the GDACS report                                                                                       |
| [`via` link](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md) in [links]                       | properties.url.details                                                                                                                                         | Link to the GDACS event details page                                                                                          |
| `related` link in [links] | Generated | Links to the GDACS event item (`roles: ["event"]`) and hazard item (`roles: ["hazard"]`) of the same episode. The [cross-references](#cross-references) are on the event item only |
| [monty:corr_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:corr_id)                                   | Generated                                          | Generated following the [event correlation](../../correlation_identifier.md) convention |
| [processing:version](https://github.com/stac-extensions/processing) | Generated | Semantic version of the transformer that generated the item, via the `processing:` extension |
| [processing:software](https://github.com/stac-extensions/processing) | Generated | Dependency/provenance chain (`{"pystac-monty": "<version>"}`), via the `processing:` extension |

#### The `impacts` field

For tropical cyclones and wildfires, GDACS does not put the impact figures in the
episode payload. It puts links to them in `properties.impacts[]`. Each entry has a
`source` field that names the advisory agency, and a `resource` object of URLs:

```json
"impacts": [
  {
    "source": "JTWC",
    "resource": {
      "buffer39": "https://www.gdacs.org/gdacsapi/api/export/getimpact?id=769814",
      "buffer74": "https://www.gdacs.org/gdacsapi/api/export/getimpact?id=769813",
      "timeline": "https://www.gdacs.org/gdacsapi/api/export/gettimeline?id=769812",
      "locations": "https://www.gdacs.org/gdacsapi/api/export/getlocations?id=769738"
    }
  }
]
```

The set of resource keys depends on the event type:

| Resource key | Endpoint       | Event type | Content                                                                                | Mapped |
| ------------ | -------------- | ---------- | -------------------------------------------------------------------------------------- | ------ |
| `timeline`   | `gettimeline`  | TC         | One entry for each advisory point. Track position, wind speed and population exposure. | Yes    |
| `buffer39`   | `getimpact`    | TC         | Total exposure in the 39 kt wind buffer, with exposed countries and infrastructure.    | No     |
| `buffer74`   | `getimpact`    | TC         | The same for the 74 kt wind buffer.                                                    | No     |
| `locations`  | `getlocations` | TC         | Named places along the track.                                                          | No     |
| `impact`     | `getimpact`    | WF         | Population exposure for the burnt area.                                                | Yes    |

> [!NOTE]
> Read the `impacts[]` field from `getepisodedata`, not from `geteventdata`.
> `geteventdata` ignores the `episodeid` parameter and always returns the current
> episode. GDACS publishes the correct per-episode URL in
> `properties.episodes[].details`.

#### Tropical cyclone advisory timeline

The `timeline` resource returns `channel.item[]`. Each entry describes one point on
the storm track, as issued by the advisory agency (for example JTWC).

| GDACS field         | Type   | Meaning                                                                     |
| ------------------- | ------ | ----------------------------------------------------------------------------- |
| `id`                | string | Identifier of the timeline entry. It is unique, and stable across episodes. |
| `advisory_number`   | string | Advisory sequence number from the advisory agency.                          |
| `actual`            | string | `"True"` for an observed position. `"False"` for a forecast position.       |
| `current`           | string | `"true"` on the entry that the current advisory observed.                   |
| `advisory_datetime` | string | Validity time of the entry, in UTC, format `%d %b %Y %H:%M`.                |
| `coordinates`       | string | `"<longitude> , <latitude>"` of the track point.                            |
| `wind_speed`        | string | Maximum sustained wind, in m/s.                                             |
| `pop39`             | string | Population in the wind field of 39 kt or more.                              |
| `pop74`             | string | Population in the wind field of 74 kt or more.                              |
| `popstormsurge`     | string | Population in the storm surge zone.                                         |
| `pop`               | string | Meaning not confirmed. **Do not map this field.** See rule 3 below.         |
| `alertscore`        | string | GDACS alert score at this track point.                                      |

Reference files, trimmed to the mapped fields:

- [`api-files/1001294-9-gettimeline-source.json`](api-files/1001294-9-gettimeline-source.json) — cyclone NOUL-26, episode 9.
- [`api-files/1001294-13-gettimeline-source.json`](api-files/1001294-13-gettimeline-source.json) — the same cyclone, episode 13.

##### Three properties of the timeline that control the mapping

**1. The timeline is cumulative, and it repeats.** Each episode returns every earlier
advisory entry again, unchanged. The 9 observed entries of episode 9 are identical to
the same 9 entries of episode 13, and they keep the same `id`. A transformer that keys
the item on the episode therefore creates one duplicate for each later episode.

**2. `advisory_number` is not unique.** The current advisory appears once as an
observed position, then once more for each forecast lead time. In episode 13 below,
advisory 13 appears 4 times. Advisory 12 is absent. `advisory_number` is therefore
neither unique nor dense. Only `id` is a safe key.

**3. `pop` is not a total.** The table below is the timeline of episode 13. In advisory
9, `pop` is 0 while `pop39` counts 75 million people. In the last forecast entry, `pop`
counts 19 million while `pop39` is 0. `pop` is therefore not the sum of the wind bands,
and it is not a headline figure. Its definition is not published. Until JRC confirms
it, use `pop39` and `pop74`, which the GDACS
[tropical cyclone model](https://www.gdacs.org/Knowledge/models_tc.aspx) defines.

| advisory | `actual` | `current` | `advisory_datetime` | `wind_speed` | `pop`      | `pop39`     | `pop74`    |
| -------: | :------- | :-------- | :------------------ | -----------: | ---------: | ----------: | ---------: |
|        8 | True     | false     | 25 Jul 2026 00:00   |       36.008 |          0 |  18,897,670 |          0 |
|        9 | True     | false     | 25 Jul 2026 06:00   |        38.58 |          0 |  75,490,475 |    614,941 |
|       10 | True     | false     | 25 Jul 2026 12:00   |       41.152 |          0 |  94,850,067 |  6,094,547 |
|       11 | True     | false     | 25 Jul 2026 18:00   |       43.724 | 12,226,693 | 103,014,755 | 11,167,854 |
|       13 | True     | **true**  | 26 Jul 2026 00:00   |        38.58 | 38,543,219 |  80,042,232 | 10,640,921 |
|       13 | False    | false     | 26 Jul 2026 12:00   |       23.148 |  7,488,955 |  14,518,892 |          0 |
|       13 | False    | false     | 27 Jul 2026 00:00   |       15.432 |  8,596,681 |           0 |          0 |
|       13 | False    | false     | 27 Jul 2026 12:00   |       10.288 | 19,811,513 |           0 |          0 |

##### Mapping

Each timeline entry shall produce **one exposure item for each non-zero figure** of
`pop39`, `pop74` and `popstormsurge`. An entry with only `pop39` and `pop74` above zero
therefore produces 2 items. An entry with the three figures at zero produces none.
`popstormsurge` has no intensity: see rule 7.

| STAC field                                                                                                             | GDACS field                                                       | Description                                                                    |
| ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| [id](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#id)                                  | `gdacs-exposure-` + properties.eventid + `-` + item.id + `-` + band | Band is `pop39`, `pop74` or `popstormsurge`. **The episode is not part of the id.** See rule 1 |
| [geometry](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#geometry)                      | `null`                                                             | GDACS does not publish the wind field or the storm surge zone of a track point. A point is a location, not an area. See rule 8 |
| [collection](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#collection)                  | `gdacs-exposure`                                                   | The collection for GDACS exposure                                              |
| [datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time)             | item.advisory_datetime                                             | Validity time of the advisory point, converted to UTC ISO 8601                 |
| [start_datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time-range) | item.advisory_datetime                                             | The same value. The entry describes an instant, not a period                   |
| [end_datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time-range)   | item.advisory_datetime                                             | The same value                                                                 |
| [title](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)                       | item.name + advisory number + band                                 | For example `NOUL-26 advisory 13, population in 39 kt wind field`              |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes)                               | properties.iso3 and properties.affectedcountries.iso3              | Taken from the episode. The timeline entry has no reliable country field       |
| [monty:hazard_codes](https://github.com/IFRCGo/monty-stac-extension#montyhazard_codes)                                 | [mappings from properties.eventtype](#mapping-from-gdacs-event-type-to-hazard-profile) | `TC` maps to `MH0309`                                      |
| [monty:episode_number](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:episode_number)                | properties.episodeid                                               | The episode being processed. See rule 5                                        |
| [monty:src_event_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:src_event_id)                    | properties.eventid                                                 | Unique identifier of the event                                                 |
| [monty:corr_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:corr_id)                              | Generated                                                          | Generated following the [event correlation](../../correlation_identifier.md) convention |
| [processing:version](https://github.com/stac-extensions/processing) | Generated | Semantic version of the transformer that generated the item, via the `processing:` extension |
| [processing:software](https://github.com/stac-extensions/processing) | Generated | Dependency/provenance chain (`{"pystac-monty": "<version>"}`), via the `processing:` extension |
| `related` link in \[links] with `roles: ["hazard"]`                                                                   | the hazard item of the episode                                    | **Required.** The exposure refers to this hazard                               |
| [`via` link](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md) in \[links]                      | the `timeline` URL of the episode                                  | The URL changes with each episode. Consumers shall not use it as identity      |

The `monty:exposure_detail` object:

| Field             | Value                                                                           |
| ----------------- | ------------------------------------------------------------------------------- |
| `category`        | `people`                                                                        |
| `value`           | `pop39`, `pop74` or `popstormsurge`, as an integer, for the band of the item    |
| `unit`            | `count`                                                                         |
| `estimate_type`   | `modelled`                                                                      |
| `intensity_value` | `39` or `74`. Not present for `popstormsurge`                                   |
| `intensity_unit`  | `kt`. Not present for `popstormsurge`                                           |
| `intensity_range` | `at_or_above`. Not present for `popstormsurge`                                  |
| `intensity_label` | The band, in words. For example `Wind field of 39 kt or more`. Not present for `popstormsurge` |
| `area_definition` | `Storm surge zone`, for `popstormsurge` only                                    |

For example, entry `271323` of
[`api-files/1001294-13-gettimeline-source.json`](api-files/1001294-13-gettimeline-source.json)
(advisory 11, 25 Jul 2026 18:00) gives two items: `gdacs-exposure-1001294-271323-pop39`
with `value: 103014755` and `intensity_value: 39`, and `gdacs-exposure-1001294-271323-pop74`
with `value: 11167854` and `intensity_value: 74`. The two figures overlap, and a client
must not add them.

Rules:

1. **Key the item on `item.id`, not on the episode.** The identifier is stable across
   episodes. Re-ingestion of a later episode then updates the same item, instead of
   creating a duplicate.
2. **Ingest every entry, of every episode.** Forecast entries of an earlier episode
   carry their own `id`, so they stay as a record of what GDACS forecast at the time.
   Observed entries collapse onto the item that an earlier episode already created.
3. **`estimate_type` is always `modelled`.** The `actual` field describes the track
   position, not the exposure figure. GDACS models the exposure for observed positions
   in the same way as for forecast positions.
4. **`intensity_range` is always `at_or_above` for a wind band.** `pop74` is a part of `pop39`.
   The storm surge zone and the wind fields can overlap too. Do not add the three figures.
5. **`monty:episode_number` is the episode being processed.** Because observed entries
   repeat, this field can change on re-ingestion. It carries the last episode that
   published the entry, not the first.
6. **Skip only the entry that fails.** If the transformer cannot build the item for one
   timeline entry, it skips that entry and logs a warning. The other entries of the
   episode are still mapped. The transformer does this since
   [IFRCGo/pystac-monty#261](https://github.com/IFRCGo/pystac-monty/pull/261).
7. **`popstormsurge` has an area definition and no intensity.** GDACS gives a count for the
   storm surge zone and no intensity value (pattern X3 of the
   [Exposure ↔ Impact boundary rules](../../exposure-impact-boundary.md#2-pattern-catalogue)).
   The value is `0` in all the entries of the two reference files, so no committed payload
   shows a figure above zero.
8. **The geometry is `null`.** The count covers the wind field, and GDACS does not publish
   the wind field of each track point. If the hazard item gives the wind field of the same
   track point, a transformer can use it.

> [!WARNING]
> Monty has no field that marks an estimate as a forecast. `estimate_type` describes
> where a figure comes from. It does not say whether the figure is about the future. A
> cyclone forecast and a post-event model run both map to `modelled`. A consumer can
> therefore tell a forecast entry from an observed entry only by its datetime. See
> [Open questions](#open-questions-raised-by-this-mapping).

#### Wildfire population exposure

For wildfires, `properties.impacts[].resource.impact` returns a `getimpact` document.
The `source` is `GWIS`. The document has this shape:

| GDACS field                                              | Meaning                                                    |
| -------------------------------------------------------- | ------------------------------------------------------------ |
| `modelname`                                              | `WF`                                                       |
| `modelrun`                                               | Timestamp of the model run                                 |
| `modelstatus`                                            | Status of the model run, for example `info: processing ok` |
| `datums[].datum[]` with `datasource: "POP"`              | The population scalars                                     |
| `datums[].datum[]` with `datasource: "country"`          | Exposed countries, with `ISO_3DIGIT`                       |
| `datums[].datum[]` with `datasource: "INPUT PARAMETERS"` | The burnt area, as a WKT `MULTIPOLYGON` in `Shape`         |

The `POP` datum carries a series of scalars:

| Scalar        | Meaning                                            |
| ------------- | ---------------------------------------------------- |
| `POPAFFECTED` | Population in the burnt area. Equal to `SUMPOP0.0`  |
| `SUMPOP1.0`   | Population within 1 km of the burnt area            |
| `SUMPOP2.0`   | Population within 2 km                              |
| `SUMPOP5.0`   | Population within 5 km                              |
| `SUMPOP10.0`  | Population within 10 km                             |

`POPAFFECTED` is an exposure figure: it counts the population in the burnt area. A burnt
area has no intensity value, so the item has an area definition (pattern X3 of the
[Exposure ↔ Impact boundary rules](../../exposure-impact-boundary.md#2-pattern-catalogue)).

Each `getimpact` document shall produce **one exposure item** from `POPAFFECTED`.

| STAC field | GDACS field                                                                          | Description                                                          |
| ---------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| id         | `gdacs-exposure-` + properties.eventid + `-` + properties.episodeid + `-popaffected` | The impact document has no identifier of its own                     |
| geometry   | the `Shape` WKT of the `INPUT PARAMETERS` datum                                       | The burnt area. `null` if `Shape` is absent, and never the event point |
| datetime   | properties.fromdate of the episode                                                    | The document has no observation time, only a model run time          |
| collection | `gdacs-exposure`                                                                      | The collection for GDACS exposure                                    |

The item has a `related` link with `roles: ["hazard"]` to the hazard item of the episode.

The `monty:exposure_detail` object:

| Field             | Value                         |
| ----------------- | ----------------------------- |
| `category`        | `people`                      |
| `value`           | `POPAFFECTED`, as an integer  |
| `unit`            | `count`                       |
| `estimate_type`   | `modelled`                    |
| `area_definition` | `Burnt area`                  |

The `SUMPOP` figures are not mapped: they count the population near the burnt area, not in it.

The `modelname`, `modelrun` and `modelstatus` fields show that GDACS derived this
figure from a model. `estimate_type` is therefore `modelled`, and never `primary`.

#### Event types without an impact mapping

GDACS publishes no usable impact figures for EQ, DR, TS and VO. These event types
produce an [event item](#event-item) and a [hazard item](#hazard-item) only. For EQ,
the alert score and the population exposure appear in the event description text, not
in a structured field. A mapping from free text is not reliable enough to specify here.

#### Decision: exposure is not impact

`pop39`, `pop74` and `POPAFFECTED` count the persons inside a hazard footprint. They do
not count the persons that the hazard harmed. UNDRR keeps these two concepts apart:
*exposure* is the presence of persons or assets in hazard-prone areas, and *impact* is
the effect of the hazard on them.

Monty has an [Exposure class](https://github.com/IFRCGo/monty-stac-extension#exposure)
for these figures. They are exposure items in the `gdacs-exposure` collection. They are
not impact items, and the `gdacs-impacts` collection holds only effects (the Sendai
indicators). A consumer that sums `affected_total` across sources does not pick up
these figures, which is the intended behaviour.

#### Open questions raised by this mapping

One question in this mapping belongs to the Monty model, not to GDACS. It is open
for the Montandon Technical Working Group:

1. **Should Monty mark an estimate as a forecast?** `estimate_type` describes
   provenance. It cannot say whether an estimate is about the future.

The second question of an earlier version of this document, "should exposure be a class
of its own?", is answered: the Exposure class exists.

Until the group settles this question, the rules above hold.
