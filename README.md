# India Hydrology Datasets for Google Earth Engine

Open, ready-to-use datasets for water resources and coastal studies in India, made from open satellite data
with Google Earth Engine. Each dataset comes with the notebook that made it, so anyone can check or rebuild it.

**Author:** Harshit Prakash Madival, M.Tech. (Water Resources Engineering and Management),
Department of Water Resources and Ocean Engineering, NITK Surathkal

## Datasets

| Dataset | What it is | Period | Format | Folder |
|---|---|---|---|---|
| Karnataka Tanks and Lakes Inventory | Polygons of every tank, lake and reservoir over 1 ha, with water history | 1984 to 2025 | GEE FeatureCollection, GeoPackage, CSV | [karnataka-tanks-lakes](karnataka-tanks-lakes/) |
| Karnataka Coast Shoreline Change | Yearly shorelines and erosion or accretion rates every 100 m | 1988 onwards | GEE FeatureCollection, GeoPackage, CSV | [karnataka-shoreline-change](karnataka-shoreline-change/) |
| Mangrove Area in Karnataka Estuaries | Yearly mangrove area in 10 estuaries, cross-checked with a radar map | 1984 to 2023 | GEE FeatureCollection, GeoPackage, CSV | [karnataka-estuary-mangroves](karnataka-estuary-mangroves/) |
| Karnataka River Mouth Migration | Yearly mouth status, position and width for 10 estuaries, with migration rates | 1988 onwards | GEE FeatureCollection, GeoPackage, CSV | [karnataka-river-mouths](karnataka-river-mouths/) |

## How each folder is laid out

```
dataset-folder/
├── README.md        dataset card: sources, method, columns, limitations, citation
├── *.ipynb          Google Colab notebook that makes the dataset
├── gee-viewer.js    script to view the dataset in the Earth Engine Code Editor
└── data/            final CSV and GeoPackage files (or a link to Zenodo if they are large)
```

## Making a dataset

1. Open the notebook in Google Colab (File → Open notebook → GitHub, or upload it).
2. Change only the **Settings** cell (your Earth Engine project ID).
3. Run the cells from top to bottom. The notebook explains each step in plain words.

## Licence

* **Code** (notebooks and scripts): MIT Licence, see [LICENSE](LICENSE).
* **Data** (the datasets): Creative Commons Attribution 4.0 (CC-BY-4.0). You may use and share them,
  including for commercial work, if you cite them.

## How to cite

Please cite the Zenodo record of the version you used (see [CITATION.cff](CITATION.cff)), and the original
data sources listed in each dataset card.

## Links

* Earth Engine script: *(add link)*
* Public app: *(add link)*
* Website: *(add link)*
* GitHub repository: *(add link, for example github.com/hpmadival/india-hydro-gee-datasets)*
* Paper or report: *(add link)*
* Zenodo DOI: *(add link)*
