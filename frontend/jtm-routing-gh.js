// jtm-routing-gh.js
// Frontend routing JTM via GraphHopper (proxy Cloudflare)

(() => {
  'use strict';

  const GH_PROXY_URL = 'https://jtm-routing-gh.fijarsatria07.workers.dev/'; // ganti sesuai URL Worker kamu

  /**
   * Panggil GraphHopper via Worker.
   * @param {string} mode  'driving' | 'motor' | 'walking'
   * @param {L.LatLng} startLL
   * @param {L.LatLng} destLL
   * @returns {Promise<Array<{coordinates: L.LatLng[], summary: {totalDistance:number,totalTime:number}}>>}
   */
  async function fetchGhRoutes(mode, startLL, destLL) {
    if (!startLL || !destLL) {
      throw new Error('Start dan destinasi tidak valid');
    }

    const body = {
      mode: mode || 'driving',
      // Worker mengharapkan [lat, lng]
      start: [startLL.lat, startLL.lng],
      end:   [destLL.lat, destLL.lng]
    };

    const res = await fetch(GH_PROXY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });

    if (!res.ok) {
      let msg = '';
      try {
        const err = await res.json();
        msg = err?.error?.message || err?.error || JSON.stringify(err);
      } catch {
        msg = await res.text().catch(() => '');
      }
      throw new Error(`GraphHopper proxy error ${res.status}: ${msg}`);
    }

    const json = await res.json();

    // GraphHopper: paths[0].points.coordinates = [[lon,lat], ...]
    const path = Array.isArray(json.paths) && json.paths.length > 0 ? json.paths[0] : null;
    if (!path) return [];

    const coords = path.points && Array.isArray(path.points.coordinates)
      ? path.points.coordinates
      : [];

    const distance = typeof path.distance === 'number' ? path.distance : 0;
    const timeMs   = typeof path.time === 'number' ? path.time : 0;
    const timeSeconds = timeMs / 1000;

    const latLngs = coords
      .map(([lon, lat]) =>
        (typeof L !== 'undefined' && L.latLng ? L.latLng(lat, lon) : { lat, lng: lon })
      )
      .filter(Boolean);

    return [
      {
        coordinates: latLngs,
        summary: {
          totalDistance: distance, // meter
          totalTime: timeSeconds   // detik
        }
      }
    ];
  }

  // Nama global baru, biar ga ke-ORS lagi
  window.JTM_GH_ROUTING = {
    fetchGhRoutes
  };
})();
