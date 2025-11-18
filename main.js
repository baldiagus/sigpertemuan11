import './style.css';
import { Map, View } from 'ol';
import TileLayer from 'ol/layer/Tile';
import { fromLonLat } from 'ol/proj';
import OSM from 'ol/source/OSM';
import VectorSource from 'ol/source/Vector';
import VectorLayer from 'ol/layer/Vector';
import GeoJSON from 'ol/format/GeoJSON';
import { Icon, Style } from 'ol/style.js';
import Overlay from 'ol/Overlay.js';

const riau = new VectorLayer({
  source: new VectorSource({
    format: new GeoJSON(),
    url: 'data/polygon_riau.json'
  })
});

const banjir = new VectorLayer({
  source: new VectorSource({
    format: new GeoJSON(),
    url: 'data/banjir.json'
  }),
  style: new Style({
    image: new Icon(({
      anchor: [0.5, 1],
      anchorXUnits: 'fraction',
      anchorYUnits: 'fraction',
      src: 'icon/flood.png',
      width: 32,
      height: 32
    }))
  })
});

const map = new Map({
  target: 'map',
  layers: [
    new TileLayer({
      source: new OSM()
    }),
    riau, banjir
  ],
  view: new View({
    center: fromLonLat([101.438309, 0.510440]),
    zoom: 8
  }),
});

setTimeout(() => map.updateSize(), 0);
window.addEventListener('load', () => map.updateSize());
window.addEventListener('resize', () => map.updateSize());

const container = document.getElementById('popup');
  const content_element = document.getElementById('popup-content');
  const closer = document.getElementById('popup-closer');
    const overlay = new Overlay({
      element: container,
      autoPan: {
        animation: {
          duration: 250,
    },
  },
});

map.addOverlay(overlay);

map.on('singleclick', function (evt) {
const feature = map.forEachFeatureAtPixel(evt.pixel, function (feature) {
    return feature;
  });
  if (!feature) {
    return;
}
const coordinate = evt.coordinate;
const content = '<h3>Nama Daerah: ' + feature.get('Nama_Pemetaan') +
  '</h3>' + '<p>Jumlah Korban: ' + feature.get(
  'Jumlah_Korban') + '</p>';
content_element.innerHTML = content;
overlay.setPosition(coordinate);
});

closer.onclick = function () {
  overlay.setPosition(undefined);
  closer.blur();
  return false;
};