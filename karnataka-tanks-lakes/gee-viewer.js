// Karnataka Tanks and Lakes Inventory: viewer for the Earth Engine Code Editor
// Author: Harshit Prakash Madival, NITK Surathkal. Licence: CC-BY-4.0
// Change the project name below to the project that holds the asset.

var tanks = ee.FeatureCollection('projects/your-gee-project-id/assets/karnataka-water/karnataka-tanks-lakes-v1');

// Colour by water type
var colours = {Permanent: '08306b', Seasonal: '4292c6', Ephemeral: 'c6dbef'};
var styled = tanks.filter(ee.Filter.eq('riverLike', 'No')).map(function (f) {
  var c = ee.Dictionary(colours).get(f.get('waterType'));
  return f.set('style', {color: c, fillColor: ee.String(c).cat('cc'), width: 1});
});

Map.setCenter(76.2, 14.5, 7);
Map.addLayer(styled.style({styleProperty: 'style'}), {}, 'Tanks and lakes by water type');

// Legend
var legend = ui.Panel({style: {position: 'bottom-left', padding: '8px'}});
legend.add(ui.Label('Water type', {fontWeight: 'bold'}));
Object.keys(colours).forEach(function (k) {
  legend.add(ui.Panel([
    ui.Label('', {backgroundColor: '#' + colours[k], padding: '8px', margin: '0 6px 4px 0'}),
    ui.Label(k)
  ], ui.Panel.Layout.Flow('horizontal')));
});
Map.add(legend);

// Click a tank to see its facts
var info = ui.Panel({style: {position: 'top-right', width: '300px'}});
info.add(ui.Label('Click a tank to see its details'));
Map.add(info);
Map.onClick(function (p) {
  info.clear(); info.add(ui.Label('Loading ...'));
  var hit = tanks.filterBounds(ee.Geometry.Point([p.lon, p.lat])).first();
  hit.evaluate(function (f) {
    info.clear();
    if (!f) { info.add(ui.Label('No tank here.')); return; }
    var q = f.properties;
    [['Tank ID', q.tankId], ['Area (ha)', q.areaHa], ['Water type', q.waterType],
     ['Water occurrence (%)', q.occurrence], ['Recent water (%)', q.recentWater],
     ['Years with water', q.yearsWet], ['First and last year with water', q.firstYear + ' to ' + q.lastYear],
     ['Elevation (m)', q.elevM]].forEach(function (r) { info.add(ui.Label(r[0] + ': ' + r[1])); });
  });
});

print('Number of water bodies (not river-like):', tanks.filter(ee.Filter.eq('riverLike', 'No')).size());
