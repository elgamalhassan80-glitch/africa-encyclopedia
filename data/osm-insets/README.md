Island inset geometry for MUS (Mauritius) and SYC (Mahe), implementation data.

Files: MUS_inset.geojson, SYC_inset.geojson (WGS84 lon/lat, [lon,lat]).
Each has island Polygon features (largest first = main island) and one Point feature with role "capital".

Source
- Coastline: OpenStreetMap natural=coastline ways, fetched from Overpass API on 2026-11-29, merged and polygonised, then simplified (Douglas-Peucker 0.0003 deg for MUS, 0.0002 deg for SYC, about 20 to 30 m). MUS main island 2313 vertices total in file vs 83 in Natural Earth 10m; Mahe about 1354 vs 69.
- Capital points: OSM place nodes with capital=yes: Port Louis node 243819778 (-20.1624522, 57.5028044, wikidata Q3929); Victoria node 4547527878 (-4.6232085, 55.452359, wikidata Q3940). Wikidata P625: Port Louis (-20.16194, 57.49889), Victoria (-4.62361, 55.45444). Differences are under 0.6 km. Both points fall on the main island, about 0.3 km from the coast polygon edge, so use a small marker, not a large circle.

Licence and reuse
- OSM data is ODbL 1.0. Required: visible credit "© OpenStreetMap contributors" (link openstreetmap.org/copyright) on the map or its source line. A rendered map image is a Produced Work (credit is enough). If the GeoJSON itself is republished, it is a derivative database and must stay ODbL, so keep it in the repo with this README and the credit. Do not mix it into the Natural Earth (public domain) files without saying so.
- The wide country map and Africa maps keep Natural Earth. Use the OSM geometry only for the inset shapes.

Implementation notes
- Projection: use equirectangular with x scaled by cos(latitude) (MUS about -20.2, SYC about -4.65). Check preview_insets.png.
- Mahe inset: the sub-island polygons next to Mahe (Ste Anne, Cerf, Moyenne and others) are included as small polygons. Praslin, La Digue and the outer islands are not in this file (bbox 55.35 to 55.58 E, -4.85 to -4.52 N). The wide Seychelles map still needs the Natural Earth points for them.
