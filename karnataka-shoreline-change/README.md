# Karnataka Coast Shoreline Change

Yearly shoreline positions and erosion or accretion rates every **100 m** along the Karnataka coast
(Talapady to Majali, about 300 km), from Landsat images, 1988 onwards.

* **Area:** Karnataka coast, India
* **Transect spacing:** 100 m
* **Period:** 1988 to 2025 (one shoreline per year, January to April)
* **Input:** Landsat 5, 7, 8 and 9, Collection 2, Level 2 (30 m)
* **Version:** v1
* **Licence:** CC-BY-4.0
* **Made with:** [karnataka-shoreline-change.ipynb](karnataka-shoreline-change.ipynb)

## Files

| File | What it holds |
|---|---|
| `karnataka-shoreline-transects-v1.gpkg` | Transect lines with all rates |
| `karnataka-shoreline-yearly-v1.gpkg` | One shoreline line for each year |
| `karnataka-shoreline-rates-v1.csv` | Rates, one row per transect |
| `karnataka-shoreline-positions-v1.csv` | Shoreline position for each transect and year |
| `karnataka-shoreline-quality-v1.csv` | Water threshold and share of transects with a shoreline, per year |
| Earth Engine asset | `projects/<project>/assets/karnataka-water/karnataka-shoreline-transects-v1` |

## Columns (rates table)

| Column (files) | Name in Earth Engine | Meaning |
|---|---|---|
| Transect ID | transectId | KS-0001 in the south, numbers increase northwards |
| Chainage (km) | chainageKm | Distance along the coast from the southern end |
| Latitude, Longitude | latitude, longitude | Where the transect meets the reference shoreline |
| Inlet or river mouth | inlet | Yes = left out of the rates because the shore there jumps around |
| Years used | yearsUsed | Number of years with a shoreline after removing bad years |
| First year, Last year | firstYear, lastYear | First and last year used |
| NSM (m) | nsm | Net shoreline movement: last position minus first position |
| SCE (m) | sce | Shoreline change envelope: largest gap between any two years |
| EPR (m per year) | epr | End point rate: NSM ÷ years between first and last year |
| LRR (m per year) | lrr | Linear regression rate: slope of a straight line through all years |
| LRR 95% range (m per year) | lrrCi95 | The true rate is within LRR ± this value with 95% confidence |
| LRR R squared | lrrR2 | How well a straight line fits (1 = perfectly) |
| Change class | changeClass | High erosion (under −2), Erosion (−2 to −0.5), Stable (−0.5 to 0.5), Accretion (0.5 to 2), High accretion (over 2), all in m per year |
| Significant (95%) | significant | Yes if the rate is clearly different from zero |

**Sign:** positive = the shore moved towards the sea (accretion); negative = the shore moved inland (erosion).

## Method in short

1. For each year, a median of all cloud-free Landsat pixels from January to April.
2. MNDWI = (green − SWIR1) ÷ (green + SWIR1). Water is above the threshold, land below. The threshold is chosen
   for each year with Otsu's method (kept between −0.3 and 0.3).
3. A baseline 1 km inland of a smoothed reference shoreline (median of the last 5 years), with transects every
   100 m at right angles to it.
4. On each transect, the shoreline is where water first turns into land that continues for at least 90 m, walking
   from the sea. The position is interpolated between samples (5 m apart).
5. Rates as in the USGS Digital Shoreline Analysis System (DSAS): NSM, SCE, EPR and LRR. Clear outlier years
   (more than 3 robust spreads and 30 m off the trend) are removed once before the final fit.

## Accuracy

*(Fill in from Step 11 of the notebook, for example: "At 20 random transects, rates from hand-drawn Google Earth
shorelines differed from this dataset by 0.4 m per year on average.")*

The method was tested on a made-up coast that moved inland at a known rate. The true rate was −1.92 m per year.
The average rate found was also −1.92 m per year, and every transect was within 0.2 m per year of it.

## Limitations

* One shoreline has an error of roughly ±15 m (half a Landsat pixel plus water level effects), so rates smaller
  than about ±0.5 m per year are within the noise.
* No tide correction (the tide range on this coast is about 1 to 1.5 m).
* The shoreline is the water and land edge seen by the satellite (the wet and dry line), not a surveyed datum line.
* Breaking waves and foam can push the line slightly seaward on rough days. The median of many images reduces this.
* Landsat 7 images after 2003 have stripes of missing data. The median of many images fills most gaps.

## Sources to cite

* Landsat Collection 2 Level 2 data courtesy of the U.S. Geological Survey.
* Xu, H. (2006). Modification of normalised difference water index (NDWI) to enhance open water features in
  remotely sensed imagery. *International Journal of Remote Sensing*, 27(14), 3025–3033.
* Otsu, N. (1979). A threshold selection method from gray-level histograms. *IEEE Transactions on Systems, Man,
  and Cybernetics*, 9(1), 62–66.
* Himmelstoss, E. A., Henderson, R. E., Kratzmann, M. G., and Farris, A. S. (2021). Digital Shoreline Analysis
  System (DSAS) version 5.1 user guide. U.S. Geological Survey Open-File Report 2021–1091.

## Links

* Earth Engine script: *(add link)*
* Public app: *(add link)*
* Website: *(add link)*
* GitHub repository: *(add link)*
* Paper or report: *(add link)*
* Zenodo DOI: *(add link)*
