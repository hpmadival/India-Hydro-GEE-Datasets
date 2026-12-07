// Mangrove Area in Karnataka Estuaries: viewer for the Earth Engine Code Editor
// Author: Harshit Prakash Madival, NITK Surathkal. Licence: CC-BY-4.0
// Change the project name below to the project that holds the asset.

var zones = ee.FeatureCollection('projects/your-gee-project-id/assets/karnataka-water/karnataka-estuary-mangroves-v1');
var cgmd = ee.FeatureCollection('projects/mangrovedatahub2/assets/CGMD-Extent30');

Map.setCenter(74.5, 13.8, 9);
Map.setOptions('SATELLITE');
Map.addLayer(zones.style({color: 'ffff00', fillColor: '00000000', width: 1}), {}, 'Estuary zones');
Map.addLayer(cgmd.filter(ee.Filter.eq('year', 1988)).filterBounds(zones), {color: 'ff8800'}, 'Mangroves 1988', false);
Map.addLayer(cgmd.filter(ee.Filter.eq('year', 2023)).filterBounds(zones), {color: '00ff66'}, 'Mangroves 2023');

// Click a zone to see its mangrove area over time
var info = ui.Panel({style: {position: 'top-right', width: '360px'}});
info.add(ui.Label('Click an estuary zone to see its mangrove area'));
Map.add(info);
Map.onClick(function (p) {
  info.clear(); info.add(ui.Label('Loading ...'));
  var z = zones.filterBounds(ee.Geometry.Point([p.lon, p.lat])).first();
  z.evaluate(function (f) {
    info.clear();
    if (!f) { info.add(ui.Label('Click inside a yellow zone.')); return; }
    var q = f.properties, years = [], areas = [];
    for (var y = 1984; y <= 2023; y++) { years.push(y); areas.push(q['area' + y]); }
    info.add(ui.Label(q.estuary, {fontWeight: 'bold'}));
    info.add(ui.Label('1984 to 1988: ' + q.area8488 + ' ha,  2019 to 2023: ' + q.area1923 +
                      ' ha,  trend: ' + q.trendHaYr + ' ha per year'));
    info.add(ui.Chart.array.values(ee.Array(areas), 0, years).setOptions({
      title: 'Mangrove area (ha)', hAxis: {title: 'Year', format: '####'}, vAxis: {title: 'Area (ha)'},
      legend: {position: 'none'}, lineWidth: 2, pointSize: 0}).setChartType('LineChart'));
  });
});
