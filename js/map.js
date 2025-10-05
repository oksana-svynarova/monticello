document.addEventListener("DOMContentLoaded", function() {
  const mapCenter = [40.652, -73.933];
  const mapZoom = 16;

  const map = L.map('map', {
    center: mapCenter,
    zoom: mapZoom
  });

  L.tileLayer('https://cartodb-basemaps-a.global.ssl.fastly.net/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  L.circle([40.655, -73.935], {
    color: '#ffffff',
    fillColor: '#ffffff',
    fillOpacity: 0.3,
    radius: 106
  }).addTo(map);

  L.circle([40.655, -73.935], {
    color: '#ffffff',
    fillColor: '#ffffff',
    fillOpacity: 0.8,
    radius: 70
  }).addTo(map);

  L.circle([40.655, -73.935], {
    color: '#7E5AFF',
    fillColor: '#7E5AFF',
    fillOpacity: 1,
    radius: 16
  }).addTo(map);
});