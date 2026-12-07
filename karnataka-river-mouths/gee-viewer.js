// Karnataka River Mouth Migration: viewer for the Earth Engine Code Editor
// Author: Harshit Prakash Madival, NITK Surathkal. Licence: CC-BY-4.0
// Change the project name below to the project that holds the asset.

var mouths = ee.FeatureCollection('projects/your-gee-project-id/assets/karnataka-water/karnataka-river-mouths-v1');

Map.setCenter(74.5, 13.8, 9);
Map.setOptions('SATELLITE');

// Colour the mouth points from old (dark) to recent (bright yellow)
var palette = ['440154', '3b528b', '21918c', '5ec962', 'fde725'];
var styled = mouths.map(function (f) {
  var i = ee.Number(f.get('year')).subtract(1988).divide(38).multiply(4).round().min(4).max(0);
  return f.set('style', {color: ee.List(palette).get(i), pointSize: 5});
});
Map.addLayer(styled.style({styleProperty: 'style'}), {}, 'River mouth centre by year');

var legend = ui.Panel({style: {position: 'bottom-left', padding: '8px'}});
legend.add(ui.Label('Mouth position, by year', {fontWeight: 'bold'}));
['1988', '1997', '2007', '2016', '2025'].forEach(function (y, k) {
  legend.add(ui.Panel([ui.Label('', {backgroundColor: '#' + palette[k], padding: '7px', margin: '0 6px 4px 0'}),
                       ui.Label(y)], ui.Panel.Layout.Flow('horizontal')));
});
Map.add(legend);

// Click near a mouth to see how it moved
var info = ui.Panel({style: {position: 'top-right', width: '360px'}});
info.add(ui.Label('Click near a river mouth to see how it moved'));
Map.add(info);
Map.onClick(function (p) {
  info.clear(); info.add(ui.Label('Loading ...'));
  var near = mouths.filterBounds(ee.Geometry.Point([p.lon, p.lat]).buffer(4000));
  near.first().evaluate(function (f) {
    info.clear();
    if (!f) { info.add(ui.Label('No river mouth near here.')); return; }
    var est = mouths.filter(ee.Filter.eq('estuary', f.properties.estuary));
    info.add(ui.Label(f.properties.estuary, {fontWeight: 'bold'}));
    info.add(ui.Chart.feature.byFeature(est.sort('year'), 'year', ['positionM']).setOptions({
      title: 'Mouth position (m, positive = north)', hAxis: {title: 'Year', format: '####'},
      vAxis: {title: 'Position along coast (m)'}, legend: {position: 'none'}, pointSize: 4, lineWidth: 0}));
  });
});
