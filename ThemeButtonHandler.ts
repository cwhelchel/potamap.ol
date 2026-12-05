import { Map } from 'ol';
import { TileLayerControl } from './controls/TileLayerControl';

export default class ThemeButtonHandler {
    private element: HTMLElement | null = null;
    private map: Map;

    constructor(map: Map) {
        this.map = map;
        this.element = document.getElementById('btn-toggle-theme')!;

        const savedTheme = window.localStorage.getItem('theme');
        if (savedTheme) {
            this.setTheme(document.documentElement, savedTheme);
        }

        this.element.addEventListener('click', () => {
            this.handleClick();
        });

        console.log("ThemeButtonHandler", this.element);
    }

    private handleClick() {
        const htmlElement = document.documentElement;
        const currentTheme = htmlElement.getAttribute('data-bs-theme');

        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(htmlElement, newTheme);
    }

    private setTheme(htmlElement: HTMLElement, newTheme: string) {
        const moonIcon = document.getElementById('moon-icon')!;
        const sunIcon = document.getElementById('sun-icon')!;

        htmlElement.setAttribute('data-bs-theme', newTheme);

        if (newTheme === 'light') {
            moonIcon.style.display = 'inline';
            sunIcon.style.display = 'none';
        } else {
            moonIcon.style.display = 'none';
            sunIcon.style.display = 'inline';
        }

        this.updateTileLayerTheme(newTheme);
        
        window.localStorage.setItem('theme', newTheme);
    }

    private updateTileLayerTheme(newTheme: string) {
        const tileCtrl = this.map
            .getControls()
            .getArray()
            .find((control) => control instanceof TileLayerControl);

        if (tileCtrl) {
            tileCtrl.toggleDarkTileSrc(newTheme);
        }
    }
}