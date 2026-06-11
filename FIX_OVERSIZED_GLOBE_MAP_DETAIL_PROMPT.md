# AGENT PROMPT — Fix Oversized Globe + Add Real Map Detail

Update the existing WorldTrip Guide project.

Do not ask confirmation. Fix the globe UI and map detail section now. Keep Cloudflare/Wrangler compatibility.

---

## Current Problem

The current globe section is wrong:

- The globe is too large.
- It is cropped badly.
- It looks like only a wireframe ball.
- It does not show useful map/detail information.
- It takes too much space.
- It should be a hero visual, not the whole page.
- Map detail pages should show real map markers and place information, not only the globe.

---

## Goal

Make the homepage hero look clean:

```txt
Left side:
- title
- subtitle
- search
- Start Planning button
- Browse Countries button

Right side:
- smaller rotating globe
- centered
- not cropped badly
- max height around 360px to 440px
- black rounded card
```

Then below hero:

```txt
Explore by Map
- show interactive world map
- countries with guides highlighted
- hover country shows country name
- click country opens /country/[countrySlug]
```

For region/city/place pages:

```txt
Show real Google Map or Leaflet map with markers.
Do not show only wireframe globe there.
```

---

## Fix 1 — Globe Size

Update `components/globe/GlobeHero.tsx`.

The globe wrapper should not be full massive square.

Use something like:

```tsx
<div className="relative mx-auto flex h-[360px] w-full max-w-[520px] items-center justify-center overflow-hidden rounded-3xl bg-black md:h-[420px]">
  <div className="h-[520px] w-[520px] scale-75 md:scale-90">
    <RotatingEarth />
  </div>
</div>
```

If the component itself uses fixed width/height, wrap it and control with CSS:

```tsx
<div className="[&>canvas]:!h-full [&>canvas]:!w-full">
  <RotatingEarth />
</div>
```

Make sure:
- no horizontal overflow
- no giant cropped globe
- mobile looks good
- hero height remains reasonable

---

## Fix 2 — Do Not Use Globe as Map Detail

The globe is only for homepage hero.

Do not use the globe on:
- country detail map
- region detail map
- city detail map
- place detail map

Those pages must use:

```tsx
<AppMap points={points} center={center} zoom={zoom} />
```

---

## Fix 3 — Real Map Detail Section

Create or update:

```txt
components/maps/AppMap.tsx
components/maps/GoogleMapView.tsx
components/maps/LeafletMapView.tsx
components/maps/PlaceMarkerPreview.tsx
```

Behavior:

- If `NEXT_PUBLIC_MAP_PROVIDER=google` and `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` exists, use Google Maps.
- Otherwise use Leaflet/OpenStreetMap.
- If no coordinates exist, show a clean empty state:

```txt
Map data is coming soon.
Add coordinates in admin to show places on the map.
```

Do not show a plain grid fallback.

---

## Fix 4 — Page Map Details

### Country page

Show map with:
- city markers
- top place markers

### Region page

Show map with:
- region cities
- region places

### City page

Show map with:
- all places in the city

### Place page

Show map with:
- one marker
- place name
- address
- opening hours
- rating
- ticket price
- "Open in Google Maps" button

---

## Fix 5 — Marker Preview

Marker preview must show:

```txt
Name
Category
Rating or "No rating yet"
Opening hours or "Needs verification"
Ticket price or "Needs verification"
Open place
Add to favorites
```

Do not invent missing data.

---

## Fix 6 — Homepage Sections

Homepage should be:

```txt
Hero with smaller globe
Popular Countries
Explore by Map
Top Tourist Places
Plan Your Trip
```

The `Explore by Map` section must show the flat interactive world map, not the 3D globe.

---

## Fix 7 — Build Safety

Run:

```bash
npm run typecheck
npm run build
npm run preview
```

Fix all errors.

Important:
- Globe must be client-only if it uses Three.js.
- Leaflet must be client-only.
- Google Maps must not render if API key is missing.
- Do not hard-code Google Maps API key.
- Use env variables only.

---

## Acceptance Criteria

Done when:

1. Homepage globe is smaller and centered.
2. Globe is not ugly cropped.
3. Homepage still has clean hero text.
4. Explore by Map shows real interactive world map.
5. Country page shows real map details.
6. Region page shows real map details or clean empty state.
7. City page shows real map details.
8. Place page shows real map details.
9. No useless grid fallback remains.
10. Build passes.
11. Wrangler preview works.
