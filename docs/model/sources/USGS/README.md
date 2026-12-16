# USGS Earthquake Catalog

The United States Geological Survey (USGS) Earthquake Hazards Program provides comprehensive earthquake data through their public API. The service offers real-time and historical earthquake information globally, with the most complete coverage for the United States.

## Collection: `usgs-events`

A STAC collection holds all the USGS earthquake events. An example of the USGS collection will be provided in examples/usgs-events/usgs-events.json.

- Name: USGS Earthquake Catalog
- Code: `USGS`
- Source organisation: United States Geological Survey
- Source code: USGS
- Source Type: National Government
- Source organization email: <earthquakeinfo@usgs.gov>
- Source URL: <https://earthquake.usgs.gov>
- Source Data license: [Public Domain](https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits)
- Source for: event, hazard, impact, exposure

### Data

The USGS Earthquake Catalog provides earthquake data through various feeds and APIs. The data is available in multiple formats including GeoJSON, CSV, and KML.

#### GeoJSON Summary Feeds

Real-time feeds are available at different time intervals:

- Past hour: <https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson>
- Past day: <https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson>
- Past 7 days: <https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.geojson>
- Past 30 days: <https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson>

Magnitude filters are also available:

- M1.0+ earthquakes
- M2.5+ earthquakes
- M4.5+ earthquakes
- Significant earthquakes

#### Query API

The USGS provides a comprehensive GeoJSON/API feed:

- Documentation: <https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php>

The feed provides real-time access to earthquake data in GeoJSON format. Each event (feature) in the feed contains:

- Detailed event metadata (time, location, magnitude, etc.)
- Geographic information (coordinates, depth)
- Impact data (felt reports, damage estimates)
- Links to additional resources (event page, maps, technical data)
- Real-time updates and revisions

More detailed information about a specific event can be accessed using the detail API endpoint:

```console
https://earthquake.usgs.gov/earthquakes/feed/v1.0/detail/<event_id>.geojson
```

where `<event_id>` is the unique identifier of the event. This endpoint provides comprehensive information including:

- Detailed event parameters
- PAGER impact estimates
- ShakeMap data
- Moment tensor solutions
- Felt reports and testimonials

Example of a detailed event feed: [us6000pi9w.geojson](us6000pi9w.geojson)

#### Products

The USGS can provide several products for each earthquake event.
The following supported ones are linked to the section where the information must be transformed into a STAC item.

- [ShakeMap](#hazard-item-from-shakemap): A map of ground shaking intensity. This product is the base for the related hazard item.
- [Pager](#impact-items-from-pager) : Prompt Assessment of Global Earthquakes for Response. This product provides estimates of the impact of the earthquake on human life and the economy. This product is the base for the related impact items.

### Event Item

A USGS earthquake event will **ALWAYS** produce an [**event STAC item**](https://github.com/IFRCGo/monty-stac-extension#event).

Example of generated STAC item: [examples/usgs-events/us6000pi9w.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/usgs-events/us6000pi9w.json)

Here is a table with the fields that are mapped from the USGS event to the STAC event:

| STAC field                                                                                                 | USGS field                 | Description                                          |
| ---------------------------------------------------------------------------------------------------------- | -------------------------- | ---------------------------------------------------- |
| [id](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#id)                      | id                         | Unique identifier for the event                      |
| [bbox](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#bbox)                  | bbox                       | Bounding box of the event                            |
| [geometry](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#geometry)          | geometry                   | Point geometry of the earthquake epicenter           |
| [collection](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#collection)      | `usgs-events`              | The collection for USGS events                       |
| [title](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)           | properties.title           | Title of the event                                   |
| [description](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)     | properties.place           | Description of the event location                    |
| [datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time) | properties.time            | Time of the event in UTC ISO 8601 format             |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes)                                               | Derived from coordinates, with a losses-based fallback   | ISO3 code of the country where the event occurred (see note below)    |
| [monty:hazard_codes](https://github.com/IFRCGo/monty-stac-extension#montyhazard_codes)                                                 | Fixed as earthquake        | Always `GEO-SEIS` for cluster and `GH0101` for code (see [Hazard Type Mapping](#hazard-type-mapping))  |
| [keywords](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)        | Derived                    | The hazard keywords of `monty:hazard_codes`, then the ISO3 country code, with no duplicates and in this order: `["Earthquake", "Geological", "Seismic", "COL"]` |
| [`via` link](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md)                      | properties.url             | Link to the USGS event details page                  |
| [monty:src_event_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:src_event_id) | Source event ID | Unique identifier of the event |
| `related` link in [links]                                                                                    | Reference event item       | Link to reference event item with `roles: ["event"]` |
| [monty:corr_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:corr_id) | Generated | Generated following the [event correlation](../../correlation_identifier.md) convention |
| [processing:version](https://github.com/stac-extensions/processing) | Generated | Semantic version of the transformer that generated the item, via the `processing:` extension |
| [processing:software](https://github.com/stac-extensions/processing) | Generated | Dependency/provenance chain (`{"pystac-monty": "<version>"}`), via the `processing:` extension |

> [!NOTE]
> `monty:country_codes` first tries to find the country from the epicenter coordinates. If that lookup
> fails, the transformer picks the country with the highest total fatalities in the PAGER losses data.
> If both methods fail, the code is `UNK`.

> [!NOTE]
> `monty:corr_id` is generated **deterministically from this event's own fields** and is intended for
> intra-source pairing / exact lookups. It is **not** a reliable cross-source join key — to find the
> same event in GLIDE, GDACS, EM-DAT, etc., use the
> [dynamic STAC correlation algorithms](../../stac-api/correlation_algorithms.md#overview) rather than
> matching on `corr_id`.

#### Hazard Type Mapping

USGS (United States Geological Survey) exclusively tracks seismic events. The **2025 UNDRR-ISC** code is the **reference classification** for the Monty extension:

| USGS Type  | GLIDE | EM-DAT          | **UNDRR-ISC 2025** (Reference) | Cluster  | Description  |
| ---------- | ----- | --------------- | ------------------------------ | -------- | ------------ |
| Earthquake | EQ    | nat-geo-ear-gro | **GH0101**                     | GEO-SEIS | Earthquake   |

> [!NOTE]
> All three classification codes (GLIDE, EM-DAT, UNDRR-ISC 2025) should be included in the `monty:hazard_codes` array for maximum interoperability. The 2025 update consolidated multiple earthquake-related HIPs (including tsunami, ground shaking, liquefaction, etc.) into a single Earthquake HIP (GH0101). While USGS data may include tsunami-related events through the `properties.tsunami` field, the primary hazard code remains GH0101 for all earthquake events.

This mapping ensures standardized hazard categorization for seismic events from the USGS Earthquake Catalog.

Additional external links produced for USGS events (not STAC item relationships):

- [`related` link](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md) with `properties.url + "/map"`: Link to the USGS interactive map for this event (external resource, not a STAC item relationship)
- [`related` link](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md) with `properties.url + "/region"`: Link to the USGS regional information for this event (external resource, not a STAC item relationship)

### Hazard Item (from ShakeMap)

The [Shakemap product](https://earthquake.usgs.gov/data/shakemap/) of a USGS earthquake event will **ALWAYS** produce one [**hazard STAC item**](https://github.com/IFRCGo/monty-stac-extension#hazard) that implements the [STAC Earthquake Extension](https://github.com/stac-extensions/earthquake).

Example of generated STAC item: [examples/usgs-hazards/us6000pi9w-shakemap.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/usgs-hazards/us6000pi9w-shakemap.json)

Here is a table with the STAC fields that are mapped from the USGS event to the STAC hazard:

| STAC field                                                                                                 | USGS field                          | Description                                         |
| ---------------------------------------------------------------------------------------------------------- | ----------------------------------- | --------------------------------------------------- |
| [id](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#id)                      | id + `-shakemap`                    | Unique identifier for the hazard                    |
| [bbox](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#bbox)                  | bbox                                | Bounding box of the hazard                          |
| [geometry](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#geometry)          | geometry                            | Point geometry of the earthquake epicenter          |
| [collection](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#collection)      | `usgs-hazards`                      | The collection for USGS hazards                     |
| [title](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)           | properties.title                    | Title of the hazard                                 |
| [description](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)     | properties.place                    | Description of the hazard location                  |
| [datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time) | properties.time                     | Time of the hazard in UTC ISO 8601 format           |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes)                                               | Inherited from the event            | Same country code as the event — the hazard item is a clone of the event item |
| [monty:hazard_codes](https://github.com/IFRCGo/monty-stac-extension#montyhazard_codes)                                                 | Inherited from the event            | Always `GEO-SEIS` for cluster and `GH0101` for code — same trio as the event (inherited) |
| [keywords](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)        | Inherited from the event            | Same list as the event                              |
| [`via` link](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md)                      | properties.url                      | Link to the USGS hazard details page                |
| `related` link in [links]                                                                                    | Event item                           | Link to source event item with `roles: ["event"]` |
| [monty:hazard_detail](https://github.com/IFRCGo/monty-stac-extension#montyhazard_detail)                                               | properties.mag, properties.magType  | Detailed description of the hazard                  |
| [`assets`](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md)                        | [ShakeMap assets](#shakemap-assets) | Assets from the USGS ShakeMap product               |
| [monty:src_event_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:src_event_id) | Source event ID | Unique identifier of the event |
| [processing:version](https://github.com/stac-extensions/processing) | Generated | Semantic version of the transformer that generated the item, via the `processing:` extension |
| [processing:software](https://github.com/stac-extensions/processing) | Generated | Dependency/provenance chain (`{"pystac-monty": "<version>"}`), via the `processing:` extension |

#### ShakeMap Assets

The following assets from the USGS ShakeMap product are included:

| Asset Key         | USGS Source                                               | Description                               |
| ----------------- | --------------------------------------------------------- | ----------------------------------------- |
| intensity_map     | products.shakemap.contents.download/intensity.jpg         | Intensity map showing MMI values          |
| intensity_overlay | products.shakemap.contents.download/intensity_overlay.png | Transparent intensity overlay for mapping |
| pga_map           | products.shakemap.contents.download/pga.jpg               | Peak Ground Acceleration (PGA) map        |
| pgv_map           | products.shakemap.contents.download/pgv.jpg               | Peak Ground Velocity (PGV) map            |
| mmi_contours      | products.shakemap.contents.download/cont_mi.json          | MMI contours in GeoJSON format            |
| grid              | products.shakemap.contents.download/grid.xml              | Complete grid of ground motion values     |
| uncertainty       | products.shakemap.contents.download/uncertainty.xml       | Grid of uncertainty values                |
| stations          | products.shakemap.contents.download/stationlist.json      | List of seismic stations and observations |
| rupture           | products.shakemap.contents.download/rupture.json          | Fault rupture information                 |

#### Earthquake Extension Fields

The following fields from the [STAC Earthquake Extension](https://github.com/stac-extensions/earthquake) are used:

| STAC field        | USGS field         | Description                                                                                      |
| ----------------- | ------------------ | ------------------------------------------------------------------------------------------------ |
| eq:magnitude      | properties.mag     | The magnitude value of the earthquake                                                            |
| eq:magnitude_type | properties.magType | The type of magnitude measurement (e.g., "ml" for local magnitude, "mb" for body wave magnitude) |
| eq:depth          | `products.shakemap[0].properties.depth`, else `geometry.coordinates[2]` (hypocentre depth, km) | Depth of the earthquake in kilometers. Always a number; omitted when neither is available (never a placeholder like `-`) |
| eq:status         | properties.status  | Status of the event (reviewed, automatic)                                                        |
| eq:tsunami        | properties.tsunami | Whether a tsunami was generated (0 = no, 1 = yes)                                                |
| eq:felt           | properties.felt    | Number of "Did You Feel It?" reports                                                              |

#### Hazard Detail

The [monty:hazard_detail](https://github.com/IFRCGo/monty-stac-extension#montyhazard_detail) field contains detailed information about the earthquake:

| Field          | USGS field         | Description                                                                                  |
| -------------- | ------------------ | -------------------------------------------------------------------------------------------- |
| clusters       | Fixed value        | Always `GEO-SEIS`                                                                            |
| severity_value | properties.mag     | Magnitude of the earthquake                                                                  |
| severity_unit  | properties.magType | Type of magnitude measurement (e.g., "ml" for local magnitude, "mb" for body wave magnitude) |

### Impact Items (from PAGER)

The [PAGER product](https://earthquake.usgs.gov/data/pager/) (Prompt Assessment of Global Earthquakes for Response) of a USGS earthquake event carries two content files that hold loss estimates. They are different kinds of estimate and are mapped differently:

| PAGER content file | What it holds                                                           | Monty mapping                                                                                        |
| ------------------ | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `json/losses.json` | One deterministic modelled total per type, plus a per-country breakdown | Mapped below — the Estimated Fatalities and Estimated Economic Losses items, one per country          |
| `json/alerts.json` | A probability histogram (a set of alert bins) per type                  | **Not mapped** — see [Alert items: not mapped](#alert-items-not-mapped)                              |
| `json/exposures.json` | The population and the economic value per level of shaking intensity, per country | See [Exposure Items (from PAGER)](#exposure-items-from-pager). They are exposure items, not impact items |

The `losses.json` mapping produces up to two [**impact STAC items**](https://github.com/IFRCGo/monty-stac-extension#impact) **per country** in the per-country breakdown (`country_fatalities` and `country_dollars`):

1. Estimated Fatalities Impact. Examples: [us6000pi9w-fatalities.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/usgs-impacts/us6000pi9w-fatalities.json), [us6000tjl2-fatalities.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/usgs-impacts/us6000tjl2-fatalities.json)
2. Estimated Economic Losses Impact. Examples: [us6000pi9w-economic.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/usgs-impacts/us6000pi9w-economic.json), [us6000tjl2-economic.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/usgs-impacts/us6000tjl2-economic.json)

A country with a value of `0` gets no item. Any value above `0` gets one: for `us6000pi9w`, PAGER lists 5 countries, and the transformer emits a fatalities item for China (291), an economic item for China (1,149,651,298 USD) and an economic item for Nepal (5 USD).

The PAGER data is found in the `losspager` product within the USGS event data. Here is a detailed mapping of fields from the USGS PAGER data to the STAC impacts:

| STAC field                                                                                                 | USGS field                        | Source Location & Details                                                                        |
| ---------------------------------------------------------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| [id](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#id)                      | id, country_code                  | `usgs-impact-{id}-fatalities-{ISO3}` or `usgs-impact-{id}-economic-{ISO3}`, e.g. `usgs-impact-us6000tjl2-fatalities-COL` |
| [bbox](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#bbox)                  | Derived                           | Bounds of the geometry below                                                                     |
| [geometry](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#geometry)          | country_code, ShakeMap footprint  | The simplified polygon of the item's country, intersected with the [hazard item](#hazard-item-from-shakemap) geometry |
| [collection](https://github.com/radiantearth/stac-spec/blob/master/item-spec/item-spec.md#collection)      | `usgs-impacts`                    | Fixed value for all USGS impact items                                                            |
| [datetime](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#date-and-time) | properties.time                   | Found in event's properties.time, convert from Unix timestamp to ISO 8601                        |
| [monty:country_codes](https://github.com/IFRCGo/monty-stac-extension#montycountry_codes)                   | country_code                      | The ISO2 `country_code` of the per-country entry, converted to ISO3. One country per item        |
| [monty:hazard_codes](https://github.com/IFRCGo/monty-stac-extension#montyhazard_codes)                     | Fixed as earthquake               | Always `GEO-SEIS` for cluster and `GH0101` for code — same trio as the event (inherited)         |
| [keywords](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)        | Inherited from the event          | Same list as the event. The country in the list is the country of the event, not of the item: the `us6000pi9w` economic item for NPL has `CHN` in its keywords |
| [roles](https://github.com/IFRCGo/monty-stac-extension#roles)                                              | ["source", "impact"]              | Always `["source", "impact"]` for USGS impact items                                              |
| [title](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)           | properties.title                  | "Estimated Fatalities for {title}" or "Estimated Economic Losses for {title}"                    |
| [description](https://github.com/radiantearth/stac-spec/blob/master/commons/common-metadata.md#basics)     | properties.title                  | "PAGER estimated fatalities for {title}" or "PAGER estimated economic losses for {title}"        |
| `forecasted`                                                                                               | Fixed value                       | Always `false` on these items. This property is not declared by the Monty schema — see [Discussion #110](https://github.com/IFRCGo/monty-stac-extension/discussions/110), question 1 |
| [assets](https://github.com/radiantearth/stac-spec/blob/master/commons/assets.md)                          | losspager contents                | `source` (inherited from the event), `pager_onepager` (`onepager.pdf`), `pager_exposure` (`json/exposures.json`) and `pager_alert` (`alertfatal.pdf` or `alertecon.pdf`). A PAGER asset is added only when its file is in the product contents |
| [monty:src_event_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:src_event_id) | Source event ID | Unique identifier of the event |
| `related` links in [links]                                                                                 | Event and hazard items            | Link to the source event item with `roles: ["event"]`, and to the ShakeMap hazard item with `roles: ["hazard"]` |
| [monty:corr_id](https://ifrcgo.org/monty-stac-extension/v1.3.0/schema.json#monty:corr_id) | Generated | Generated following the [event correlation](../../correlation_identifier.md) convention |
| [processing:version](https://github.com/stac-extensions/processing) | Generated | Semantic version of the transformer that generated the item, via the `processing:` extension |
| [processing:software](https://github.com/stac-extensions/processing) | Generated | Dependency/provenance chain (`{"pystac-monty": "<version>"}`), via the `processing:` extension |

#### Impact Detail

The [monty:impact_detail](https://github.com/IFRCGo/monty-stac-extension#montyimpact_detail) field contains specific information about each type of impact.
The values are extracted from the PAGER product data in the USGS event and requires to get an additional content file from the USGS event data
under `json/losses.json`. The value is the **per-country** value, not the event total.

For Estimated Fatalities:

```json
{
  "category": "people",
  "type": "death",
  "value": "<from products.losspager.contents['json/losses.json'].empirical_fatality.country_fatalities[].fatalities>",
  "unit": "people",
  "estimate_type": "modelled"
}
```

For Estimated Economic Losses:

```json
{
  "category": "buildings",
  "type": "cost",
  "value": "<from products.losspager.contents['json/losses.json'].empirical_economic.country_dollars[].us_dollars>",
  "unit": "usd",
  "estimate_type": "modelled"
}
```

`category` and `type` **MUST** be values from the Monty taxonomy — the
[exposure category](../../taxonomy.md#exposure-category) and
[impact type](../../taxonomy.md#impact-type) tables — not PAGER's own internal codes.

#### Alert data (`alerts.json`)

Besides the deterministic totals in `losses.json`, the `losspager` product carries
`json/alerts.json`. For each type (`fatality`, `economic`) it holds a **probability
histogram**: an ordered set of bins, each `{color, min, max, probability}`, whose
probabilities sum to 1.0. It is the source behind PAGER's headline alert level.

Reference fixtures for the 2026-08-10 M7.4 Colombia earthquake (`us6000tjl2`):
[us6000tjl2-alerts.json](us6000tjl2-alerts.json) and [us6000tjl2-losses.json](us6000tjl2-losses.json).
The two files describe the same event and do not agree on a single number, because they
do not answer the same question: `losses.json` gives one modelled total (961 fatalities),
while `alerts.json` gives the spread of possible outcomes around it.

> [!WARNING]
> For the **economic** type, the bin values are denominated in **millions of USD**,
> even though `alerts.json` labels the field `"units": "USD"`. This is verified against
> PAGER's own published alert thresholds — yellow ≥ \$1M, orange ≥ \$100M, red ≥ \$1B
> ([PAGER Scientific Background](https://earthquake.usgs.gov/data/pager/background.php)):
> the `100`–`1000` bin is colored `orange` in the reference fixture, which only agrees
> with that threshold table if the bin is read as \$100M–\$1B. A future mapping must
> multiply the economic values by 1,000,000 and set `unit: usd`, as the removed alert
> items did since [pystac-monty#204](https://github.com/IFRCGo/pystac-monty/pull/204).
> The **fatality** type has no such ambiguity: its bins and its `"units": "fatalities"`
> label are both plain counts of people.

That unit correction holds whatever shape a future mapping takes.

#### Alert items: not mapped

> [!IMPORTANT]
> `alerts.json` is **not mapped** to Monty items. pystac-monty stopped making the alert items in
> [IFRCGo/pystac-monty#287](https://github.com/IFRCGo/pystac-monty/pull/287)
> ([`b831436`](https://github.com/IFRCGo/pystac-monty/commit/b831436a02deedbee6effaf5a3d1a1d76ddd3000)),
> and the transformer input no longer has an `alerts_data` field.
>
> The proposed target is one impact item per alert bin
> ([#129](https://github.com/IFRCGo/monty-stac-extension/pull/129)), with the uncertainty
> fields of [#128](https://github.com/IFRCGo/monty-stac-extension/pull/128). That choice is
> part of the model questions in [Discussion #110](https://github.com/IFRCGo/monty-stac-extension/discussions/110)
> and the risk model options proposal ([#180](https://github.com/IFRCGo/monty-stac-extension/pull/180)).

Nothing is lost for users. The `losses.json` items keep the point estimates and the PAGER
alert PDFs (`pager_alert`), and the PAGER alert level is a category of those estimates.

##### Why the earlier mapping was removed

Until `b831436`, the transformer added **two items per event** to `usgs-impacts`, one for each
type, with the ids `usgs-impact-{id}-fatality-alert-{ISO3}` and
`usgs-impact-{id}-economic-alert-{ISO3}`. Each item collapsed the histogram into one value: the
sum of each bin's arithmetic midpoint multiplied by its probability. That mapping had these
problems:

1. **Wrong impact type.** The values are estimates of deaths and of cost, but the items used
   `type: potentially_affected`. That type is for people affected (in other sources, often people
   exposed), so the items entered any total of affected people.
2. **The single value is not a usable estimate.** PAGER bins are logarithmic, and the top bin
   (`100000`–`10000000`) is open: its upper bound is a display limit, not a real maximum. Its
   arithmetic midpoint (5,050,000) controls the sum, although its probability is low. For
   `us6000tjl2`:

   | Type | `losses.json` item | Alert item | Ratio | Top bin: probability / share of the value |
   | --- | --- | --- | --- | --- |
   | Fatalities | 961 people | 169,305 people | 176× | 3% / 94% |
   | Economic | 6.48 billion USD | 709.2 billion USD | 109× | 14% / 97% |

   709.2 billion USD is about twice the GDP of Colombia. Rescaling cannot repair this: the
   arithmetic midpoint is the wrong estimator for a log-spaced histogram.
3. **Inconsistent category.** The economic alert item used `global_currency`. The economic
   `losses.json` item uses `buildings` for the same quantity.
4. **Not distinguishable by title.** The items copied the event title, description and
   epicenter geometry, so in a search result they looked like the event.

### Exposure Items (from PAGER)

The PAGER content file `json/exposures.json` gives the population that experienced each level of shaking intensity (MMI I to X), as a total and per country. This is an exposure: it counts presence in the shaking area, and it does not count harm. For the earthquake `us6000pi9w`, 130.9 million people are at MMI IV (light shaking), and the modelled fatalities are 858.

Reference file: [`us6000pi9w-exposures.json`](us6000pi9w-exposures.json) (PAGER version `1738121158378`).

`population_exposure.country_exposures[]` shall produce one [**exposure STAC item**](https://github.com/IFRCGo/monty-stac-extension#exposure) for each country and each MMI level with a value above zero, from MMI IV. Examples: [us6000pi9w-exposure-CHN-mmi6.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/usgs-exposure/us6000pi9w-exposure-CHN-mmi6.json), [us6000pi9w-exposure-NPL-mmi5.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/usgs-exposure/us6000pi9w-exposure-NPL-mmi5.json), [us6000pi9w-exposure-IND-mmi4.json](https://github.com/IFRCGo/monty-stac-extension/tree/main/examples/usgs-exposure/us6000pi9w-exposure-IND-mmi4.json).

| STAC field | USGS field | Details |
| ---------- | ---------- | ------- |
| id | id + `-exposure-` + ISO3 country code + `-mmi` + MMI level | For example `us6000pi9w-exposure-CHN-mmi6` |
| geometry | `null` | `exposures.json` gives a count per country and MMI level, and no area. A transformer can compute the area from the ShakeMap MMI contours and the country boundary. If it does not, the geometry is `null`. It is never the epicenter, and never the full country |
| collection | `usgs-exposure` | Fixed value for all USGS exposure items |
| datetime | properties.time | The time of the earthquake |
| monty:country_codes | country_exposures[].country_code | Converted from ISO 3166-1 alpha-2 to alpha-3. One country per item |
| monty:hazard_codes | Fixed as earthquake | The same codes as the hazard item |
| roles | `["exposure", "source"]` | Always |
| monty:src_event_id | Source event ID | Unique identifier of the event |
| monty:corr_id | Generated | The same value as the event item |
| `related` link in \[links] | ShakeMap hazard item | **Required.** Link to the hazard item with `roles: ["hazard"]` |
| `related` link in \[links] | Event item | Link to the source event item with `roles: ["event"]` |
| `pager_exposure` asset | the URL of `json/exposures.json` | The source file of the figure |

The [monty:exposure_detail](https://github.com/IFRCGo/monty-stac-extension#montyexposure_detail) object:

| Field | Value |
| ----- | ----- |
| `category` | `people` |
| `value` | country_exposures[].exposure[i], for the MMI level `mmi[i]` |
| `unit` | `people` |
| `estimate_type` | `modelled` |
| `intensity_value` | The MMI level, from 4 to 10 |
| `intensity_unit` | `mmi` |
| `intensity_range` | `band`. Each figure counts only the people at this MMI level. A client can add the figures of the different levels |
| `intensity_label` | For example `MMI VI (strong)` |

Rules:

1. **MMI I to III are not mapped.** PAGER reports these levels as not felt or weak, and its own exposure table starts at MMI IV.
2. **`economic_exposure` is not mapped** in this version. Its unit is not stated in the file.
3. **The PAGER loss estimates are not exposure.** The fatalities and the economic losses of `losses.json` already include the vulnerability of the buildings. They stay [impact items](#impact-items-from-pager) with `estimate_type: modelled`.
4. **The PAGER version changes the URL.** PAGER publishes new versions of a product, and the URL of an earlier version can stop to work. The asset must point to the version that the transformer read.
