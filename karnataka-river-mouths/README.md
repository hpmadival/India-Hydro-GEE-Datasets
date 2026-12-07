# Karnataka River Mouth Migration

For each of the ten main Karnataka estuaries and each year from 1988: whether the river mouth was open or closed,
where the opening was along the coast, and how wide it was. Plus the migration rate of each mouth (m per year,
north or south).

* **Area:** 10 estuaries, Netravati–Gurupur (Mangaluru) to Kali (Karwar)
* **Period:** 1988 to 2025, one record per year (January to April)
* **Input:** Landsat 5, 7, 8 and 9, Collection 2, Level 2 (30 m)
* **Version:** v1
* **Licence:** CC-BY-4.0
* **Made with:** [karnataka-river-mouths.ipynb](karnataka-river-mouths.ipynb)

## Files

| File | What it holds |
|---|---|
| `karnataka-river-mouths-yearly-v1.csv` | One row per estuary and year |
| `karnataka-river-mouths-summary-v1.csv` | Migration rate, range, mean width and open or closed counts per estuary |
| `karnataka-river-mouths-v1.gpkg` | Mouth centre points for open years |
| Earth Engine asset | `projects/<project>/assets/karnataka-water/karnataka-river-mouths-v1` |

## Columns (yearly table)

| Column (files) | Name in Earth Engine | Meaning |
|---|---|---|
| Estuary | estuary | Estuary name |
| Year | year | Year (median of January to April images) |
| Status | status | Open, Closed (no opening wider than 40 m), or No clear view (over 30% cloudy) |
| Mouth position along coast (m) | positionM | Centre of the opening, measured along the coast from the reference point. Positive = north |
| Mouth width (m) | widthM | Length of the opening along the coast (in 20 m steps) |
| Latitude, Longitude | latitude, longitude | Centre of the opening on the coastline |
| Touches window edge | edge | Yes = the opening reaches the end of the 6 km window, so position and width may be cut off |
| Water threshold | threshold | MNDWI threshold used that year (Otsu's method) |
| Cloudy transects (%) | cloudyPct | Share of transects with no clear view |

## Method in short

1. Median of cloud-free Landsat images (January to April) for each year; MNDWI water index; water threshold for
   each year by Otsu's method.
2. A reference coastline for each estuary from the last 5 years, smoothed over 1 km, with the mouth gap filled in
   from the neighbouring coast.
3. Transects every 20 m along 6 km of coast, at right angles to the coast. Each runs from 800 m out at sea to
   1500 m inland.
4. On each transect, walking from the sea: lasting land (at least 60 m) within 250 m of the coastline means beach or
   spit; no land that close means the river mouth.
5. The mouth is the group of neighbouring mouth transects closest to the usual mouth position. Its centre is the
   position, and its length is the width.
6. Migration rate: straight-line fit of position against year (open years only, at least 8 years), with a 95%
   range. "No clear trend" if the range includes zero.

The method was tested on a made-up estuary with a sand spit, a lagoon behind it, and a mouth moving north at
20 m per year. It found 20.0 m per year, every position was within 10 m, and the closed year and the cloudy year
were both labelled correctly.

## Accuracy

*(Fill in from Step 11 of the notebook, for example: "14 of 15 randomly chosen estuary-years matched Google Earth
historical imagery.")*

## Limitations

* 30 m pixels: openings narrower than about 40 m are counted as closed, and widths are rounded to 20 m steps.
* One picture per year (January to April). Mouths can open and close within a year, especially after the monsoon.
* No tide correction; at low tide a shallow opening can look closed.
* Reference positions in the estuary list are approximate. They only set the centre of the 6 km window.

## Sources to cite

* Landsat Collection 2 Level 2 data courtesy of the U.S. Geological Survey.
* Xu, H. (2006). Modification of normalised difference water index (NDWI) to enhance open water features in
  remotely sensed imagery. *International Journal of Remote Sensing*, 27(14), 3025–3033.
* Otsu, N. (1979). A threshold selection method from gray-level histograms. *IEEE Transactions on Systems, Man,
  and Cybernetics*, 9(1), 62–66.

## Links

* Earth Engine script: *(add link)*
* Public app: *(add link)*
* Website: *(add link)*
* GitHub repository: *(add link)*
* Paper or report: *(add link)*
* Zenodo DOI: *(add link)*
