# Karnataka Tanks and Lakes Inventory

Polygons of every tank, lake and reservoir in Karnataka larger than **1 hectare**, with how often each one
held water from 1984 to 2021, how much water it had recently (2022 to 2025), its size, its type, its basin
and its elevation.

* **Area:** Karnataka state, India
* **Smallest water body:** 1 ha (about 12 Landsat pixels)
* **Period:** 1984 to 2021 (JRC Global Surface Water), plus 2022 to 2025 (Dynamic World)
* **Grid of the inputs:** 30 m (Landsat) and 10 m (Sentinel-2)
* **Version:** v1
* **Licence:** CC-BY-4.0
* **Made with:** [karnataka-tanks-lakes.ipynb](karnataka-tanks-lakes.ipynb)

## Files

| File | What it holds |
|---|---|
| `karnataka-tanks-lakes-v1.gpkg` | Polygons with all columns (open in QGIS or ArcGIS) |
| `karnataka-tanks-lakes-v1.csv` | One row per water body, no shapes (open in Excel) |
| Earth Engine asset | `projects/<project>/assets/karnataka-water/karnataka-tanks-lakes-v1` |

## Columns

| Column (files) | Name in Earth Engine | Meaning |
|---|---|---|
| Tank ID | tankId | Fixed name from the centre point, for example KA-13.1234N-75.5678E |
| Area (ha) | areaHa | Largest water area seen, 1984 to 2021 |
| Permanent area (ha) | permAreaHa | Area with water all 12 months of the last JRC year |
| Water occurrence (%) | occurrence | Share of all observations, 1984 to 2021, that saw water (average over the polygon) |
| Water recurrence (%) | recurrence | How regularly water came back from year to year |
| Years with water | yearsWet | Number of years with water at least once (out of 38) |
| First year with water | firstYear | First year water was seen |
| Last year with water | lastYear | Last year water was seen (up to 2021) |
| Recent water (%) | recentWater | Share of clear Sentinel-2 views, 2022 to 2025, labelled water by Dynamic World |
| Water type | waterType | Permanent (occurrence 75% or more), Seasonal (25 to 75%), Ephemeral (under 25%) |
| Shape index | compact | 4π × area ÷ perimeter². 1 = round, near 0 = long and thin |
| River-like | riverLike | Yes if shape index is under 0.05 and area over 20 ha (probably a river stretch) |
| Basin code (HydroSHEDS level 7) | basinPfaf | Pfafstetter code of the HydroSHEDS level 7 basin |
| Elevation (m) | elevM | Mean SRTM elevation |
| Latitude, Longitude | latitude, longitude | Centre of the polygon (degrees, WGS 84) |

## Method in short

1. Take every pixel that was ever water (`max_extent`) in JRC Global Surface Water v1.4, inside Karnataka.
2. Remove groups of water pixels smaller than 1 ha.
3. Turn each group into a polygon (8-connected pixels).
4. Average or count the input layers inside each polygon.
5. Check about 200 random water bodies by eye on high-resolution imagery and report the share that are correct.

## Accuracy

*(Fill in from Step 10 of the notebook, for example: "Of 201 randomly chosen water bodies, 93% were real tanks
or lakes.")*

## Limitations

* Tanks smaller than about 1 ha, very shallow tanks, or tanks covered by water plants may be missed or too small.
* Tanks that touch each other or a river may join into one polygon.
* Polygons follow the 30 m Landsat pixel edges, so edges look stepped.
* The state boundary (FAO GAUL 2015) is used only to choose the area and is not an official boundary.

## Sources to cite

* Pekel, J.-F., Cottam, A., Gorelick, N., and Belward, A. S. (2016). High-resolution mapping of global surface
  water and its long-term changes. *Nature*, 540, 418–422.
* Brown, C. F., Brumby, S. P., Guzder-Williams, B., et al. (2022). Dynamic World, near real-time global 10 m land
  use land cover mapping. *Scientific Data*, 9, 251.
* Lehner, B., and Grill, G. (2013). Global river hydrography and network routing: baseline data and new approaches
  to study the world's large river systems. *Hydrological Processes*, 27(15), 2171–2186. (HydroSHEDS)
* Farr, T. G., et al. (2007). The Shuttle Radar Topography Mission. *Reviews of Geophysics*, 45, RG2004.

## Links

* Earth Engine script: *(add link)*
* Public app: *(add link)*
* Website: *(add link)*
* GitHub repository: *(add link)*
* Paper or report: *(add link)*
* Zenodo DOI: *(add link)*
