// Builds a geographically accurate map of Africa from Natural Earth data (world-atlas, 1:50m).
// Writes the land and internal borders as a static SVG (public/assets/map/africa.svg)
// and a small JSON with the decorative network points used for the animated lines.
// The points are unlabelled and decorative: they do not mark participating cities.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { feature, merge, mesh } from 'topojson-client';
import { geoPath, geoMercator } from 'd3-geo';

const world = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/countries-50m.json', import.meta.url)));
// ISO 3166-1 numeric codes for the 54 African UN member states, plus Western Sahara and Somaliland areas
const AFRICA = new Set([
  '012','024','204','072','854','108','132','120','140','148','174','178','180','262','818','226','232','748','231','266',
  '270','288','324','624','384','404','426','430','434','450','454','466','478','480','504','508','516','562','566','646',
  '678','686','690','694','706','710','728','729','834','768','788','800','894','716','732'
]);
const isAfrica = (g) => AFRICA.has(String(g.id).padStart(3, '0')) || g.properties.name === 'Somaliland';
const geoms = world.objects.countries.geometries.filter(isAfrica);

const W = 600, H = 640;
const countries = { type: 'FeatureCollection', features: geoms.map((g) => feature(world, g)) };
const projection = geoMercator().fitExtent([[8, 8], [W - 8, H - 8]], countries);
const path = geoPath(projection).digits(1);
const outline = path(merge(world, geoms));
const borders = path(mesh(world, world.objects.countries, (a, b) => a !== b && isAfrica(a) && isAfrica(b)));

// The fit includes small southern islands far below the mainland, so the view is cropped to the mainland and Madagascar.
const VIEW = { y: 10, h: 530 };
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${VIEW.y} ${W} ${VIEW.h}" width="${W}" height="${VIEW.h}">
<path d="${outline}" fill="#1a0d10" stroke="#D5B36B" stroke-width="1.1" stroke-linejoin="round"/>
<path d="${borders}" fill="none" stroke="#D5B36B" stroke-opacity=".28" stroke-width=".6" stroke-linejoin="round"/>
</svg>`;
mkdirSync(new URL('../public/assets/map/', import.meta.url), { recursive: true });
writeFileSync(new URL('../public/assets/map/africa.svg', import.meta.url), svg);

// Decorative network points, spread across the continent's land area. Unlabelled on purpose.
const lonlat = [
  [-15.5, 14.2], [-4.5, 11.5], [3.6, 7.4], [8.7, 10.8], [-1.2, 6.4], [12.2, 4.2], [15.8, -4.6], [22.5, 2.4],
  [32.4, 15.2], [38.6, 9.2], [36.6, -1.4], [33.2, -7.4], [28.2, -13.6], [31.4, -19.6], [27.8, -25.8], [19.4, -33.2],
  [17.2, -22.6], [46.8, -19.2], [30.6, 29.6], [10.2, 34.2], [-6.8, 32.8], [2.6, 27.2], [19.8, 26.4], [44.6, 4.6],
];
const pts = lonlat.map((p) => projection(p).map((n) => Math.round(n * 10) / 10));
const pairs = [[0,2],[2,6],[6,10],[10,14],[14,15],[2,9],[9,18],[18,19],[19,20],[20,0],[5,7],[7,11],[11,13],[13,17],[3,22],[22,8],[8,23],[1,4],[4,12],[12,16],[21,3]];
writeFileSync(new URL('../src/data/africaMap.json', import.meta.url), JSON.stringify({ width: W, height: VIEW.h, y: VIEW.y, points: pts, pairs }));
console.log('Map written:', Math.round(svg.length / 1024), 'KB svg,', pts.length, 'decorative points');
