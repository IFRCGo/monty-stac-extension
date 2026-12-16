# Pacific Disaster Center (PDC)

The Pacific Disaster Center (PDC) tracks a wide range of natural and human made hazards viz. **Tropical Cyclone**, **Earthquake**, **Flood**, **Landslides**, **Wildfire**, **Drought**, **Volcanic Eruptions** etc to support disaster preparedness, response, and risk reduction efforts.

This document describes the PDC transformer at
[IFRCGo/pystac-monty@b831436](https://github.com/IFRCGo/pystac-monty/commit/b831436a02deedbee6effaf5a3d1a1d76ddd3000)
(`pystac_monty/sources/pdc.py`). Each statement about the items was checked by a run of that
transformer on the upstream fixtures in
[`tests/data/pdc/`](https://github.com/IFRCGo/pystac-monty/tree/b831436a02deedbee6effaf5a3d1a1d76ddd3000/tests/data/pdc)
(hazard `313159`, a landslide warning in Peru), and on variants of them: no exposure data, two snapshots,
two countries and an unknown hazard type. The examples and the sample data of this repository use
hazard `352320`, an observed volcano in Mexico, because the transformer now makes no item for a
warning (see [Observed hazards only](#observed-hazards-only-temporary-rule)).

> [!IMPORTANT]
> The [Exposure item](#exposure-item) section is the mapping for Monty v2. The transformer at the commit
> above does not follow it yet: it writes the same figures as impact items, in the collection
> `pdc-impacts`, with the type `potentially_affected` or `cost`. The two exposure examples are the
> transformer output, changed by hand to the v2 mapping.

## Collection: `pdc-events`

A STAC collection hold all the PDC events.

- Name: Pacific Disaster Center
- Code: PDC
- Source organization: Pacific Disaster Center
- Source code:
- Source type: International Organization
- Source organization email: <info@pdc.org>
- Source URL: <https://www.pdc.org/>
- Source Data License: Restricted — disaster/emergency management use only, no redistribution without authorization (PDC Terms & Conditions)
- Source for: event, hazard, exposure

The three PDC collections (`pdc-events`, `pdc-hazards`, `pdc-exposure`) are marked private
([#195](https://github.com/IFRCGo/monty-stac-extension/pull/195)), because of this license.

Examples: the transformer output for the sample data of this folder, with the `self`, `collection` and
`related` links changed to point into this repository, and only two of the 19 exposure items:

- Event: [pdc-event-62006159-a6da-45d8-b739-8d0940876fa1-352320.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/pdc-events/pdc-event-62006159-a6da-45d8-b739-8d0940876fa1-352320.json)
- Hazard: [pdc-hazard-62006159-a6da-45d8-b739-8d0940876fa1-352320.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/pdc-hazards/pdc-hazard-62006159-a6da-45d8-b739-8d0940876fa1-352320.json)
- Exposure, total population: [pdc-exposure-…-population-total-MEX-0.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/pdc-exposure/pdc-exposure-62006159-a6da-45d8-b739-8d0940876fa1-352320-1751032040986-1-population-total-MEX-0.json)
- Exposure, capital: [pdc-exposure-…-capital-total-MEX-0.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/pdc-exposure/pdc-exposure-62006159-a6da-45d8-b739-8d0940876fa1-352320-1751032040986-1-capital-total-MEX-0.json)

The fixture is in this folder, as sample data: the hazard record
[352320-hazard_data.json](352320-hazard_data.json) and the exposure snapshot
[352320-exposure_detail.json](352320-exposure_detail.json). The bundle
[352320-bundle.json](352320-bundle.json) names the two files for the batch exporter `pdc`.
`scripts/check_example_drift.py` runs the transformer on the bundle and compares the result with
the four examples.

## Real events only

A PDC hazard record has a `category_ID`: `EVENT`, `EXERCISE`, `RESPONSE` or `OTHER`. PDC confirmed
that only `EVENT` is a real hazard
([#257](https://github.com/IFRCGo/monty-stac-extension/issues/257)). **The transformer makes no
item for a record of another category**, and counts it as skipped. This check comes before the
observed-only rule below, and it has no switch.

The ETL asks PDC for `EVENT` only, and the transformer skips any other category as a second
safeguard. PDC confirmed that the filter on the category in the request is the correct method.

The other categories are rare: from 2015 to 2026, PDC counts 113 `EXERCISE`, 145 `RESPONSE` and 3
`OTHER` records of 505,281
([count](https://github.com/IFRCGo/monty-stac-extension/issues/257#issuecomment-7512995747)). The
names of the `RESPONSE` records show a real event with a response label, for example "Hurricane
Milton (Response Support)". Such a record is possibly a response, not a hazard, and its correct
form in Monty is then a response item. This is not decided ([#279](https://github.com/IFRCGo/monty-stac-extension/issues/279)).

All the records that we examined are `EVENT` (the sample data of this repository, the upstream
fixtures, and 400 records of a 2025 extraction), so no real record of another category is
available as a fixture. The transformer test changes the category of a fixture record.

## Observed hazards only (temporary rule)

PDC publishes two kinds of hazard record with the same fields:

- an **observed hazard**: the hazard occurred, or an instrument or a person detected or reported it
  (an earthquake, a fire that a satellite detected, volcanic activity that was reported);
- a **warning**: an agency or a model says that a hazard is expected or possible (a flood watch, a
  fire weather statement, a landslide warning from a model, a tropical cyclone forecast).

Monty has no field that says "this is a forecast"
([Discussion #110](https://github.com/IFRCGo/monty-stac-extension/discussions/110),
[Discussion #168](https://github.com/IFRCGo/monty-stac-extension/discussions/168)). Before this rule,
the transformer wrote a warning as an observed event and hazard. So, as a temporary rule, **the
transformer makes items only for an observed hazard**. A warning gives no item. The decision, the
evidence and the evaluation are in [#232](https://github.com/IFRCGo/monty-stac-extension/issues/232).

No PDC field tells the two kinds apart: `severity_ID` is a threat level (`WARNING` means "imminent or
occurring"), and `category_ID` and `status` are the same for the two. PDC confirmed that the API has
no field for this, and that `creator` is an internal value that is not a signal. PDC plans a
certainty field; the rule stays until then
([#232](https://github.com/IFRCGo/monty-stac-extension/issues/232#issuecomment-7369010083)). The
`type_ID` of a hazard does not change between updates. The transformer reads the
**first sentence of `description`**, which PDC writes from one template for each product:

| First sentence (pattern) | Example | Status |
| --- | --- | --- |
| `has occurred` | "An earthquake with a magnitude of 5.5 … has occurred …, as reported by … USGS" | observed |
| `has been detected` | "A Potential Large and/or Intense Wildfire has been detected for …" | observed |
| `reports … activity` | "National Interagency Fire Center (NIFC) reports Wildfire activity for …" | observed |
| `has been reported`, `have been reported` | "Volcanic activity has been reported for Popocatepetl in Mexico, by …" | observed |
| issuer `National Bushfire Extents` | "Geoscience Australia National Bushfire Extents (NRT) has issued a Wildfire warning" (the mapped extent of an active fire) | observed |
| `forecast has been issued` | "A tropical cyclone forecast has been issued by National Hurricane Center (NHC) …" | warning |
| `has been indicated by` | "A Landslide Warning has been indicated by the Landslide Hazard Assessment Model (LHASA) …" | warning |
| `has issued`, `have issued` | "NWS Miami FL has issued a FA Watch for …" | warning |
| `was issued`, `were issued`, `has been issued`, `have been issued` | "A Mekong River Commission (MRC) Riverine Flood Warning was issued for …" | warning |
| no pattern | | unknown |

The patterns are tried in this order, so the observed patterns come first. One more check uses the
dates: when `start_Date` is after `create_Date`, the status is `warning`. The reverse is not a sign
of an observed hazard, because most warnings start on the day of their creation.

Only the status `observed` gives items. A `warning` or an `unknown` record is skipped, and the
transform summary counts it in `skipped_rows` (not in `failed_rows`). An `unknown` record also gives a
warning in the log, so a new PDC template shows as a count that rises.

> [!WARNING]
> **Limits of this rule.**
>
> - It reads text templates. PDC can change them.
> - The patterns come from 197 records of four hazard types (flood, wildfire, earthquake, tropical
>   cyclone), one landslide and one volcano. On these records, no warning is kept as observed. One
>   observed record and 10 records that are both observed and forecast are skipped: 7 flood warnings
>   where flooding already occurs, 2 tropical cyclones (an observed position and a forecast) and 1
>   fire weather statement.
> - Most floods and all tropical cyclones of PDC give no item with this rule.
> - Most observed wildfire records are satellite heat detections that PDC calls "potential". The
>   heat can come from an industrial source or from agricultural burning.
> - The population and capital figures of an observed hazard are still exposure from a model, not
>   observed impacts (see [Exposure Detail](#exposure-detail)).

## Data flow

The ETL ([montandon-etl](https://github.com/IFRCGo/montandon-etl), `apps/etl/etl_tasks/pdc.py` and
`apps/etl/extraction/sources/pdc/extract.py`) uses these PDC Sentry endpoints:

1. **Hazard list:** `POST https://sentry.pdc.org/hp_srv/services/hazards/t/json/search_hazard`, with a
   `createDate` window. The window starts at `PDC_START_DATE` (default: the first day of the current
   month) and ends now.
2. **Exposure list** of each hazard: `https://sentry.pdc.org/hp_srv/services/hazard/{uuid}/exposure`.
   It gives the timestamps of the exposure snapshots.
3. **Exposure detail** of each snapshot: `https://sentry.pdc.org/hp_srv/services/hazard/{uuid}/exposure/{timestamp}`.
4. **Hazard area** (GeoJSON): `https://sentry.pdc.org/hp_srv/services/mags/1/json/get_mags?hazard_id={hazard_ID}`.
   The response is a GeoJSON FeatureCollection (the PDC Smart Alert). Hazards from about ID 85333
   (October 2018) can have one. An older hazard, or a hazard without a Smart Alert, gives an empty
   collection, not a 404. When there are several features, the one with `isActive: true` is the
   current alert. The area of the alert is larger than the hazard itself
   ([montandon-etl#467](https://github.com/IFRCGo/montandon-etl/issues/467)).

The ETL keeps a hash of each exposure detail, without its timestamp. A snapshot with the same
content as the one before it is not sent again to the transformer.

### Transformer input

`PDCDataSource` takes a `PDCDataSourceType`:

```python
PDCDataSourceType(
    source_url: str,
    uuid: str,                                   # the PDC hazard uuid
    hazard_data: File | Memory,                  # the hazard list (search_hazard response)
    exposure_detail_data: list[File | Memory],   # zero, one or more snapshots of this hazard
    geojson_path: str,                           # where the hazard area GeoJSON is stored
)
```

`exposure_detail_data` can be empty. A single `File` or `Memory` is also accepted.

## Items made for one PDC hazard

| Item | Number | Condition |
| --- | --- | --- |
| Event | 1 | When the record is a [real event](#real-events-only), the hazard is [observed](#observed-hazards-only-temporary-rule) and `type_ID` is in the [Hazard Type Mapping](#hazard-type-mapping) |
| Hazard | 1 | Same as the event |
| Exposure | One per snapshot × [exposure field](#exposure-detail) × `totalByAdmin` row | Only for a valid snapshot, and only when the field has a value |

For the sample data (one snapshot, one `totalByAdmin` row), the transformer makes 21 items: the
event, the hazard and 19 exposure items. With a second snapshot that has three `totalByAdmin` rows,
it makes 78 items: the event, the hazard, 19 exposure items for the first snapshot and 57 for the
second.

## Event Item

| STAC field | PDC field | Description |
| --- | --- | --- |
| [id](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#id) | `uuid`, `hazard_ID` | `pdc-event-{uuid}-{hazard_ID}`, e.g. `pdc-event-62006159-a6da-45d8-b739-8d0940876fa1-352320`. The id does not change when a new snapshot comes |
| [geometry](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#geometry) | `latitude`, `longitude` | Point |
| [bbox](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#bbox) | `longitude`, `latitude` | The bbox of the point |
| [collection](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#collection) | `pdc-events` | |
| [datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time) | `start_Date` | Milliseconds since epoch, converted to UTC |
| [expires](https://github.com/stac-extensions/timestamps) | `end_Date`, `autoexpire` | Only when `autoexpire` is `Y`: `end_Date`, milliseconds since epoch, converted to UTC. It is the time when the PDC record expires, not the end of the hazard. The item then declares the timestamps extension. The items have no `start_datetime` and no `end_datetime`, because PDC gives no end of the hazard (see [Limitations](#limitations-and-exclusions)) |
| [title](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics) | `hazard_Name` | |
| [description](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics) | `description` | HTML converted to Markdown. `NA` when it is empty |
| roles | Fixed | `["source", "event"]` |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes) | `totalByCountry[].country` of all the snapshots | The ISO3 codes of all the snapshots, earliest snapshot first, in source order, with no duplicates. Without exposure data, the country of the hazard point from the geocoder, else `UNK` |
| [monty:hazard_codes](https://github.com/IFRCGo/monty-stac-extension#montyhazard_codes) | `type_ID` | The three codes of the [Hazard Type Mapping](#hazard-type-mapping), e.g. `["GH0300", "LS", "nat-geo-mmd-lan"]` |
| [monty:episode_number](https://github.com/IFRCGo/monty-stac-extension#montyepisode_number) | Fixed | Always `1`. PDC has no episode number |
| [monty:src_event_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:src_event_id) | `hazard_ID` | e.g. `352320` |
| [monty:corr_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:corr_id) | Generated | Generated following the [event correlation](../../correlation_identifier.md) convention, with the first country code, e.g. `20250627-MEX-979608-GH0201-1-GCDB` |
| [keywords](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics) | Derived | The hazard keywords, then the `admin0` names of `totalByCountry` of all the snapshots, with no duplicates, e.g. `["Geological", "Lava Flows (Lava Domes)", "Volcanic", "Mexico"]`. Without exposure data, no country name |
| `Maps` asset | `geojson_path` | The hazard area GeoJSON, with `type: geojson`. The ETL stores a copy of the `get_mags` response and gives its URL. The examples use the PDC `get_mags` URL. The response is the PDC Smart Alert, a FeatureCollection that can be empty (see [Data flow](#data-flow)) |
| `report` asset | `snc_url` | The PDC report page, with `type: html`. Only when `snc_url` has a value |
| `related` links | Generated | To the hazard item and to each exposure item |
| [processing:version](https://github.com/stac-extensions/processing) | Generated | Semantic version of the transformer that generated the item, via the `processing:` extension |
| [processing:software](https://github.com/stac-extensions/processing) | Generated | Dependency/provenance chain (`{"pystac-monty": "<version>"}`), via the `processing:` extension |

> [!NOTE]
> The earliest snapshot comes first, so a new snapshot can only add countries at the end of
> `monty:country_codes`. The first code, and so `monty:corr_id`, stays the same
> ([IFRCGo/pystac-monty#273](https://github.com/IFRCGo/pystac-monty/pull/273),
> [#276](https://github.com/IFRCGo/pystac-monty/pull/276)). The rules for multi-country items are in
> [`monty:country_codes`](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes).

### Hazard Type Mapping

PDC (Pacific Disaster Center) tracks a wide range of natural and geopolitical hazards. The **2025 UNDRR-ISC** code is the **reference classification** for the Monty extension. The transformer maps the `type_ID` value of the hazard:

**Natural Hazards:**

| PDC Type            | `type_ID`            | GLIDE | EM-DAT              | **UNDRR-ISC 2025** (Reference) | Cluster      | Description                      | PDC definition (9 Dec 2026) |
| ------------------- | -------------------- | ----- | ------------------- | ------------------------------ | ------------ | -------------------------------- | --- |
| Avalanche           | `AVALANCHE`          | AV    | nat-hyd-mmw-ava     | **MH0801**                     | MH-TERR      | Avalanche                        |  |
| Biomedical          | `BIOMEDICAL`         | EP    | nat-bio-epi-dis     | **BI0101**                     | BIO-INFECT   | Airborne Diseases (wrong for most records, see the note)|  |
| Drought             | `DROUGHT`            | DR    | nat-cli-dro-dro     | **MH0401**                     | MH-PRECIP    | Drought                          |  |
| Earthquake          | `EARTHQUAKE`         | EQ    | nat-geo-ear-gro     | **GH0101**                     | GEO-SEIS     | Earthquake                       |  |
| Extreme Temperature (heat) | `EXTREMETEMPERATURE` | HT | nat-met-ext-hea | **MH0501**                     | MH-TEMP      | Heatwave (see the note)          | Extreme heat and extreme cold, including wind chill |
| Extreme Temperature (cold) | `EXTREMETEMPERATURE` | CW | nat-met-ext-col | **MH0502**                     | MH-TEMP      | Cold Wave (see the note)         | Extreme heat and extreme cold, including wind chill |
| Flood               | `FLOOD`              | FL    | nat-hyd-flo-flo     | **MH0600**                     | MH-WATER     | Flooding (chapeau)               |  |
| High Wind           | `HIGHWIND`           | VW    | nat-met-sto-sto     | **MH0301**                     | MH-WIND      | Wind (general)                   |  |
| Landslide           | `LANDSLIDE`          | LS    | nat-geo-mmd-lan     | **GH0300**                     | GEO-GFAIL    | Gravitational Mass Movement      |  |
| Severe Weather      | `SEVEREWEATHER`      | ST    | nat-met-sto-sev     | **MH0103**                     | MH-CONV      | Thunderstorm (nearest code; the type is a catch-all, see the note)| Rain, heavy rain, fog, freezing rain and general weather warnings |
| Storm               | `STORM`              | ST    | nat-met-sto-sto     | **MH0103**                     | MH-CONV      | Thunderstorm                     | Thunderstorms, squalls, severe local storms |
| Tornado             | `TORNADO`            | TO    | nat-met-sto-tor     | **MH0305**                     | MH-WIND      | Tornado                          |  |
| Tropical Cyclone    | `CYCLONE`            | TC    | nat-met-sto-tro     | **MH0306**                     | MH-WIND      | Depression or cyclone| Tropical cyclones, hurricanes, tropical storms, and extra-tropical cyclones |
| Tsunami             | `TSUNAMI`            | TS    | nat-geo-ear-tsu     | **MH0705**                     | MH-MARINE    | Tsunami                          |  |
| Volcano             | `VOLCANO`            | VO    | nat-geo-vol-vol     | **GH0201**                     | GEO-VOLC     | General volcanic activity, including ash. The ash code `GH0202` is not used, because the type is general| Eruptions and ash, mainly from the Volcanic Ash Advisory Centers |
| Wildfire            | `WILDFIRE`           | WF    | nat-cli-wil-wil     | **EN0205**                     | ENV-FOREST   | Wildfires                        |  |
| Winter Storm        | `WINTERSTORM`        | OT    | nat-met-sto-bli     | **MH0403**                     | MH-PRECIP    | Blizzard (nearest code; the type also holds snow and ice storms)| Snow, blizzard, ice storm |

**Geopolitical Hazards:**

| PDC Type          | `type_ID`           | GLIDE | EM-DAT          | **UNDRR-ISC 2025** (Reference) | Cluster      | Description                      |
| ----------------- | ------------------- | ----- | --------------- | ------------------------------ | ------------ | -------------------------------- |
| Active Shooter    | `ACTIVESHOOTER`     | OT    |                 | **SO0301**                     | SOC-BEH      | Violence                         |
| Civil Unrest      | `CIVILUNREST`       | CE    |                 | **SO0103**                     | SOC-CONF     | Civil Unrest                     |
| Political Conflict| `POLITICALCONFLICT` | CE    |                 | **SO0103**                     | SOC-CONF     | Civil Unrest (nearest code)      |
| Terrorism         | `TERRORISM`         | OT    |                 | **SO0301**                     | SOC-BEH      | Violence                         |

> [!NOTE]
> The codes of a type come from one row of the [Cross-Classification Mapping](../../taxonomy.md#cross-classification-mapping). The four geopolitical types have no EM-DAT code in that table, so they get only two codes. More specific [hazard codes](../../taxonomy.md#complete-2025-hazard-list) can be added following the characteristics of the event.
>
> **PDC definitions:** the last column has the words of PDC for six broad types, as [posted in #257](https://github.com/IFRCGo/monty-stac-extension/issues/257#issuecomment-7581032572).
>
> **Extreme Temperature:** PDC confirms that the type holds heat and cold (wind chill included), and gives no field that tells heat from cold, so the transformer reads the words of `hazard_Name` and `description` ([pystac-monty#319](https://github.com/IFRCGo/pystac-monty/pull/319), closes [#113](https://github.com/IFRCGo/pystac-monty/issues/113)). The match ignores case and starts at a word boundary:
>
> - **Cold** (`MH0502`, `nat-met-ext-col`, `CW`): `cold`, `freeze`, `freezing`, `chill`, `wind chill`, `windchill` or `winter`.
> - **Heat** (`MH0501`, `nat-met-ext-hea`, `HT`): `heat` (also as the start of `heatwave`), or the whole word `hot` (not `hotel`).
>
> When the words are of both kinds (e.g. "Heat after the cold") or of neither kind (e.g. "Extreme Temperature" with no other clue), the transformer makes no item, logs a warning, and counts the hazard as a skipped row (not a failed row). No committed fixture is an `EXTREMETEMPERATURE` hazard, so how many PDC records fall in each class is not known.
>
> **Cyclone:** PDC says that the type also holds extra-tropical cyclones. So the code is `MH0306` (Depression or Cyclone), not `MH0309` (Tropical Cyclone), by the rule of the [taxonomy](../../taxonomy.md#cross-classification-mapping) for `nat-met-sto-tro` ([#94](https://github.com/IFRCGo/monty-stac-extension/issues/94)).
>
> **Severe Weather:** PDC uses the type as a catch-all for rain, fog, freezing rain and general weather warnings. The codes are those of the crosswalk row for severe weather: `ST`, `nat-met-sto-sev`, `MH0103`. `MH0103` (Thunderstorm) is the nearest code, not an exact one ([pystac-monty#296](https://github.com/IFRCGo/pystac-monty/issues/296)).
>
> **Biomedical:** the transformer gives `BI0101` (Airborne Diseases) to all the records, and this is wrong for most of them. Of the 1,366 `BIOMEDICAL` hazards from 2015 to 2026, about 84% are air quality alerts, 12% are disease outbreaks and 3% are water contamination alerts ([count by name](https://github.com/IFRCGo/monty-stac-extension/issues/257#issuecomment-7584950770)). The ETL fetches the type. The codes are an open decision (see [Scope by PDC type](#scope-by-pdc-type)).
>
> **Unknown `type_ID`:** the transformer logs a warning, makes no item for the hazard, and counts the hazard as a failed row.
>
> **Types with no UNDRR-ISC 2025 code:** the transformer makes no item for the eight types below, logs a warning, and counts the hazard as a failed row. A hazard item must have one UNDRR-ISC 2025 code, and the 2025 profiles have no code at the granularity that PDC states for these types. A specific code would add precision that PDC does not give ([pystac-monty#296](https://github.com/IFRCGo/pystac-monty/issues/296)).
>
> | PDC Type   | `type_ID`    | Hazards in PDC | Old code (before [#227](https://github.com/IFRCGo/monty-stac-extension/pull/227)) | Why the old code was wrong            | Why no code fits                                                                      |
> | ---------- | ------------ | -------------: | ------------------------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------- |
> | Accident   | `ACCIDENT`   |          5,476 | `TL0200`                                                                        | Not in any version of the taxonomy    | General accident. The Technological type has no general code.                         |
> | Combat     | `COMBAT`     |         22,760 | `SO0201`                                                                        | `SO0201` is Explosive Ordnance        | The type does not say if the conflict is international (`SO0101`) or not (`SO0102`).  |
> | Cyber      | `CYBER`      |          1,694 | `TL0601`                                                                        | `TL0601` is Radioactive Waste         | The Cyberhazards cluster has seven specific codes and no general code.                |
> | High Surf  | `HIGHSURF`   |          2,689 | `MH0702`                                                                        | `MH0702` is Seiche                    | The 2025 profiles have no code for wave action.                                       |
> | Man Made   | `MANMADE`    |            226 | `TL0000`                                                                        | Not in any version of the taxonomy    | General man-made hazard. The Technological type has no general code.                  |
> | Marine     | `MARINE`     |          4,807 | `MH0700`                                                                        | Not in any version of the taxonomy    | The Marine-related cluster has no general code.                                       |
> | Occurrence | `OCCURRENCE` |             34 | `OT0000`                                                                        | Not in any version of the taxonomy    | The type has no hazard meaning.                                                       |
> | Weapons    | `WEAPONS`    |             31 | `SO0201`                                                                        | `SO0201` is Explosive Ordnance        | The type does not say which weapon or which use.                                      |
>
> The eight types are 37,717 of the 546,722 hazards that PDC lists, about 7%. Combat is 60% of them. The counts are PDC's totals for all time, from the `get_hazards_count_all` service, as [posted in #227](https://github.com/IFRCGo/monty-stac-extension/pull/227#issuecomment-7335459747) on 2 December 2026. They include warnings, which give no item under the [observed hazards rule](#observed-hazards-only-temporary-rule), so the number of items lost is smaller. PDC also lists three types that are not in the mapping and so give no item: `EQUIPMENT` (75), `INCIDENT` (391) and `UNIT` (267). PDC retired `INCIDENT`. PDC did not give the meaning of `EQUIPMENT` and `UNIT`. PDC plans new types in 2027 (air quality, for example); a new type is an unknown `type_ID` until the mapping has it, so it shows as failed rows. A later rule that reads the PDC name and description could give some of these hazards a specific code ([pystac-monty#296](https://github.com/IFRCGo/pystac-monty/issues/296)); this is not scheduled.
>
> **A second count, on a different base.** PDC also gave its count of **public** hazards from 2015 to 2 December 2026: 479,713 hazards, of which 30,860 are of the eight types (`COMBAT` 18,228, `MARINE` 4,658, `ACCIDENT` 4,458, `HIGHSURF` 1,927, `CYBER` 1,513, `MANMADE` 33, `OCCURRENCE` 22, `WEAPONS` 21), as [posted in pystac-monty#304](https://github.com/IFRCGo/pystac-monty/issues/304#issuecomment-7368958856). The two counts do not have the same period and the same visibility, so do not mix them: `INCIDENT` is 391 in the first one and 8 in the second one.
>
> **PDC definitions of two of the eight types.** `HIGHSURF`: high surf and large coastal surf alerts, mostly from national meteorological agencies. `MARINE`: alerts for coastal waters, offshore waters and high seas, usually warnings for shipping and marine activities. The two types are alerts for people at sea or on the shore, and the 2025 profiles have no code at this level, so they still give no item.
>
> **Scope decision — `HIGHWIND` ([pystac-monty#196](https://github.com/IFRCGo/pystac-monty/issues/196)):** PDC issues `HighWind` from NWS High Wind Warnings/Advisories — sustained wind of 40 mph (35 kt) or more for 1 hour or more, or gusts of 58 mph (50 kt) or more, when no tropical cyclone or thunderstorm is present. This is a general wind event, not a Beaufort-scale term. So it maps to **MH0301 (Wind)**, not **MH0303 (Gale)**. This choice follows the existing GLIDE↔EM-DAT↔UNDRR crosswalk in [taxonomy.md](../../taxonomy.md#complete-2025-hazard-list) (`VW` → `nat-met-sto-sto` → `MH0301`).

### Scope by PDC type

The scope has one rule: **a PDC type is in scope when it is a hazard and one UNDRR-ISC 2025 code
fits it at the precision that PDC gives.** An impact is not a condition: the PDC hazard and its
exposure figures are different items. Societal types are in scope by the same rule as natural
types ([#257](https://github.com/IFRCGo/monty-stac-extension/issues/257), [#176](https://github.com/IFRCGo/monty-stac-extension/issues/176)).

"ETL" says if the ETL asks PDC for the type. "Items" says what the transformer does with a real,
observed record of the type.

| `type_ID` | ETL | Items | UNDRR-ISC 2025 | Reason |
| --- | --- | --- | --- | --- |
| `AVALANCHE`, `DROUGHT`, `EARTHQUAKE`, `EXTREMETEMPERATURE`, `FLOOD`, `HIGHWIND`, `LANDSLIDE`, `SEVEREWEATHER`, `STORM`, `TORNADO`, `CYCLONE`, `TSUNAMI`, `VOLCANO`, `WILDFIRE`, `WINTERSTORM` | Fetched | Yes | See the [mapping](#hazard-type-mapping) | Natural hazard with a code |
| `BIOMEDICAL` | Fetched | Yes, with `BI0101` | `BI0101`, to change | Disease outbreaks are in scope. Air quality and water contamination alerts are not infections. The code of each disease is an open decision |
| `CIVILUNREST`, `POLITICALCONFLICT` | Not fetched | Yes | `SO0103` | In scope. Not fetched until a sample of each type passes the observed-only rule |
| `ACTIVESHOOTER`, `TERRORISM` | Not fetched | Yes | `SO0301` | Same as above. `SO0301` (Violence) fits the two types and adds no narrower class |
| `COMBAT` | Not fetched | No item | None | A hazard, but no code fits. See below |
| `WEAPONS` | Not fetched | No item | None | The type does not say which weapon or which use |
| `ACCIDENT`, `MANMADE`, `CYBER` | Not fetched | No item | None | A hazard, but the Technological type has no general code |
| `HIGHSURF`, `MARINE` | Not fetched | No item | None | Alerts for people at sea or on the shore. No code for wave action or for general marine conditions |
| `OCCURRENCE` | Not fetched | No item | None | The type has no hazard meaning |
| `INCIDENT` | Not fetched | No item | None | Retired by PDC |
| `EQUIPMENT`, `UNIT` | Not fetched | No item | None | Meaning not known. The names suggest PDC resources, not hazards, and 27 of the 113 exercise records have these types |

**How to include or exclude societal hazards.** All the societal codes start with `SO`, and no
other code does. The event and exposure items have the code in `monty:hazard_codes` with the GLIDE
code; the hazard item has only the UNDRR-ISC code. The filters below are CQL2 text for the STAC
API:

- Only societal hazards: `a_overlaps("monty:hazard_codes", ('SO0103', 'SO0301'))`. Add the other
  `SO` codes when a source uses them.
- No societal hazard: `NOT a_overlaps("monty:hazard_codes", ('SO0103', 'SO0301'))`.

Do not use the GLIDE code for this: `CE` is societal, but `OT` is also the GLIDE code of natural
types (`WINTERSTORM`, for example).

**`COMBAT`.** The type is a hazard, and it is the largest of the types with no item (18,228 public
hazards from 2015). It gives no item because of the code, not because of the scope:

- The Conflict cluster has two codes for armed conflict: `SO0101` (international) and `SO0102`
  (non-international). The PDC type does not say which one applies, and the cluster has no general
  code. Either code would add a legal classification that PDC does not give.
- `SO0201` (Explosive Ordnance), the old code, is a post-conflict hazard. It is the wrong class.
- `SO0301` (Violence) is in the Behavioural cluster. `TERRORISM` and `ACTIVESHOOTER` use it because
  no narrower code is necessary for them. For `COMBAT` it would put an armed conflict in the wrong
  cluster.

The proposal for `COMBAT` is in two steps, and the first one is a taxonomy decision
([pystac-monty#296](https://github.com/IFRCGo/pystac-monty/issues/296)): (1) decide if the taxonomy can give a code to an armed conflict whose
class is not known; (2) only then map `COMBAT`, and test a sample against the observed-only rule,
as for the other societal types. Until then, `COMBAT` gives no item.

## Hazard Item

The hazard item is a copy of the event item, with these differences:

| STAC field | Value | Description |
| --- | --- | --- |
| [id](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#id) | `pdc-hazard-{uuid}-{hazard_ID}` | The event id with the `pdc-hazard-` prefix |
| [collection](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#collection) | `pdc-hazards` | |
| roles | Fixed | `["source", "hazard"]` |
| [monty:hazard_codes](https://github.com/IFRCGo/monty-stac-extension#montyhazard_codes) | Derived | The UNDRR-ISC 2025 code only, e.g. `["GH0300"]` |
| [monty:hazard_detail](https://github.com/IFRCGo/monty-stac-extension#montyhazard_detail) | `severity_ID` | See below |
| `related` links | Generated | To the event item and to each exposure item |

All the other fields (geometry, datetime, `monty:country_codes`, `monty:corr_id`, keywords, assets)
are the same as the event.

```json
{
  "severity_value": 4,
  "severity_unit": "PDC alert level (rank 1 to 4)",
  "severity_label": "WARNING",
  "estimate_type": "primary"
}
```

PDC has no number for the severity of a hazard. `severity_ID` is one of four ordered alert levels
([#257](https://github.com/IFRCGo/monty-stac-extension/issues/257)). The schema requires a number,
so `severity_value` is the rank of the level:

| `severity_ID` | `severity_value` |
| --- | ---: |
| `INFORMATION` | 1 |
| `ADVISORY` | 2 |
| `WATCH` | 3 |
| `WARNING` | 4 |
| Another value | 0, with a warning in the log |

> [!WARNING]
> The rank is ordinal. It is not a measure of the hazard: PDC describes the level as the likelihood
> of impact, from the severity and the certainty that the source gives. Do not calculate with it,
> and do not compare it with the severity of another source. Use it only to sort or to filter PDC
> hazards. Before this change, the value was always the placeholder `0.1`.

## Exposure item

Each PDC figure is an exposure: it counts the people or the assets in the hazard zone, not an effect
on them (pattern X3 of the
[Exposure ↔ Impact boundary rules](../../exposure-impact-boundary.md#2-pattern-catalogue)). The
payloads that we have (the sample data and the upstream fixtures) contain no impact figure, so this
source has no impact collection.

There is one exposure item for each snapshot, each [exposure field](#exposure-detail) and each
row of `totalByAdmin`, when the field has a value in that row. A field without a value gives no item.
An invalid snapshot is skipped with a warning; the event and the hazard are still made. When two
snapshots have the same timestamp, the transformer keeps the last one.

> [!IMPORTANT]
> **Do not add the exposure items of a hazard together.**
>
> - **Snapshots.** Each snapshot is a new estimate for the same hazard, and it gives its own full
>   set of exposure items. A sum over the snapshots counts the same people many times. Use the latest
>   snapshot (the latest `datetime`), or the maximum.
> - **Categories.** In one snapshot, `people` (`population.total`) is the total of the age groups,
>   not one more group. In the sample data, `population.total` is 1,620,000 and the 14 age groups
>   (`total0_4` to `total65_Plus`) add up to 1,620,000. A sum over the people categories counts
>   each person two times.
>
> A measured case with six snapshots is in
> [#176](https://github.com/IFRCGo/monty-stac-extension/issues/176#issuecomment-7275677694).

The exposure item is a copy of the event item, with these differences:

| STAC field | Value | Description |
| --- | --- | --- |
| [id](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#id) | Generated | `pdc-exposure-{uuid}-{hazard_ID}-{timestamp_ms}-{episode}-{group}-{field}-{admin}`, see below |
| [collection](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#collection) | `pdc-exposure` | |
| [geometry](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#geometry) | `null` | The payload gives no geometry for the area of the figure. The item has no `bbox`. The hazard point is not copied: a point is a location, not an area |
| [datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time) | `timestamp` of the snapshot | Converted to UTC. `expires` stays the same as the event |
| roles | Fixed | `["source", "exposure"]` |
| [title](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics) | Generated | The title of the event, then the title text of the [exposure field](#exposure-detail), then the place of the row in parentheses (`admin2`, `admin1`, `country`, when they have a value): `Volcano - Popocatepetl, Mexico - Total population (MEX)` |
| [keywords](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics) | Generated | The keywords of the event, then the label of the exposure category from the [taxonomy](../../taxonomy.md#exposure-category): `["Geological", "Lava Flows (Lava Domes)", "Volcanic", "Mexico", "People (All Demographics)"]` |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes) | `totalByAdmin[].country` | The country of the row. One code |
| [monty:exposure_detail](https://github.com/IFRCGo/monty-stac-extension#montyexposure_detail) | The field | See [Exposure Detail](#exposure-detail) |
| `related` links | Generated | To the event item and to the hazard item. The link to the hazard item is **required** |

`monty:hazard_codes` (all three codes), `monty:corr_id` and the
assets are the same as the event. The first keywords are those of the event, so the keywords of an
exposure item can name other countries than its `monty:country_codes`.

The parts of the exposure id:

- `{timestamp_ms}`: the snapshot `timestamp` in milliseconds. PDC sends milliseconds or seconds
  with decimals (`1751032040.9863468` in the fixture). A value below 10¹¹ is read as seconds.
- `{episode}`: always `1`.
- `{group}-{field}`: the exposure field, e.g. `population-total0_4`, `capital-total`.
- `{admin}`: the `country` of the row, then `admin1` and `admin2` when they have a value, in
  lowercase ASCII (`San Martín` → `san-martin`), then `-0`. When a row has the same
  `country`/`admin1`/`admin2` as a row before it, `-0` becomes the row index (`-1`, `-2`, …).

Example: `pdc-exposure-62006159-a6da-45d8-b739-8d0940876fa1-352320-1751032040986-1-population-total-MEX-0`.

### Exposure Detail

Each exposure field is read from `totalByAdmin[].{group}.{field}.value`. `estimate_type` is always
`modelled`. `unit` is `count` for the 18 people and asset counts. `capital.total` has no `unit`.

| `{group}.{field}` | Title text | category |
| --- | --- | --- |
| `population.total0_4` | Population aged 0 to 4 | `children_0_4` |
| `population.total5_9` | Population aged 5 to 9 | `children_5_9` |
| `population.total10_14` | Population aged 10 to 14 | `children_10_14` |
| `population.total15_19` | Population aged 15 to 19 | `children_15_19` |
| `population.total20_24` | Population aged 20 to 24 | `adult_20_24` |
| `population.total25_29` | Population aged 25 to 29 | `adult_25_29` |
| `population.total30_34` | Population aged 30 to 34 | `adult_30_34` |
| `population.total35_39` | Population aged 35 to 39 | `adult_35_39` |
| `population.total40_44` | Population aged 40 to 44 | `adult_40_44` |
| `population.total45_49` | Population aged 45 to 49 | `adult_45_49` |
| `population.total50_54` | Population aged 50 to 54 | `adult_50_54` |
| `population.total55_59` | Population aged 55 to 59 | `adult_55_59` |
| `population.total60_64` | Population aged 60 to 64 | `adult_60_64` |
| `population.total65_Plus` | Population aged 65 and over | `elderly` |
| `population.total` | Total population | `people` |
| `population.households` | Households | `households` |
| `capital.total` | Total capital | `global_currency` |
| `capital.school` | School capital | `schools` |
| `capital.hospital` | Hospital capital | `hospitals` |

These fields are the same for the 19 figures of a snapshot:

| Field | Value |
| --- | --- |
| `area_definition` | `exposureDescription` of the snapshot, for example `PDC Volcano Hazard Zone`. When the field is empty, or has the internal value `fme_exposure`, the value is `not given by the source` |
| `intensity_value`, `intensity_unit`, `intensity_range` | Not present: PDC gives no intensity for the area |

`capital.total` is the replacement value of the assets in the area, not a loss. Its `description` says
so. The text of the hazard gives the value in USD, but the payload does not name the currency, so the
item has no `unit`. For the sample data, it gives:

```json
{
  "category": "global_currency",
  "value": 39725685500,
  "estimate_type": "modelled",
  "description": "Replacement value of the assets in the area",
  "area_definition": "PDC Volcano Hazard Zone"
}
```

> [!NOTE]
> **What we know about the area.**
>
> - `exposureDescription` is the only field that describes it. The
>   [sample data](352320-exposure_detail.json) has `PDC Volcano Hazard Zone`. The landslide of the
>   [upstream fixture](https://github.com/IFRCGo/pystac-monty/blob/main/tests/data/pdc/exposure_detail.json)
>   has `fme_exposure`, which does not describe an area. We have no payload of another hazard type.
> - The `description` of the volcano says that the same 1.62 million people are "within 10 km". No field
>   links this distance to the exposure figures, so it is not in `area_definition`.
> - `severity_ID` is the alert level of the hazard. It is not an intensity of the area. Do not put it in
>   `intensity_value`.

## Limitations and exclusions

- **Hazards without exposure data.** Such a hazard gives an event item and a hazard item, but no
  exposure item ([IFRCGo/pystac-monty#274](https://github.com/IFRCGo/pystac-monty/pull/274)).
- **Historical hazards.** For most old hazards (e.g. 2010 or 2015), the exposure list endpoint
  returns `404 Not Found` ([IFRCGo/montandon-etl#425](https://github.com/IFRCGo/montandon-etl/issues/425)).
  There is no other endpoint for this data. These hazards can have event and hazard items only. PDC
  offered targeted exports of its historical database on request.
- **Unchanged snapshots.** The ETL does not send a snapshot that has the same content as the one
  before it, so such a snapshot gives no exposure item.
- **Exercises, responses and other categories.** A record whose `category_ID` is not `EVENT` gives
  no item (see [Real events only](#real-events-only)).
- **Warnings.** A hazard that is not observed gives no item (see
  [Observed hazards only](#observed-hazards-only-temporary-rule)).
- **No observed end.** PDC has no observed-end field. `end_Date` can be a real end, an estimate
  given by the source, or a placeholder that PDC pushes forward at each update, and nothing in the
  record says which. In the sample data, the volcano record starts on 2025-06-27 and its `end_Date`
  is 2025-07-18; this is not the end of the volcanic activity. In Monty, `end_datetime` is the end
  of the hazard, not the end of the record (see
  [Time of the fact and time of the record](../../README.md#time-of-the-fact-and-time-of-the-record)).
  So the items have `datetime` only, and `end_Date` goes in `expires` when `autoexpire` is `Y`.
  When `autoexpire` is `N`, PDC says that it sets `end_Date` far in the future (about the year
  2200) for a hazard that a person closes by hand. This placeholder is not written. No record of
  the sample data has `autoexpire` `N`, so this case has no example.
- **No final exposure.** The exposure of a hazard has no "final" flag. The latest snapshot
  (`hazard/{uuid}/exposure/latest`) is the last one that PDC calculated, also for an expired hazard.
- **Zero exposure.** An exposure of zero is a real PDC value (a hazard in an area with no
  population, for example). It is not a sign that the model did not run, and it is not the same
  case as the 404 of old hazards.
- **No exposure area by severity.** PDC plans it for the next version of its API (early 2027).
- **No source of the record.** PDC makes its hazards from many feeds (national weather services,
  USGS, models, its own operations), and the API has no field that names the feed. PDC plans one
  for version 2 of the API. The items do not say where the hazard comes from.
  `master_Incident_ID` is not mapped: it starts with a number that seems to identify the feed
  (`130` in the sample data), and PDC gave the meaning of two values only (`2000` for the AI Hazard
  Finder and `3000` for a manual hazard).
- **Earthquakes repeat USGS.** PDC confirmed that all its earthquakes come from USGS. A PDC
  earthquake event and the [USGS](../USGS/README.md) event of the same earthquake are two source
  events, with no `related` link between them: we have no PDC earthquake record that shows a USGS
  identifier. The pairing of the two is a task of the cross-source correlation
  ([#190](https://github.com/IFRCGo/monty-stac-extension/issues/190)), not of a `monty:corr_id`
  equality.
- **Unknown hazard types.** A `type_ID` that is not in the [Hazard Type Mapping](#hazard-type-mapping)
  gives no item. The eight types with no UNDRR-ISC 2025 code give no item too.
- **Extreme temperature not clearly heat or cold.** An `EXTREMETEMPERATURE` hazard whose name and
  description have words of both heat and cold, or of neither, gives no item (see the
  [Hazard Type Mapping](#hazard-type-mapping) note).
- **Fields not mapped.** A `totalByAdmin` row has more fields than the 19 in [Exposure Detail](#exposure-detail).
  These are not mapped: the other `population` groups (`total0_14`, `total15_64`, `total65_69` to
  `total95_99`, `total100AndOver`, `vulnerable`, `vulnerable0_14`, `vulnerable15_64`,
  `vulnerable65_Plus`), and the needs (`foodNeeds`, `waterNeeds`, `wasteNeeds`, `shelterNeeds`)
  with their units. `total65_Plus` (mapped) and `total65_69` to `total100AndOver` (not mapped)
  overlap.
- **No polygon geometry.** The event and hazard items have the hazard point as geometry, and the
  exposure items have none. The alert area is only in the `Maps` asset. No PDC text says that the
  figures are counted in this alert area, so it is not the geometry of the exposure items.

## Decisions (resolved)

The reasons are in the linked threads. The open points are below the table and in
[#257](https://github.com/IFRCGo/monty-stac-extension/issues/257).

| # | Decision | Resolution |
|---|----------|------------|
| 1 | **Which records are real events** | Only `category_ID` `EVENT`. A record of another category (`EXERCISE`, `RESPONSE`, `OTHER`) gives no item. The ETL asks PDC for `EVENT` only. For the items made before this rule: the 113 `EXERCISE` items are removed, by ID; the 148 `RESPONSE` and `OTHER` items are kept as they are and get no updates, until the decision of [#279](https://github.com/IFRCGo/monty-stac-extension/issues/279) ([#257](https://github.com/IFRCGo/monty-stac-extension/issues/257)). |
| 2 | **Observed hazard or warning** | Items only for an observed hazard, by the first sentence of `description`. Temporary, until PDC has a certainty field or Monty has a forecast qualifier ([#232](https://github.com/IFRCGo/monty-stac-extension/issues/232)). |
| 3 | **Types with no UNDRR-ISC 2025 code** | The eight types give no item. No code is used that is more specific than the PDC type ([pystac-monty#296](https://github.com/IFRCGo/pystac-monty/issues/296), [#227](https://github.com/IFRCGo/monty-stac-extension/pull/227)). |
| 4 | **`HIGHWIND`** | In scope, as `MH0301` ([pystac-monty#196](https://github.com/IFRCGo/pystac-monty/issues/196)). |
| 5 | **Item cardinality and ids** | One event and one hazard for each PDC hazard, with ids that have no snapshot time. Exposure items for each snapshot ([pystac-monty#276](https://github.com/IFRCGo/pystac-monty/pull/276)). |
| 6 | **Country order** | The source order, earliest snapshot first, so `monty:corr_id` is stable ([pystac-monty#273](https://github.com/IFRCGo/pystac-monty/pull/273)). |
| 7 | **What the figures are** | Modelled exposure, not observed impact: exposure items with `estimate_type` `modelled`, `area_definition` from `exposureDescription`, and no intensity. Before Monty v2: impact items with the type `potentially_affected` ([pystac-monty#306](https://github.com/IFRCGo/pystac-monty/pull/306), [#169](https://github.com/IFRCGo/monty-stac-extension/issues/169)). |
| 8 | **Units** | `count` for the 18 people and asset counts. No unit for `capital.total`, because the payload does not name the currency. |
| 9 | **Hazard severity** | The rank of the PDC alert level, 1 to 4, with a unit that says so. PDC has no number ([#257](https://github.com/IFRCGo/monty-stac-extension/issues/257)). |
| 10 | **Broad types** | `STORM`, `WINTERSTORM`, `VOLCANO` and `CYCLONE` keep their codes, with the PDC definitions. `CYCLONE` is `MH0306`, because the type also holds extra-tropical cyclones. `SEVEREWEATHER` keeps `MH0103`, with the family key `nat-met-sto-sev` ([pystac-monty#296](https://github.com/IFRCGo/pystac-monty/issues/296), [#94](https://github.com/IFRCGo/monty-stac-extension/issues/94)). |
| 11 | **Scope** | A type is in scope when it is a hazard and one UNDRR-ISC 2025 code fits it. An impact is not a condition. See [Scope by PDC type](#scope-by-pdc-type). |
| 12 | **End date** | `end_Date` is the expiry of the PDC record, not the end of the hazard. No `start_datetime` and no `end_datetime`. `expires` of the timestamps extension when `autoexpire` is `Y`; nothing when it is `N` ([#280](https://github.com/IFRCGo/monty-stac-extension/pull/280)). |

### Open decisions

| Point | Thread | What it waits for |
| --- | --- | --- |
| What a `RESPONSE` record is in Monty | [#279](https://github.com/IFRCGo/monty-stac-extension/issues/279) | The meaning of `RESPONSE` from PDC, and a response type in the taxonomy |
| How the items show the feed of a hazard (`master_Incident_ID`) | [#257](https://github.com/IFRCGo/monty-stac-extension/issues/257) | The list of prefixes from PDC, and a count in the extraction data |
| PDC earthquakes and USGS events | [#190](https://github.com/IFRCGo/monty-stac-extension/issues/190) | A PDC earthquake record as fixture |
| The four societal types that the ETL does not fetch (`CIVILUNREST`, `POLITICALCONFLICT`, `ACTIVESHOOTER`, `TERRORISM`) | [#257](https://github.com/IFRCGo/monty-stac-extension/issues/257), [#176](https://github.com/IFRCGo/monty-stac-extension/issues/176) | A sample of each type, tested with the observed-only rule |
| The codes of `BIOMEDICAL`: one code for each disease that the name states, no item for air quality and water alerts | [#257](https://github.com/IFRCGo/monty-stac-extension/issues/257), [pystac-monty#321](https://github.com/IFRCGo/pystac-monty/pull/321) | Crosswalk rows in the taxonomy for the disease codes, as its own change. Then a fixture and the mapping table here |
| A code for `COMBAT` | [pystac-monty#296](https://github.com/IFRCGo/pystac-monty/issues/296) | A taxonomy decision on an armed conflict whose class is not known |
| `EXTREMETEMPERATURE` for a cold event | [pystac-monty#113](https://github.com/IFRCGo/pystac-monty/issues/113) | The merge of the text rule, [pystac-monty#319](https://github.com/IFRCGo/pystac-monty/pull/319) |
| The hazard item keeps only the UNDRR-ISC code | [pystac-monty#309](https://github.com/IFRCGo/pystac-monty/issues/309) | A decision for PDC |
| A text rule for the eight types with no item | [pystac-monty#304](https://github.com/IFRCGo/pystac-monty/issues/304) | A decision, mostly for `ACCIDENT` |
| The types `EQUIPMENT` and `UNIT` | [#257](https://github.com/IFRCGo/monty-stac-extension/issues/257) | The type definitions from PDC |
| The `Maps` asset links | [montandon-etl#467](https://github.com/IFRCGo/montandon-etl/issues/467) | Failing sample IDs sent to PDC |
