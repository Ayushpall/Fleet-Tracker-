// Offline-first India logistics hubs [name, state/UT, lat, lng]
const INDIA_HUBS = [
  ['Delhi', 'Delhi', 28.6139, 77.209],
  ['Mumbai', 'Maharashtra', 19.076, 72.8777],
  ['Pune', 'Maharashtra', 18.5204, 73.8567],
  ['Nagpur', 'Maharashtra', 21.1458, 79.0882],
  ['Nashik', 'Maharashtra', 19.9975, 73.7898],
  ['Aurangabad', 'Maharashtra', 19.8762, 75.3433],
  ['JNPT Nhava Sheva Port', 'Maharashtra', 18.949, 72.951],
  ['Kolkata', 'West Bengal', 22.5726, 88.3639],
  ['Siliguri', 'West Bengal', 26.7271, 88.3953],
  ['Chennai', 'Tamil Nadu', 13.0827, 80.2707],
  ['Coimbatore', 'Tamil Nadu', 11.0168, 76.9558],
  ['Madurai', 'Tamil Nadu', 9.9252, 78.1198],
  ['Bengaluru', 'Karnataka', 12.9716, 77.5946],
  ['Mysuru', 'Karnataka', 12.2958, 76.6394],
  ['Mangaluru', 'Karnataka', 12.9141, 74.856],
  ['Hyderabad', 'Telangana', 17.385, 78.4867],
  ['Warangal', 'Telangana', 17.9689, 79.5941],
  ['Ahmedabad', 'Gujarat', 23.0225, 72.5714],
  ['Surat', 'Gujarat', 21.1702, 72.8311],
  ['Vadodara', 'Gujarat', 22.3072, 73.1812],
  ['Rajkot', 'Gujarat', 22.3039, 70.8022],
  ['Gandhinagar', 'Gujarat', 23.2156, 72.6369],
  ['Mundra Port', 'Gujarat', 22.8394, 69.7219],
  ['Kandla Port', 'Gujarat', 23.0333, 70.2167],
  ['Jaipur', 'Rajasthan', 26.9124, 75.7873],
  ['Jodhpur', 'Rajasthan', 26.2389, 73.0243],
  ['Udaipur', 'Rajasthan', 24.5854, 73.7125],
  ['Kota', 'Rajasthan', 25.2138, 75.8648],
  ['Bikaner', 'Rajasthan', 28.0229, 73.3119],
  ['Ajmer', 'Rajasthan', 26.4499, 74.6399],
  ['Lucknow', 'Uttar Pradesh', 26.8467, 80.9462],
  ['Kanpur', 'Uttar Pradesh', 26.4499, 80.3319],
  ['Agra', 'Uttar Pradesh', 27.1767, 78.0081],
  ['Varanasi', 'Uttar Pradesh', 25.3176, 82.9739],
  ['Prayagraj', 'Uttar Pradesh', 25.4358, 81.8463],
  ['Noida', 'Uttar Pradesh', 28.5355, 77.391],
  ['Ghaziabad', 'Uttar Pradesh', 28.6692, 77.4538],
  ['Meerut', 'Uttar Pradesh', 28.9845, 77.7064],
  ['Indore', 'Madhya Pradesh', 22.7196, 75.8577],
  ['Bhopal', 'Madhya Pradesh', 23.2599, 77.4126],
  ['Gwalior', 'Madhya Pradesh', 26.2183, 78.1828],
  ['Jabalpur', 'Madhya Pradesh', 23.1815, 79.9864],
  ['Patna', 'Bihar', 25.5941, 85.1376],
  ['Ranchi', 'Jharkhand', 23.3441, 85.3096],
  ['Jamshedpur', 'Jharkhand', 22.8046, 86.2029],
  ['Dhanbad', 'Jharkhand', 23.7957, 86.4304],
  ['Bhubaneswar', 'Odisha', 20.2961, 85.8245],
  ['Raipur', 'Chhattisgarh', 21.2514, 81.6296],
  ['Guwahati', 'Assam', 26.1445, 91.7362],
  ['Chandigarh', 'Chandigarh', 30.7333, 76.7794],
  ['Amritsar', 'Punjab', 31.634, 74.8723],
  ['Ludhiana', 'Punjab', 30.901, 75.8573],
  ['Gurugram', 'Haryana', 28.4595, 77.0266],
  ['Faridabad', 'Haryana', 28.4089, 77.3178],
  ['Dehradun', 'Uttarakhand', 30.3165, 78.0322],
  ['Shimla', 'Himachal Pradesh', 31.1048, 77.1734],
  ['Srinagar', 'Jammu & Kashmir', 34.0837, 74.7973],
  ['Jammu', 'Jammu & Kashmir', 32.7266, 74.857],
  ['Leh', 'Ladakh', 34.1526, 77.5771],
  ['Visakhapatnam', 'Andhra Pradesh', 17.6868, 83.2185],
  ['Vijayawada', 'Andhra Pradesh', 16.5062, 80.648],
  ['Amaravati', 'Andhra Pradesh', 16.5131, 80.5165],
  ['Tirupati', 'Andhra Pradesh', 13.6288, 79.4192],
  ['Kochi', 'Kerala', 9.9312, 76.2673],
  ['Thiruvananthapuram', 'Kerala', 8.5241, 76.9366],
  ['Kozhikode', 'Kerala', 11.2588, 75.7804],
  ['Panaji', 'Goa', 15.4909, 73.8278],
  ['Gangtok', 'Sikkim', 27.3389, 88.6065],
  ['Itanagar', 'Arunachal Pradesh', 27.0844, 93.6053],
  ['Kohima', 'Nagaland', 25.6751, 94.1086],
  ['Imphal', 'Manipur', 24.817, 93.9368],
  ['Aizawl', 'Mizoram', 23.7271, 92.7176],
  ['Shillong', 'Meghalaya', 25.5788, 91.8933],
  ['Agartala', 'Tripura', 23.8315, 91.2868],
  ['Port Blair', 'Andaman & Nicobar', 11.6234, 92.7265],
  ['Puducherry', 'Puducherry', 11.9416, 79.8083],
  ['Daman', 'Dadra & Nagar Haveli and Daman & Diu', 20.3974, 72.8328],
  ['Silvassa', 'Dadra & Nagar Haveli and Daman & Diu', 20.2766, 73.0169],
  ['Kavaratti', 'Lakshadweep', 10.5626, 72.6369],
];

const VEHICLE_PROFILES = {
  heavy: {
    label: 'Heavy Trailer (40T)',
    avgSpeedKmh: 46,
    bufferFactor: 1.22,
    unitLabel: 'L Diesel',
    consumptionPerKm: 1 / 3.4,
    costPerUnit: 92,
    co2PerKmKg: 0.78,
  },
  medium: {
    label: 'Medium Truck (16T)',
    avgSpeedKmh: 54,
    bufferFactor: 1.15,
    unitLabel: 'L Diesel',
    consumptionPerKm: 1 / 5.2,
    costPerUnit: 92,
    co2PerKmKg: 0.51,
  },
  lcv: {
    label: 'LCV Delivery Van',
    avgSpeedKmh: 62,
    bufferFactor: 1.08,
    unitLabel: 'L Diesel',
    consumptionPerKm: 1 / 11.0,
    costPerUnit: 92,
    co2PerKmKg: 0.24,
  },
  ev: {
    label: 'EV Cargo Van',
    avgSpeedKmh: 58,
    bufferFactor: 1.12,
    unitLabel: 'kWh',
    consumptionPerKm: 0.95,
    costPerUnit: 10,
    co2PerKmKg: 0.0,
  },
};

const PRESETS = {
  dm: ['Delhi', 'Jaipur', 'Ahmedabad', 'Surat', 'JNPT Nhava Sheva Port'],
  south: ['Chennai', 'Bengaluru', 'Hyderabad', 'Visakhapatnam'],
  port: ['Mundra Port', 'Indore', 'Nagpur', 'Raipur', 'Kolkata'],
};

const STORAGE_KEY = 'india_fleet_routes_state_v2';
const $ = (id) => document.getElementById(id);
const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const map = L.map('map', { zoomControl: false }).fitBounds([
  [6.5, 68],
  [37.5, 97.5],
]);
L.control.zoom({ position: 'topright' }).addTo(map);

const osmLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '© OpenStreetMap',
}).addTo(map);
const satLayer = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  { maxZoom: 19, attribution: 'Esri' }
);

const fleetUnits = [
  { id: 'TRK-01', name: 'North-West', color: '#e59a00', vehicleType: 'heavy', stops: [], route: null, sim: createSimState() },
  { id: 'TRK-02', name: 'South Hub', color: '#117a6b', vehicleType: 'medium', stops: [], route: null, sim: createSimState() },
  { id: 'TRK-03', name: 'Port Express', color: '#1d5fa7', vehicleType: 'ev', stops: [], route: null, sim: createSimState() },
];

let activeUnitIdx = 0;
let isSatellite = false;
let clickPin = null;
let gpsWatchId = null;
let gpsMarker = null;
let animFrameId = null;
let lastFrameTs = null;

function createSimState() {
  return {
    running: false,
    progressKm: 0,
    speedKmh: 0,
    marker: null,
    completed: false,
  };
}

function activeUnit() {
  return fleetUnits[activeUnitIdx];
}

function haversineKm(a, b) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function formatDuration(hours) {
  const totalMins = Math.max(0, Math.round(hours * 60));
  const h = Math.floor(totalMins / 60);
  const m = totalMins % 60;
  return `${h} h ${m} m`;
}

function findLocalHubs(query) {
  const q = query.trim().toLowerCase();
  return INDIA_HUBS.filter(
    (p) => p[0].toLowerCase().includes(q) || p[1].toLowerCase().includes(q)
  )
    .slice(0, 6)
    .map((p) => ({ name: p[0], sub: p[1], lat: p[2], lng: p[3], alt: null }));
}

async function fetchRemotePlaces(query) {
  try {
    const res = await fetch(
      'https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&limit=5&q=' +
        encodeURIComponent(query)
    );
    const data = await res.json();
    return data.map((x) => {
      const parts = x.display_name.split(',').map((s) => s.trim());
      return {
        name: parts[0],
        sub: parts.slice(1, 3).join(', '),
        lat: Number(x.lat),
        lng: Number(x.lon),
        alt: null,
      };
    });
  } catch {
    return [];
  }
}

async function fetchElevation(lat, lng) {
  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/elevation?latitude=${lat}&longitude=${lng}`
    );
    const data = await res.json();
    return typeof data?.elevation?.[0] === 'number' ? data.elevation[0] : null;
  } catch {
    return null;
  }
}

function buildPopupHtml(place, includeAddBtn = false) {
  const altText =
    place.alt === undefined ? 'unavailable' : place.alt === null ? 'loading…' : `${Math.round(place.alt)} m`;
  return `
    <div class="pop">
      <b>${esc(place.name)}</b>
      Latitude: ${place.lat.toFixed(5)}<br>
      Longitude: ${place.lng.toFixed(5)}<br>
      Altitude: ${altText}
      ${includeAddBtn ? '<button type="button" data-add-pin="1">Add as route stop</button>' : ''}
    </div>
  `;
}

async function hydrateElevation(stop, marker) {
  if (stop.alt !== null && stop.alt !== undefined) return;
  const alt = await fetchElevation(stop.lat, stop.lng);
  stop.alt = alt === null ? undefined : alt;
  if (marker && marker.getPopup()) {
    marker.setPopupContent(buildPopupHtml(stop, false));
  }
  if (activeUnit().stops.includes(stop)) {
    renderStops();
    saveState();
  }
}

function makeStopMarker(stop, index, color) {
  const icon = L.divIcon({
    className: '',
    html: `<div class="mk" style="background:${color}"><i>${index + 1}</i></div>`,
    iconSize: [28, 28],
    iconAnchor: [7, 28],
  });
  return L.marker([stop.lat, stop.lng], { icon }).bindPopup(buildPopupHtml(stop));
}

function addStopToUnit(unit, place, options = {}) {
  const stop = {
    name: place.name,
    sub: place.sub || '',
    lat: place.lat,
    lng: place.lng,
    alt: place.alt ?? null,
    marker: null,
  };
  unit.stops.push(stop);
  invalidateUnitRoute(unit);

  if (unit === activeUnit()) {
    syncMapLayers();
    if (!options.silent) {
      map.flyTo([stop.lat, stop.lng], Math.max(map.getZoom(), 6), { duration: 0.7 });
      stop.marker?.openPopup();
    }
  }
  hydrateElevation(stop, stop.marker);
  renderAll();
  saveState();
}

function invalidateUnitRoute(unit) {
  if (unit.route?.layer) {
    map.removeLayer(unit.route.layer);
  }
  unit.route = null;
  stopUnitSimulation(unit, true);
}

function stopUnitSimulation(unit, removeMarker = false) {
  unit.sim.running = false;
  unit.sim.progressKm = 0;
  unit.sim.speedKmh = 0;
  unit.sim.completed = false;
  if (removeMarker && unit.sim.marker) {
    map.removeLayer(unit.sim.marker);
    unit.sim.marker = null;
  }
}

function syncMapLayers() {
  fleetUnits.forEach((unit, idx) => {
    const isCurrent = idx === activeUnitIdx;

    unit.stops.forEach((stop, sIdx) => {
      if (stop.marker) {
        map.removeLayer(stop.marker);
        stop.marker = null;
      }
      if (isCurrent) {
        stop.marker = makeStopMarker(stop, sIdx, unit.color).addTo(map);
      }
    });

    if (unit.route?.layer) {
      unit.route.layer.setStyle({
        color: unit.color,
        weight: isCurrent ? 6 : 3,
        opacity: isCurrent ? 0.92 : 0.42,
      });
      if (isCurrent) unit.route.layer.bringToFront();
    }

    if (unit.sim.marker) {
      unit.sim.marker.setOpacity(isCurrent ? 1 : 0.65);
      if (isCurrent) unit.sim.marker.setZIndexOffset(500);
      else unit.sim.marker.setZIndexOffset(100);
    }
  });
}

function computeVehicleMetrics(distanceKm, baseRoadHours, vehicleType) {
  const profile = VEHICLE_PROFILES[vehicleType] || VEHICLE_PROFILES.heavy;
  const roadHours = baseRoadHours || distanceKm / profile.avgSpeedKmh;
  const fleetHours = Math.max(roadHours * profile.bufferFactor, distanceKm / profile.avgSpeedKmh);
  const fuelUnits = distanceKm * profile.consumptionPerKm;
  const costInr = fuelUnits * profile.costPerUnit;
  const co2Kg = distanceKm * profile.co2PerKmKg;
  return { profile, fleetHours, fuelUnits, costInr, co2Kg };
}

function buildPolylineCumulativeDistances(coordsLngLat) {
  const points = coordsLngLat.map(([lng, lat]) => ({ lat, lng }));
  const cumKm = [0];
  for (let i = 1; i < points.length; i++) {
    cumKm.push(cumKm[i - 1] + haversineKm(points[i - 1], points[i]));
  }
  return { points, cumKm, totalPolyKm: cumKm[cumKm.length - 1] || 0 };
}

function interpolatePositionAtKm(route, km) {
  const { points, cumKm, totalPolyKm } = route.poly;
  if (!points.length) return null;
  if (totalPolyKm <= 0) return points[0];
  const scaledKm = Math.max(0, Math.min(totalPolyKm, (km / Math.max(route.distanceKm, 0.001)) * totalPolyKm));

  let lo = 0;
  let hi = cumKm.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (cumKm[mid] <= scaledKm) lo = mid;
    else hi = mid;
  }

  const segLen = cumKm[hi] - cumKm[lo];
  const t = segLen > 0 ? (scaledKm - cumKm[lo]) / segLen : 0;
  return {
    lat: points[lo].lat + (points[hi].lat - points[lo].lat) * t,
    lng: points[lo].lng + (points[hi].lng - points[lo].lng) * t,
  };
}

async function buildRouteForUnit(unit, fitMap = true) {
  if (unit.stops.length < 2) {
    if (unit === activeUnit()) {
      $('info').innerHTML = '<div class="stops-empty">Add at least two stops to build a fleet route.</div>';
    }
    return;
  }

  invalidateUnitRoute(unit);
  if (unit === activeUnit()) {
    $('info').innerHTML = '<div class="summary-card">Calculating optimal road route…</div>';
  }

  const coordsParam = unit.stops.map((s) => `${s.lng},${s.lat}`).join(';');
  let geo = null;
  let distanceKm = 0;
  let baseHours = 0;
  let legs = [];
  let isEstimate = false;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    const res = await fetch(
      `https://router.project-osrm.org/route/v1/driving/${coordsParam}?overview=full&geometries=geojson`,
      { signal: controller.signal }
    );
    clearTimeout(timer);
    const data = await res.json();
    if (!data?.routes?.[0]) throw new Error('No OSRM route');
    const r = data.routes[0];
    geo = r.geometry;
    distanceKm = r.distance / 1000;
    baseHours = r.duration / 3600;
    legs = r.legs.map((l, idx) => ({
      from: unit.stops[idx].name,
      to: unit.stops[idx + 1].name,
      km: l.distance / 1000,
      hours: l.duration / 3600,
    }));
  } catch {
    isEstimate = true;
    geo = { type: 'LineString', coordinates: unit.stops.map((s) => [s.lng, s.lat]) };
    const avgKmh = VEHICLE_PROFILES[unit.vehicleType].avgSpeedKmh;
    for (let i = 1; i < unit.stops.length; i++) {
      const km = haversineKm(unit.stops[i - 1], unit.stops[i]) * 1.25;
      const hrs = km / avgKmh;
      distanceKm += km;
      baseHours += hrs;
      legs.push({ from: unit.stops[i - 1].name, to: unit.stops[i].name, km, hours: hrs });
    }
  }

  const layer = L.geoJSON(geo, {
    style: {
      color: unit.color,
      weight: unit === activeUnit() ? 6 : 3,
      opacity: unit === activeUnit() ? 0.92 : 0.42,
      dashArray: isEstimate ? '10 8' : null,
    },
  }).addTo(map);

  const legEndsKm = [];
  let acc = 0;
  legs.forEach((l) => {
    acc += l.km;
    legEndsKm.push(acc);
  });

  unit.route = {
    geo,
    layer,
    distanceKm,
    baseHours,
    legs,
    legEndsKm,
    isEstimate,
    poly: buildPolylineCumulativeDistances(geo.coordinates),
  };

  placeTruckAtProgress(unit, 0);
  syncMapLayers();
  if (fitMap && unit === activeUnit()) {
    map.fitBounds(layer.getBounds(), { padding: [55, 55] });
  }
  renderAll();
  saveState();
}

function optimizeStopOrder(unit) {
  if (unit.stops.length < 3) return 0;
  const beforeKm = totalStraightDistance(unit.stops);

  // Keep Stop 1 as depot/origin, run nearest-neighbor + 2-opt on remaining stops
  const remaining = unit.stops.slice(1);
  const ordered = [unit.stops[0]];
  while (remaining.length) {
    const last = ordered[ordered.length - 1];
    let bestIdx = 0;
    let bestDist = Infinity;
    remaining.forEach((cand, idx) => {
      const d = haversineKm(last, cand);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = idx;
      }
    });
    ordered.push(remaining.splice(bestIdx, 1)[0]);
  }

  // 2-opt refinement keeping index 0 fixed
  let improved = true;
  while (improved) {
    improved = false;
    for (let i = 1; i < ordered.length - 1; i++) {
      for (let k = i + 1; k < ordered.length; k++) {
        const candidate = [
          ...ordered.slice(0, i),
          ...ordered.slice(i, k + 1).reverse(),
          ...ordered.slice(k + 1),
        ];
        if (totalStraightDistance(candidate) + 0.01 < totalStraightDistance(ordered)) {
          ordered.splice(0, ordered.length, ...candidate);
          improved = true;
        }
      }
    }
  }

  unit.stops = ordered;
  const afterKm = totalStraightDistance(unit.stops);
  return Math.max(0, Math.round((beforeKm - afterKm) * 1.25));
}

function totalStraightDistance(list) {
  let sum = 0;
  for (let i = 1; i < list.length; i++) {
    sum += haversineKm(list[i - 1], list[i]);
  }
  return sum;
}

function placeTruckAtProgress(unit, km) {
  if (!unit.route) return;
  unit.sim.progressKm = Math.max(0, Math.min(unit.route.distanceKm, km));
  const pos = interpolatePositionAtKm(unit.route, unit.sim.progressKm);
  if (!pos) return;

  if (!unit.sim.marker) {
    unit.sim.marker = L.marker([pos.lat, pos.lng], {
      icon: L.divIcon({
        className: '',
        html: `<div class="truck-pin"><span class="truck-emoji">🚚</span><span class="truck-tag" style="background:${unit.color}">${esc(unit.id)}</span></div>`,
        iconSize: [52, 42],
        iconAnchor: [26, 28],
      }),
      zIndexOffset: 500,
    }).addTo(map);
  } else {
    unit.sim.marker.setLatLng([pos.lat, pos.lng]);
  }

  const pct = Math.round((unit.sim.progressKm / Math.max(unit.route.distanceKm, 0.01)) * 100);
  unit.sim.marker.bindPopup(
    `<div class="pop"><b>${esc(unit.id)} · ${esc(VEHICLE_PROFILES[unit.vehicleType].label)}</b>Progress: ${pct}% (${Math.round(unit.sim.progressKm)} / ${Math.round(unit.route.distanceKm)} km)<br>Speed: ${Math.round(unit.sim.speedKmh)} km/h<br>Lat/Lng: ${pos.lat.toFixed(4)}, ${pos.lng.toFixed(4)}</div>`
  );
}

function startAnimationLoop() {
  if (animFrameId !== null) return;
  lastFrameTs = performance.now();
  const step = (ts) => {
    const dtSec = Math.min(0.2, (ts - lastFrameTs) / 1000);
    lastFrameTs = ts;
    const multiplier = Number($('sim-speed').value) || 80;
    let anyRunning = false;

    fleetUnits.forEach((unit) => {
      if (!unit.sim.running || !unit.route) return;
      anyRunning = true;
      const profile = VEHICLE_PROFILES[unit.vehicleType];
      // Slight realistic speed variation along highway
      const wave = 1 + 0.08 * Math.sin(ts / 900 + unit.sim.progressKm * 0.05);
      unit.sim.speedKmh = profile.avgSpeedKmh * wave;
      const deltaKm = (unit.sim.speedKmh / 3600) * dtSec * multiplier;
      const nextKm = unit.sim.progressKm + deltaKm;

      if (nextKm >= unit.route.distanceKm) {
        placeTruckAtProgress(unit, unit.route.distanceKm);
        unit.sim.running = false;
        unit.sim.completed = true;
        unit.sim.speedKmh = 0;
      } else {
        placeTruckAtProgress(unit, nextKm);
      }
    });

    updateHud();
    updateFleetTabsStatusOnly();

    if (anyRunning) {
      animFrameId = requestAnimationFrame(step);
    } else {
      animFrameId = null;
      updateSimButton();
    }
  };
  animFrameId = requestAnimationFrame(step);
}

function updateHud() {
  const unit = activeUnit();
  const hud = $('hud');
  if (!unit.route) {
    hud.classList.add('hidden');
    return;
  }
  hud.classList.remove('hidden');

  const metrics = computeVehicleMetrics(unit.route.distanceKm, unit.route.baseHours, unit.vehicleType);
  const pct = Math.min(100, (unit.sim.progressKm / Math.max(unit.route.distanceKm, 0.01)) * 100);
  const remKm = Math.max(0, unit.route.distanceKm - unit.sim.progressKm);
  const remHours = (remKm / Math.max(unit.route.distanceKm, 0.01)) * metrics.fleetHours;
  const usedUnits = unit.sim.progressKm * metrics.profile.consumptionPerKm;
  const usedCost = usedUnits * metrics.profile.costPerUnit;

  let nextStopName = unit.stops[unit.stops.length - 1]?.name || '—';
  for (let i = 0; i < unit.route.legEndsKm.length; i++) {
    if (unit.sim.progressKm < unit.route.legEndsKm[i]) {
      nextStopName = unit.route.legs[i].to;
      break;
    }
  }

  let statusText = 'Ready to dispatch';
  if (unit.sim.completed) statusText = 'Delivered · Route complete';
  else if (unit.sim.running) statusText = 'En route';
  else if (unit.sim.progressKm > 0) statusText = 'Paused en route';

  $('hud-unit').textContent = unit.id;
  $('hud-unit').style.background = unit.color;
  $('hud-unit').style.color = '#fff';
  $('hud-status').textContent = statusText;
  $('hud-speed').textContent = `${Math.round(unit.sim.speedKmh)} km/h`;
  $('hud-bar').style.width = `${pct.toFixed(1)}%`;
  $('hud-dist').textContent = `${Math.round(unit.sim.progressKm)} / ${Math.round(unit.route.distanceKm)} km`;
  $('hud-next').textContent = unit.sim.completed ? 'Arrived' : nextStopName;
  $('hud-eta').textContent = unit.sim.completed ? '0 m' : formatDuration(remHours);
  $('hud-cost').textContent = `${usedUnits.toFixed(0)} ${metrics.profile.unitLabel.split(' ')[0]} · ₹${Math.round(usedCost).toLocaleString('en-IN')}`;
}

function updateFleetTabsStatusOnly() {
  document.querySelectorAll('.fleet-tab').forEach((btn, idx) => {
    const unit = fleetUnits[idx];
    const sub = btn.querySelector('.tab-sub');
    if (!sub) return;
    if (unit.sim.running) {
      const pct = Math.round((unit.sim.progressKm / Math.max(unit.route?.distanceKm || 1, 1)) * 100);
      sub.textContent = `Moving · ${pct}%`;
    } else if (unit.sim.completed) {
      sub.textContent = 'Completed';
    } else if (unit.route) {
      sub.textContent = `${Math.round(unit.route.distanceKm)} km ready`;
    } else {
      sub.textContent = `${unit.stops.length} stops`;
    }
  });
}

function updateSimButton() {
  const unit = activeUnit();
  const btn = $('sim-toggle');
  if (unit.sim.running) {
    btn.textContent = '⏸ Pause';
  } else if (unit.sim.completed) {
    btn.textContent = '▶ Replay';
  } else if (unit.sim.progressKm > 0) {
    btn.textContent = '▶ Resume';
  } else {
    btn.textContent = '▶ Simulate';
  }
}

function renderFleetTabs() {
  $('fleet-tabs').innerHTML = fleetUnits
    .map(
      (u, idx) => `
      <button type="button" class="fleet-tab ${idx === activeUnitIdx ? 'active' : ''}" data-unit="${idx}">
        <span class="tab-id">${esc(u.id)} <span class="dot" style="background:${u.color}"></span></span>
        <span class="tab-sub"></span>
      </button>`
    )
    .join('');
  updateFleetTabsStatusOnly();
}

function renderStops() {
  const unit = activeUnit();
  if (!unit.stops.length) {
    $('stops').innerHTML =
      '<div class="stops-empty">Search cities above, pick a demo corridor, or tap anywhere on the map to add stops.</div>';
    return;
  }

  $('stops').innerHTML = unit.stops
    .map(
      (s, i) => `
      <div class="stop">
        <b style="background:${unit.color}">${i + 1}</b>
        <span>
          <strong>${esc(s.name)}</strong>
          <small>${s.lat.toFixed(3)}, ${s.lng.toFixed(3)}${typeof s.alt === 'number' ? ' · ' + Math.round(s.alt) + ' m' : ''}</small>
        </span>
        <div class="stop-actions">
          <button type="button" data-act="up" data-i="${i}" title="Move up" ${i === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" data-act="dn" data-i="${i}" title="Move down" ${i === unit.stops.length - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" data-act="rm" data-i="${i}" title="Remove stop">×</button>
        </div>
      </div>`
    )
    .join('');
}

function renderRouteInfo(extraBanner = '') {
  const unit = activeUnit();
  const r = unit.route;
  if (!r) {
    $('info').innerHTML = extraBanner ? `<div class="summary-card">${extraBanner}</div>` : '';
    return;
  }

  const { profile, fleetHours, fuelUnits, costInr, co2Kg } = computeVehicleMetrics(
    r.distanceKm,
    r.baseHours,
    unit.vehicleType
  );

  $('info').innerHTML = `
    <div class="summary-card">
      <div class="tot">${Math.round(r.distanceKm).toLocaleString('en-IN')} km · ${formatDuration(fleetHours)}</div>
      <div class="summary-metrics">
        <div><small>${esc(profile.unitLabel)}</small><strong>${fuelUnits.toFixed(1)}</strong></div>
        <div><small>Est. Fuel Cost</small><strong>₹${Math.round(costInr).toLocaleString('en-IN')}</strong></div>
        <div><small>Est. CO₂</small><strong>${Math.round(co2Kg)} kg</strong></div>
      </div>
      <span class="info-note">${
        extraBanner
          ? esc(extraBanner)
          : r.isEstimate
            ? 'Offline estimate (straight line × 1.25). Connect to internet for road geometry.'
            : `Calculated for ${esc(profile.label)} including toll &amp; halt buffers.`
      }</span>
      ${r.legs
        .map(
          (l) => `
          <div class="leg">
            <span>${esc(l.from)} → ${esc(l.to)}</span>
            <span>${Math.round(l.km)} km</span>
          </div>`
        )
        .join('')}
    </div>
  `;
}

function renderAll(extraBanner = '') {
  $('vehicle-type').value = activeUnit().vehicleType;
  renderFleetTabs();
  renderStops();
  renderRouteInfo(extraBanner);
  updateSimButton();
  updateHud();
}

function saveState() {
  try {
    const snapshot = {
      activeUnitIdx,
      units: fleetUnits.map((u) => ({
        vehicleType: u.vehicleType,
        stops: u.stops.map((s) => ({
          name: s.name,
          sub: s.sub,
          lat: s.lat,
          lng: s.lng,
          alt: s.alt ?? null,
        })),
      })),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota errors
  }
}

async function loadInitialState() {
  let restored = false;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed?.units) && parsed.units.length === fleetUnits.length) {
        activeUnitIdx = Math.min(fleetUnits.length - 1, Math.max(0, Number(parsed.activeUnitIdx) || 0));
        parsed.units.forEach((saved, idx) => {
          if (VEHICLE_PROFILES[saved.vehicleType]) {
            fleetUnits[idx].vehicleType = saved.vehicleType;
          }
          if (Array.isArray(saved.stops)) {
            fleetUnits[idx].stops = saved.stops.map((s) => ({ ...s, marker: null }));
          }
        });
        restored = fleetUnits.some((u) => u.stops.length > 0);
      }
    }
  } catch {
    restored = false;
  }

  if (!restored) {
    await applyPreset(fleetUnits[0], 'dm', true);
    await applyPreset(fleetUnits[1], 'south', false);
  } else {
    syncMapLayers();
    for (let i = 0; i < fleetUnits.length; i++) {
      if (fleetUnits[i].stops.length >= 2) {
        await buildRouteForUnit(fleetUnits[i], i === activeUnitIdx);
      }
    }
  }
  renderAll();
}

async function applyPreset(unit, key, fitMap = true) {
  const names = PRESETS[key];
  if (!names) return;
  invalidateUnitRoute(unit);
  unit.stops = names
    .map((name) => findLocalHubs(name)[0])
    .filter(Boolean)
    .map((hub) => ({ ...hub, marker: null }));
  syncMapLayers();
  await buildRouteForUnit(unit, fitMap);
  unit.stops.forEach((s) => hydrateElevation(s, s.marker));
}

function initControls() {
  $('vehicle-type').innerHTML = Object.entries(VEHICLE_PROFILES)
    .map(([key, p]) => `<option value="${key}">${esc(p.label)}</option>`)
    .join('');

  $('toggle-panel').onclick = () => {
    const panel = $('panel');
    panel.classList.toggle('collapsed');
    $('toggle-panel').textContent = panel.classList.contains('collapsed') ? '▸' : '▾';
  };

  $('fleet-tabs').onclick = (e) => {
    const tab = e.target.closest('[data-unit]');
    if (!tab) return;
    activeUnitIdx = Number(tab.dataset.unit);
    syncMapLayers();
    if (activeUnit().route?.layer) {
      map.fitBounds(activeUnit().route.layer.getBounds(), { padding: [55, 55] });
    }
    renderAll();
    saveState();
  };

  $('vehicle-type').onchange = () => {
    const unit = activeUnit();
    unit.vehicleType = $('vehicle-type').value;
    renderAll();
    saveState();
  };

  $('preset-select').onchange = async () => {
    const val = $('preset-select').value;
    if (!val) return;
    await applyPreset(activeUnit(), val, true);
    $('preset-select').value = '';
  };

  let searchTimer = null;
  $('q').oninput = () => {
    clearTimeout(searchTimer);
    const q = $('q').value.trim();
    if (q.length < 2) {
      $('sug').innerHTML = '';
      return;
    }
    const showSuggestions = (list) => {
      window._suggestions = list;
      $('sug').innerHTML = list
        .map((x, idx) => `<div data-idx="${idx}">${esc(x.name)}<br><small>${esc(x.sub)}</small></div>`)
        .join('');
    };
    showSuggestions(findLocalHubs(q));
    searchTimer = setTimeout(async () => {
      if (/\bto\b|;/i.test(q)) return;
      const remoteList = await fetchRemotePlaces(q);
      if ($('q').value.trim() !== q) return;
      const merged = findLocalHubs(q);
      remoteList.forEach((x) => {
        if (!merged.some((m) => m.name === x.name)) merged.push(x);
      });
      showSuggestions(merged);
    }, 400);
  };

  $('sug').onclick = (e) => {
    const row = e.target.closest('[data-idx]');
    if (!row) return;
    const picked = window._suggestions?.[Number(row.dataset.idx)];
    if (!picked) return;
    addStopToUnit(activeUnit(), picked);
    $('q').value = '';
    $('sug').innerHTML = '';
  };

  $('q').onkeydown = async (e) => {
    if (e.key !== 'Enter') return;
    const parts = $('q')
      .value.split(/;|\bto\b/i)
      .map((s) => s.trim())
      .filter(Boolean);
    if (!parts.length) return;
    for (const part of parts) {
      const hit = findLocalHubs(part)[0] || (await fetchRemotePlaces(part))[0];
      if (hit) addStopToUnit(activeUnit(), hit, { silent: true });
    }
    $('q').value = '';
    $('sug').innerHTML = '';
    $('q').blur();
    if (activeUnit().stops.length >= 2) {
      await buildRouteForUnit(activeUnit(), true);
    }
  };

  $('stops').onclick = (e) => {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const unit = activeUnit();
    const idx = Number(btn.dataset.i);
    const act = btn.dataset.act;

    if (act === 'rm') {
      unit.stops.splice(idx, 1);
    } else if (act === 'up' && idx > 0) {
      [unit.stops[idx - 1], unit.stops[idx]] = [unit.stops[idx], unit.stops[idx - 1]];
    } else if (act === 'dn' && idx < unit.stops.length - 1) {
      [unit.stops[idx], unit.stops[idx + 1]] = [unit.stops[idx + 1], unit.stops[idx]];
    } else {
      return;
    }

    invalidateUnitRoute(unit);
    syncMapLayers();
    renderAll();
    saveState();
  };

  $('go').onclick = () => buildRouteForUnit(activeUnit(), true);

  $('opt').onclick = async () => {
    const unit = activeUnit();
    if (unit.stops.length < 3) {
      renderAll('Add at least 3 stops to optimize stop sequence.');
      return;
    }
    const savedKm = optimizeStopOrder(unit);
    syncMapLayers();
    await buildRouteForUnit(unit, true);
    renderAll(
      savedKm > 0
        ? `Stop order optimized (saved ~${savedKm} km straight-line distance).`
        : 'Stop order is already optimal from origin.'
    );
  };

  $('clr').onclick = () => {
    const unit = activeUnit();
    unit.stops.forEach((s) => s.marker && map.removeLayer(s.marker));
    unit.stops = [];
    invalidateUnitRoute(unit);
    if (clickPin) {
      map.removeLayer(clickPin);
      clickPin = null;
    }
    renderAll();
    saveState();
  };

  $('sim-toggle').onclick = async () => {
    const unit = activeUnit();
    if (!unit.route) {
      if (unit.stops.length < 2) {
        renderAll('Add at least 2 stops or pick a demo corridor to simulate.');
        return;
      }
      await buildRouteForUnit(unit, true);
    }
    if (!unit.route) return;

    if (unit.sim.running) {
      unit.sim.running = false;
      unit.sim.speedKmh = 0;
    } else {
      if (unit.sim.completed || unit.sim.progressKm >= unit.route.distanceKm) {
        placeTruckAtProgress(unit, 0);
        unit.sim.completed = false;
      }
      unit.sim.running = true;
      startAnimationLoop();
    }
    updateSimButton();
    updateHud();
    updateFleetTabsStatusOnly();
  };

  $('sim-reset').onclick = () => {
    const unit = activeUnit();
    unit.sim.running = false;
    unit.sim.completed = false;
    unit.sim.speedKmh = 0;
    if (unit.route) {
      placeTruckAtProgress(unit, 0);
    }
    updateSimButton();
    updateHud();
    updateFleetTabsStatusOnly();
  };

  $('sat').onclick = () => {
    isSatellite = !isSatellite;
    if (isSatellite) {
      map.addLayer(satLayer);
      map.removeLayer(osmLayer);
      $('sat').textContent = 'Streets';
      $('sat').classList.add('active-toggle');
    } else {
      map.addLayer(osmLayer);
      map.removeLayer(satLayer);
      $('sat').textContent = 'Satellite';
      $('sat').classList.remove('active-toggle');
    }
  };

  $('trk').onclick = () => {
    if (gpsWatchId !== null) {
      navigator.geolocation.clearWatch(gpsWatchId);
      gpsWatchId = null;
      if (gpsMarker) {
        map.removeLayer(gpsMarker);
        gpsMarker = null;
      }
      $('trk').textContent = 'Track Real GPS';
      $('trk').classList.remove('active-toggle');
      return;
    }
    if (!navigator.geolocation) {
      renderAll('GPS geolocation is not available on this device.');
      return;
    }
    $('trk').textContent = 'Stop GPS';
    $('trk').classList.add('active-toggle');
    gpsWatchId = navigator.geolocation.watchPosition(
      (pos) => {
        const ll = [pos.coords.latitude, pos.coords.longitude];
        if (!gpsMarker) {
          gpsMarker = L.marker(ll, {
            icon: L.divIcon({
              className: '',
              html: '<div class="truck-pin"><span class="truck-emoji">📍</span><span class="truck-tag">LIVE GPS</span></div>',
              iconSize: [52, 42],
              iconAnchor: [26, 28],
            }),
          }).addTo(map);
          map.flyTo(ll, 12);
        } else {
          gpsMarker.setLatLng(ll);
        }
        gpsMarker.bindPopup(
          `<div class="pop"><b>Live Device GPS</b>Lat: ${ll[0].toFixed(5)}<br>Lng: ${ll[1].toFixed(5)}<br>Alt: ${pos.coords.altitude != null ? Math.round(pos.coords.altitude) + ' m' : 'n/a'}<br>Speed: ${pos.coords.speed != null ? Math.round(pos.coords.speed * 3.6) + ' km/h' : 'n/a'}</div>`
        );
      },
      () => {
        renderAll('Allow location access in browser/Android to track real GPS.');
      },
      { enableHighAccuracy: true, maximumAge: 2000 }
    );
  };

  function bindAddPinButton(marker, place) {
    const btn = marker.getPopup()?.getElement()?.querySelector('[data-add-pin]');
    if (btn) {
      btn.onclick = () => {
        map.removeLayer(marker);
        if (clickPin === marker) clickPin = null;
        addStopToUnit(activeUnit(), place);
      };
    }
  }

  map.on('click', async (e) => {
    const place = {
      name: `${e.latlng.lat.toFixed(3)}, ${e.latlng.lng.toFixed(3)}`,
      sub: 'Map Pin',
      lat: e.latlng.lat,
      lng: e.latlng.lng,
      alt: null,
    };
    if (clickPin) map.removeLayer(clickPin);
    const marker = L.marker(e.latlng).addTo(map).bindPopup(buildPopupHtml(place, true));
    clickPin = marker;

    marker.on('popupopen', () => bindAddPinButton(marker, place));
    marker.openPopup();

    place.alt = await fetchElevation(place.lat, place.lng);
    if (place.alt === null) place.alt = undefined;
    if (clickPin === marker) {
      marker.setPopupContent(buildPopupHtml(place, true));
      bindAddPinButton(marker, place);
    }
  });
}

initControls();
loadInitialState();
