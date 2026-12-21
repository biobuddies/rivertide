import {GeolocateControl, Map as MapLibreMap, Marker, Popup} from 'https://unpkg.com/maplibre-gl@6.23.0/dist/maplibre-gl.mjs'

// Nominatim bounds and centers from OpenStreetMap
const places = [
    ['Glen Burnie Drive', [-78.6932228, 35.8212134]],
    ['Pullen Aquatic Center', [-78.6615011, 35.7809338]],
]

let map
const showMap = () => {
    if (location.hash !== '#map' || map) {
        map?.resize()
        return
    }
    map = new MapLibreMap({
        bounds: [
            [-78.6935021, 35.7805372],
            [-78.6611016, 35.8241846],
        ],
        container: 'map-canvas',
        fitBoundsOptions: {padding: 48},
        style: 'https://tiles.openfreemap.org/styles/dark',
    })
    map.addControl(new GeolocateControl({trackUserLocation: true}))
    places.forEach(([name, center]) =>
        new Marker({color: '#ffa500'})
            .setLngLat(center)
            .setPopup(new Popup().setText(name))
            .addTo(map),
    )
}

addEventListener('hashchange', showMap)
addEventListener('load', showMap)
