"use strict";

import { Control } from 'ol/control.js';
import XYZ from 'ol/source/XYZ.js';
import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';

const osmSrc = new OSM();

const satSrc = new XYZ({
    attributions: ['Powered by Esri',
        'Source: Esri, DigitalGlobe, GeoEye, Earthstar Geographics, CNES/Airbus DS, USDA, USGS, AeroGRID, IGN, and the GIS User Community'],
    attributionsCollapsible: false,
    url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    maxZoom: 23
});

const darkTiles = new TileLayer({
    source: new XYZ({
        url: 'https://api.maptiler.com/maps/dataviz-v4-dark/{z}/{x}/{y}.png?key=rTMwoxzpWyeqpygWJrzd',
        tileSize: 512,
        //url: 'https://api.maptiler.com/maps/openstreetmap-dark/{z}/{x}/{y}.png?key=rTMwoxzpWyeqpygWJrzd',
        attributions: ['<a href="https://www.maptiler.com/copyright/" target="_blank">&copy; MapTiler</a> <a href="https://www.openstreetmap.org/copyright" target="_blank">&copy; OpenStreetMap contributors</a>'],
        attributionsCollapsible: false,
    }),
});


export class TileLayerControl extends Control {
    src_ = null;

    /**
     * 
     * @param {any} src: the initial OSM() tile source used when map created
     */
    constructor({ }) {
        const button = document.createElement('button');
        button.innerHTML = '🗺';
        button.title = 'Toggle Map Display';

        // bootstrap modal stuff
        button.className = 'btn';

        const element = document.createElement('div');
        element.className = 'toggle-layer-control ol-unselectable ol-control';
        element.appendChild(button);

        super({
            element: element,
            target: undefined
        });

        this.src_ = osmSrc;

        button.addEventListener('click', this.handleLayerSwitch2.bind(this), false);
    }

    handleLayerSwitch2() {
        const map = this.getMap();

        const layer = map.getLayers().getArray().filter(function (l) {
            return l instanceof TileLayer;
        });

        if (layer[0].getSource() == satSrc)
            layer[0].setSource(this.src_);
        else
            layer[0].setSource(satSrc);
    }

    toggleDarkTileSrc(theme) {
        if (theme === 'dark')
            this.src_ = darkTiles.getSource();
        else
            this.src_ = osmSrc;

        // currently user is on the satellite tile layer, dont change source.
        // but when user changes back src_ will be correct dark/light tile src
        const map = this.getMap();
        const layer = map.getLayers().getArray().filter(function (l) {
            return l instanceof TileLayer;
        });

        if (layer[0].getSource() === satSrc)
            return

        layer[0].setSource(this.src_);
    }
}
