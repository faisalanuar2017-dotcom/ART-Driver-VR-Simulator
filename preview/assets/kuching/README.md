# Kuching 3D asset prototype

This asset baseline replaces the previous plan of endlessly adding details to primitive boxes and cones.

## Selected CC0 candidates

- Commercial building: [Modern Shop House](https://factory.railisland.com/model/proc-building-commercial-modern/) — CC0, 1,690 triangles, 8.6 × 9.6 × 11.0 m, configurable storeys and façade finishes.
- Tropical tree: [Realistic Tropical Trees](https://mint.gg/free-3d-models/collection/tropical-trees/realistic) — CC0; Banyan Tree listed at about 4 MB / 19,024 triangles.
- Sedan: [Sedan Car](https://www.innerscene.com/tools/library/3d-parts/sedan-car-42109739) — CC0, GLB, 627 KB, nominal dimensions 4.7 × 2.3 × 1.5 m.

See `asset-manifest.json` for structured asset notes.

## Integration gate

These are selected candidate assets, not yet downloaded into this repository. Do not point the live preview at guessed file paths or hotlink a webpage instead of the actual GLB. Download each GLB from its source page, inspect its origin, axes, materials and scale, then commit the binary into `preview/assets/kuching/` before wiring it into A-Frame.

After integration, test the asset in the cockpit view on the HONOR Pad 9. Only then remove the corresponding legacy primitive objects. Keep ART vehicle and simulation logic unchanged.
