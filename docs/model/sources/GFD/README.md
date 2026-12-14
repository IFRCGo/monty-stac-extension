# Global Flood Database (GFD)

Global Flood Database(GFD) combines over several years of flood data to create the first comprehensive satellite based resource for global flood risk management and mitigation.

## Collection: `gfd-events`

A STAC collection hold all the GFD events.

- Name: Global Flood Database (GFD)
- Code: GFD
- Source organization: Cloud to Street
- Source code:
- Source Type: Private Sector
- Source organization email: <support@floodbase.com>
- Source URL: <https://global-flood-database.cloudtostreet.ai/>
- Source Data License: CC BY-NC-ND 4.0
- Source for: event, hazard, impact

- previous implementation (R): <https://github.com/IFRCGo/GCDB/blob/main/RCode/MainlyHazardData/GetGFD.R>

## Data

The GFD data which is related to Flood is accessible using the Google Earth Engine library. The Image Collection which contains Flood related data is **GLOBAL_FLOOD_DB/MODIS_EVENTS/V1**.

## Event Item

A GFD event will always produce an Event STAC Item.
Here is a table with the fields that are mapped from the GFD event to the STAC event:

| STAC field | GFD Field | Description |
| -----------|-----------|-------------|
| [id](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#id) | id | Unique Identifier |
| [geometry](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#geometry) | system:footprint | The data from GFD field `type` gives **LinearRing** which is not supported, so, the geometry is constructed by converting the data to type **Polygon**. |
| [collection](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#collection)  | `gfd-events` |          |
| [bbox](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#bbox) | `coordinates` from system:footprint | Max and min latitude and longitude are calculated from the `coordinates` from system:footprint |
| [title](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics) | dfo_main_cause | |
| [description](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics) | dfo_main_cause |        |
| [keywords](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics) | Derived | The hazard keywords of `monty:hazard_codes` in alphabetical order, then the ISO3 codes of `monty:country_codes` in the same order, with no duplicates: `["Flooding", "Meteorological & Hydrological", "Water-related", "AUS"]`. The hazard and impact items of the event have the same list |
| [datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time) | system:time_start | The start of the flood. The source value is an epoch time in milliseconds, and the transformer reads it as UTC: `950832000000` gives `2000-02-18T00:00:00Z` |
| [start_datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time) | system:time_start | The same instant as `datetime` |
| [end_datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time) | system:time_end | The end of the flood, read as UTC: `951868800000` gives `2000-03-01T00:00:00+00:00` |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes) | cc      | Split the `cc` field to get the list of iso3 |
| [monty:hazard_codes](https://github.com/IFRCGo/monty-stac-extension#montyhazard_codes) | List of hazard codes converted following the mapping | Default value is FL as GFD is a flood related source (see [Hazard Type Mapping](#hazard-type-mapping)). |
| [monty:src_event_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:src_event_id) | Source event ID | Unique identifier of the event |
| [processing:version](https://github.com/stac-extensions/processing) | Generated | Semantic version of the transformer that generated the item, via the `processing:` extension |
| [processing:software](https://github.com/stac-extensions/processing) | Generated | Dependency/provenance chain (`{"pystac-monty": "<version>"}`), via the `processing:` extension |

#### Hazard Type Mapping

GFD (Global Flood Database) exclusively tracks flood-related events. The **2025 UNDRR-ISC** code is the **reference classification** for the Monty extension:

| GFD Type | GLIDE | EM-DAT           | **UNDRR-ISC 2025** (Reference) | Cluster  | Description            |
| -------- | ----- | ---------------- | ------------------------------ | -------- | ---------------------- |
| Flood    | FL    | nat-hyd-flo-flo  | **MH0600**                     | MH-WATER | Flooding (chapeau)     |

> [!NOTE]
> All three classification codes (GLIDE, EM-DAT, UNDRR-ISC 2025) should be included in the `monty:hazard_codes` array for maximum interoperability. More specific [hazard codes](../../taxonomy.md#complete-2025-hazard-list) can be added based on the flood type if available (e.g., MH0603 for Flash Flooding, MH0604 for Fluvial/Riverine Flooding, MH0601 for Coastal Flooding).

This mapping ensures standardized hazard categorization for flood events from the Global Flood Database.

## Hazard Item

A GFD event and episode will **ALWAYS** produce one [**hazard STAC item**](https://github.com/IFRCGo/monty-stac-extension#hazard). Here is a table with the STAC fields that are mapped from the GFD event to the STAC hazad.

| STAC field | GFD Field | Description |
| -----------|-----------|-------------|
| [id](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#id)          | id        | Unique Identifier  |
| [geometry](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#geometry)    | system:footprint | The data from GFD field `type` gives **LinearRing** which is not supported, so, the geometry is constructed by converting the data to type **Polygon**. |
| [collection](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#collection)  | `gfd-hazards` |          |
| [bbox](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#bbox)        | `coordinates` from system:footprint | Max and min latitude and longitude are calculated from the `coordinates` from system:footprint |
| [title](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics) | dfo_main_cause |    |
| [description](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics) | dfo_main_cause |        |
| [datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time) | system:time_start | The start of the flood. The source value is an epoch time in milliseconds, and the transformer reads it as UTC: `950832000000` gives `2000-02-18T00:00:00Z` |
| [start_datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time) | system:time_start | The same instant as `datetime` |
| [end_datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time) | system:time_end | The end of the flood, read as UTC: `951868800000` gives `2000-03-01T00:00:00+00:00` |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes) | cc      | Split the `cc` field to get the list of iso3 |
| [monty:hazard_codes](https://github.com/IFRCGo/monty-stac-extension#montyhazard_codes) | List of hazard codes converted following the mapping | Default value is FL as GFD is a flood related source. |
| [monty:hazard_detail](https://github.com/IFRCGo/monty-stac-extension#montyhazard_detail) | Hazard detail based on dfo_severity | Detailed description of the hazard |
| [monty:src_event_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:src_event_id) | Source event ID | Unique identifier of the event |
| [processing:version](https://github.com/stac-extensions/processing) | Generated | Semantic version of the transformer that generated the item, via the `processing:` extension |
| [processing:software](https://github.com/stac-extensions/processing) | Generated | Dependency/provenance chain (`{"pystac-monty": "<version>"}`), via the `processing:` extension |

### Hazard Detail
The [hazard_detail](https://github.com/IFRCGo/monty-stac-extension#montyhazard_detail) is constructed using the following fields.

| STAC field | GFD Field | Description |
|------------|-----------|-------------|
| severity_value | dfo_severity | Alert Score |
| severity_unit | GFD Flood Severity Score | Alert level |

## Impact Item

According to the event type and the fields available in the GFD event, one or more [**Impact STAC Items**](https://github.com/IFRCGo/monty-stac-extension#impact) can be created.
The following sections describe the mapping of specific GFD event information to the STAC impact item.

| STAC field | GFD Field | Description |
| -----------|-----------|-------------|
| [id](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#id)          | id        | Unique Identifier  |
| [geometry](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#geometry) | system:footprint | The data from GFD field `type` gives **LinearRing** which is not supported, so, the geometry is constructed by converting the data to type **Polygon**. |
| [collection](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#collection) | `gfd-impacts` |          |
| [bbox](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#bbox) | `coordinates` from system:footprint | Max and min latitude and longitude are calculated from the `coordinates` from system:footprint |
| [title](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics) | dfo_main_cause | |
| [description](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics) | dfo_main_cause | |
| [datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time) | system:time_start | The start of the flood. The source value is an epoch time in milliseconds, and the transformer reads it as UTC: `950832000000` gives `2000-02-18T00:00:00Z` |
| [start_datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time) | system:time_start | The same instant as `datetime` |
| [end_datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time) | system:time_end | The end of the flood, read as UTC: `951868800000` gives `2000-03-01T00:00:00+00:00` |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes) | `cc`      | Split the `cc` field to get the list of iso3 |
| [monty:hazard_codes](https://github.com/IFRCGo/monty-stac-extension#montyhazard_codes) | List of hazard codes converted following the mapping | Default value is FL as GFD is a flood related source. |
| monty:impact_detail | Impact items using *dfo_dead*, *dfo_displaced fields* | Several impact items are created based on *dfo_dead*, *dfo_displaced* fields |
| [monty:src_event_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:src_event_id) | Source event ID | Unique identifier of the event |
| [processing:version](https://github.com/stac-extensions/processing) | Generated | Semantic version of the transformer that generated the item, via the `processing:` extension |
| [processing:software](https://github.com/stac-extensions/processing) | Generated | Dependency/provenance chain (`{"pystac-monty": "<version>"}`), via the `processing:` extension |

### Impact Details
The following fields are used to create several **Impact Detail** items.
1. DEATHS

|STAC Field | GFD Field | Description |
|-----------|-----------|-------------|
| category |MontyImpactExposureCategory.ALL_PEOPLE|  |
| type |MontyImpactType.DEATH| |
|value |value from *dfo_dead* |Get the value using the key *dfo_dead*|
| unit | count |     |
|estimate_type|MontyEstimateType.PRIMARY| |

2. DISPLACED

|STAC Field | GFD Field | Description |
|-----------|-----------|-------------|
| category   | MontyImpactExposureCategory.ALL_PEOPLE |  |
|type|MontyImpactType.TOTAL_DISPLACED_PERSONS| |
|value|value from *dfo_displaced* |Get the value using the key *dfo_displaced*|
| unit | count |     |
|estimate_type|MontyEstimateType.PRIMARY| |

## Examples

The examples are the output of the pystac-monty transformer for one record of the image collection: the flood of February 2000 in Australia (`DFO_1586_From_20000218_to_20000301`).

- The source record is in the file [DFO_1586_From_20000218_to_20000301.json](DFO_1586_From_20000218_to_20000301.json).
- The event item is [gfd-events/gfd-event-1586.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/gfd-events/gfd-event-1586.json).
- The hazard item is [gfd-hazards/gfd-hazard-1586.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/gfd-hazards/gfd-hazard-1586.json).
- The impact items are [gfd-impacts/gfd-impact-1586-dfo_dead.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/gfd-impacts/gfd-impact-1586-dfo_dead.json) and [gfd-impacts/gfd-impact-1586-dfo_displaced.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/gfd-impacts/gfd-impact-1586-dfo_displaced.json).

`scripts/check_example_drift.py --source gfd` runs the transformer on the source record and compares the result with these examples.
