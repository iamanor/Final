function dotDensityMap() {
    var map = L.map('dot-density-map').setView([41.8, -87.6], 11, { animate: false });
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 16, 
        attribution: 'Tiles &copy; Esri',
        maxNativeZoom: 16,
    }).addTo(map);

    var housing = json_Affordable__Housing_Final_Project_0;

    function popup(feature, layer) {
        var p = feature.properties;
        layer.bindPopup('<b>' + p['Address'] + '</b><br>' +
            'Community: ' + p['Community Area Name'] + '<br>' +
            'Property type: ' + p['Property Type'] + '<br>' +
            'Units: ' + (p.Units == null ? 'Not reported' : p.Units));
    }

    var markers = L.geoJSON(housing, {onEachFeature: popup});
    // Each dot is one housing record at its actual location.
    var dots = L.geoJSON(housing, {
        pointToLayer: function (feature, latlng) {
            return L.circleMarker(latlng, {
                radius: 4, color: '#762a83', weight: 1,
                fillColor: '#762a83', fillOpacity: 0.65
            });
        },
        onEachFeature: popup
    }).addTo(map);

    map.setView([41.8, -87.6], 11, { animate: false });
    L.control.layers(null, {'Housing dots': dots, 'Housing markers': markers}).addTo(map);
    
    var legend = L.control({position: 'bottomright'});
    legend.onAdd = function () {
        var div = L.DomUtil.create('div', 'legend');
        div.innerHTML = '<span style="color:#762a83">&#9679;</span> 1 dot = 1 housing record';
        return div;
    };
    legend.addTo(map);

    
}

dotDensityMap();
