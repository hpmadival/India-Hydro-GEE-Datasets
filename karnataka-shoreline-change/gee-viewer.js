// Karnataka Coast Shoreline Change: viewer for the Earth Engine Code Editor
// Author: Harshit Prakash Madival, NITK Surathkal. Licence: CC-BY-4.0
// Change the project name below to the project that holds the asset.

var transects = ee.FeatureCollection('projects/your-gee-project-id/assets/karnataka-water/karnataka-shoreline-transects-v1');

var colours = {
  'High erosion': 'b2182b', 'Erosion': 'ef8a62', 'Stable': 'bbbbbb',
  'Accretion': '67a9cf', 'High accretion': '2166ac', 'No result': 'ffffff'
};
var styled = transects.map(function (f) {
  return f.set('style', {color: ee.Dictionary(colours).get(f.get('changeClass')), width: 3});
});

Map.setCenter(74.6, 13.8, 8);
Map.setOptions('SATELLITE');
Map.addLayer(styled.style({styleProperty: 'style'}), {}, 'Shoreline change rate (LRR)');

var legend = ui.Panel({style: {position: 'bottom-left', padding: '8px'}});
legend.add(ui.Label('Shoreline change (m per year)', {fontWeight: 'bold'}));
[['High erosion', 'under -2'], ['Erosion', '-2 to -0.5'], ['Stable', '-0.5 to 0.5'],
 ['Accretion', '0.5 to 2'], ['High accretion', 'over 2']].forEach(function (r) {
  legend.add(ui.Panel([
    ui.Label('', {backgroundColor: '#' + colours[r[0]], padding: '8px', margin: '0 6px 4px 0'}),
    ui.Label(r[0] + ' (' + r[1] + ')')
  ], ui.Panel.Layout.Flow('horizontal')));
});
Map.add(legend);

// Click near a transect to see its rates
var info = ui.Panel({style: {position: 'top-right', width: '300px'}});
info.add(ui.Label('Click a transect to see its rates'));
Map.add(info);
Map.onClick(function (p) {
  info.clear(); info.add(ui.Label('Loading ...'));
  var hit = transects.filterBounds(ee.Geometry.Point([p.lon, p.lat]).buffer(150)).first();
  hit.evaluate(function (f) {
    info.clear();
    if (!f) { info.add(ui.Label('No transect here. Zoom in and click on a coloured line.')); return; }
    var q = f.properties;
    [['Transect ID', q.transectId], ['Change class', q.changeClass],
     ['LRR (m per year)', q.lrr + ' ± ' + q.lrrCi95], ['EPR (m per year)', q.epr],
     ['NSM (m)', q.nsm], ['Years used', q.yearsUsed + ' (' + q.firstYear + ' to ' + q.lastYear + ')'],
     ['Inlet or river mouth', q.inlet]].forEach(function (r) { info.add(ui.Label(r[0] + ': ' + r[1])); });
  });
});
