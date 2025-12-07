var borgerhout = [51.2149, 4.4402];

var map = L.map('map').setView(borgerhout, 14);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap-bijdragers'
}).addTo(map);

L.marker(borgerhout).addTo(map)
    .bindPopup('<b>Borgerhout</b><br>Antwerpen')
    .openPopup();