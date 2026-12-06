function choroplethMap() {
    var map = L.map('choropleth-map').setView([41.8, -87.6], 11, { animate: false });
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
        maxZoom: 16,
        attribution: 'Tiles &copy; Esri',
        maxNativeZoom: 16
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
    // Add up the reported housing units for each community area.
    var totals = {};
    var counts = {};
    var known = {};

    housing.features.forEach(function(feature) {
        var area = feature.properties['Community Area Number'];
        var units = feature.properties.Units;

        if (!counts[area]) {
            counts[area] = 0;
        }

        counts[area] = counts[area] + 1;

        if (units != null) {
            if (!totals[area]) {
                totals[area] = 0;
            }

            if (!known[area]) {
                known[area] = 0;
            }

            totals[area] = totals[area] + units;
            known[area] = known[area] + 1;
        }
    });

    function color(n) {
        if (n == null) return '#dddddd';
        if (n >= 1000) return '#08519c';
        if (n >= 500) return '#3182bd';
        if (n >= 250) return '#6baed6';
        if (n >= 100) return '#bdd7e7';
        return '#eff3ff';
    }

    var layers = L.control.layers(null, {'Housing markers': markers}).addTo(map);
    var legend = L.control({position: 'bottomright'});

    legend.onAdd = function () {
        var div = L.DomUtil.create('div', 'legend');
        div.innerHTML = '<b>Reported housing units</b><br>';
        var values = [0, 100, 250, 500, 1000, null];
        var labels = ['0-99', '100-249', '250-499', '500-999', '1000+', 'No reported units'];
        for (var i = 0; i < values.length; i++) {
            div.innerHTML += '<i style="background:' + color(values[i]) + '"></i>' + labels[i] + '<br>';
        }
        return div;
    };
    legend.addTo(map);

    // Get the community area polygons from the Chicago Data Portal.
    var url = 'https://data.cityofchicago.org/resource/igwz-8jzy.geojson';

    function drawAreas(areas) {
        if (!areas.features || areas.features.length !== 77) throw new Error('Expected 77 community areas');
        var neighborhoods = L.geoJSON(areas, {
            style: function (feature) {
                var n = Number(feature.properties.area_numbe || feature.properties.AREA_NUMBE);
                return {color: '#555', weight: 1, fillColor: color(totals[n]), fillOpacity: 0.75};
            },
            onEachFeature: function (feature, layer) {
                var p = feature.properties;
                var n = Number(p.area_numbe || p.AREA_NUMBE);
                layer.bindPopup('<b>' + (p.community || p.COMMUNITY) + '</b><br>' +
                    'Reported units: ' + (known[n] ? totals[n] : 'Not reported') + '<br>' +
                    'Housing records: ' + (counts[n] || 0));
            }
        }).addTo(map);
        neighborhoods.bringToBack();
        layers.addOverlay(neighborhoods, 'Community areas');
    }

    fetch(url).then(function (response) {
        if (!response.ok) throw new Error('Boundary download failed');
        return response.json();
    }).then(drawAreas).catch(function () {
        document.getElementById('choropleth-map-status').textContent = 'Could not load community boundaries. Housing markers are still available.';
        markers.addTo(map);
        map.fitBounds(markers.getBounds(), { animate: false }).setView([41.8, -87.6], 11, { animate: false });
    });
    
}

choroplethMap();
