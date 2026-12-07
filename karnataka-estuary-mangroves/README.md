# Mangrove Area in Karnataka Estuaries

Yearly mangrove area (hectares) in each of the ten main Karnataka estuaries, 1984 to 2023, with a cross-check
against an independent radar-based mangrove map.

* **Area:** 10 estuaries, Netravati–Gurupur (Mangaluru) to Kali (Karwar)
* **Period:** 1984 to 2023, every year (CGMD); 11 years from 1996 to 2020 (GMW v3, cross-check)
* **Version:** v1
* **Licence:** CC-BY-4.0
* **Made with:** [karnataka-estuary-mangroves.ipynb](karnataka-estuary-mangroves.ipynb)

## Estuaries

Netravati and Gurupur (Mangaluru), Shambhavi and Pavanje (Mulki), Udyavara (Malpe), Swarna and Sita (Kodi Bengre),
Panchagangavali (Kundapura and Gangolli), Venkatapur (Bhatkal), Sharavati (Honnavar), Aghanashini, Gangavali,
Kali (Karwar).

## Files

| File | What it holds |
|---|---|
| `karnataka-estuary-mangroves-area-v1.csv` | Estuary, Year, Source, Mangrove area (ha), Gap-filled share (%) |
| `karnataka-estuary-mangroves-table-v1.csv` | Years down, estuaries across (CGMD), for Excel |
| `karnataka-estuary-mangroves-summary-v1.csv` | Area in 1984 to 1988 and 2019 to 2023, change, trend per estuary |
| `karnataka-estuary-mangroves-agreement-v1.csv` | How well CGMD and GMW agree |
| `karnataka-estuary-zones-v1.gpkg` | Estuary zones with summary numbers |
| Earth Engine asset | `projects/<project>/assets/karnataka-water/karnataka-estuary-mangroves-v1` |

## Columns

| Column (files) | Name in Earth Engine | Meaning |
|---|---|---|
| Estuary | estuary | Estuary name |
| Mouth longitude, Mouth latitude | mouthLon, mouthLat | Reference point at the river mouth |
| Mangrove area (ha) | area1984 … area2023 | Mangrove area inside the estuary zone that year |
| Gap-filled share (%) | | Share of that year's CGMD area copied from the last clear year because of clouds |
| Mean area 1984 to 1988 (ha) | area8488 | Starting area (5-year mean, to smooth noise) |
| Mean area 2019 to 2023 (ha) | area1923 | Recent area (5-year mean) |
| Change (ha), Change (%) | changeHa | Recent minus starting area |
| Trend (ha per year) | trendHaYr | Slope of a straight line through all 40 years |

## Method in short

1. **Estuary zones:** the area within 15 km of each mouth that is closer to that mouth than to any other
   (Voronoi cells), so no mangrove is counted twice.
2. **Area:** CGMD mangrove polygons for each year are cut to each zone, and their areas are added up.
3. **Cross-check:** the same for Global Mangrove Watch v3 (L-band radar). Agreement (correlation and mean difference)
   is reported in the agreement file.
4. **Spot check:** about 60 random points are checked by eye on high-resolution imagery.

## Accuracy

*(Fill in from Steps 7 and 11 of the notebook, for example: "CGMD and GMW agree with r = 0.95 over 110
estuary-years; 55 of 60 points checked by eye were correct.")*

## Limitations

* Very thin mangrove fringes along creeks (narrower than about 30 m) are missed by both sources.
* Zones are geometric (distance to the mouth), not hydrological, so a few mangroves on backwaters between two
  estuaries are given to the nearer one.
* Years with a high gap-filled share are less reliable.
* Mouth positions in the estuary list are approximate; they only set the zone centres.

## Sources to cite

* Zhang, Z., Murray, N., Song, X., et al., and Friess, D. (2026). Unexpected expansion and regrowth in Earth's
  mangrove forests over the past four decades. *Science*. doi:10.1126/science.aec9773 (CGMD-Extent30)
* Bunting, P., Rosenqvist, A., Hilarides, L., et al. (2022). Global Mangrove Extent Change 1996–2020: Global
  Mangrove Watch Version 3.0. *Remote Sensing*, 14(15), 3657. Data: doi:10.5281/zenodo.6894273

## Links

* Earth Engine script: *(add link)*
* Public app: *(add link)*
* Website: *(add link)*
* GitHub repository: *(add link)*
* Paper or report: *(add link)*
* Zenodo DOI: *(add link)*
