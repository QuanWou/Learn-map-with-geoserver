// ======================= Khai báo các Layer từ GeoServer =======================
var map = new ol.Map({
  target: "map",
  layers: [
    new ol.layer.Tile({
      source: new ol.source.OSM(),
    }),
  ],
  view: new ol.View({
    center: ol.proj.fromLonLat([105.85, 21.03]), // Hà Nội
    zoom: 12,
  }),
});

// Tạo các layer WMS
var vung = new ol.layer.Tile({
  source: new ol.source.TileWMS({
    url: "http://localhost:8080/geoserver/vidu14/wms",
    params: { LAYERS: "vidu14:camhoang_ht", TILED: true },
    serverType: "geoserver",
  }),
  visible: true,
});

var duong = new ol.layer.Tile({
  source: new ol.source.TileWMS({
    url: "http://localhost:8080/geoserver/vidu14/wms",
    params: { LAYERS: "vidu14:camhoang_gt", TILED: true },
    serverType: "geoserver",
  }),
  visible: true,
});

var diem = new ol.layer.Tile({
  source: new ol.source.TileWMS({
    url: "http://localhost:8080/geoserver/vidu14/wms",
    params: { LAYERS: "vidu14:camhoang_csht", TILED: true },
    serverType: "geoserver",
  }),
  visible: true,
});
map.addLayer(vung);
map.addLayer(duong);
map.addLayer(diem);
// ======================= Giới hạn extent (lấy từ GeoServer GetCapabilities) =======================
var extent = [564182.125, 2317466.0, 564514.4375, 2318014.0];
map.getView().fit(extent, {
  size: map.getSize(),
  maxZoom: 18,
});

var vectorLayer = new ol.layer.Vector({
  source: new ol.source.Vector({
    url: "data/ha_tang.geojson",
    format: new ol.format.GeoJSON(),
  }),
});

var extent = ol.extent.createEmpty();
ol.extent.extend(extent, vectorLayer.getSource().getExtent());

map.getView().fit(extent, { size: map.getSize(), padding: [50, 50, 50, 50] });

// ======================= Checkbox điều khiển =======================
$("#checkvung").change(function () {
  vung.setVisible(this.checked);
});
$("#checkduong").change(function () {
  duong.setVisible(this.checked);
});
$("#checkdiem").change(function () {
  diem.setVisible(this.checked);
});
