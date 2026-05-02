/**
 * 카카오 로컬(키워드 검색) + 카카오모빌리티 Directions로 거리·요금 추정.
 * REST 키: VITE_KAKAO_REST_API_KEY (카카오 개발자 콘솔)
 */

export function calculateFare(distanceM: number, isNight: boolean): number {
  const BASE_FARE = 4800;
  const BASE_DISTANCE = 2000;
  const PER_100WON_METER = 131;

  let fare = BASE_FARE;

  if (distanceM > BASE_DISTANCE) {
    const extraMeters = distanceM - BASE_DISTANCE;
    const extraFare = Math.ceil(extraMeters / PER_100WON_METER) * 100;
    fare += extraFare;
  }

  if (isNight) {
    fare = Math.round((fare * 1.2) / 10) * 10;
  }

  return Math.round(fare / 10) * 10;
}

/** 출발 시간 문자열(HH:mm)이 심야(00:00~04:00)인지 — 서울 택시 심야 할증 기준 */
export function isNightDeparture(departureTime: string): boolean {
  const parts = departureTime.trim().split(':');
  const h = Number(parts[0]);
  const m = Number(parts[1] ?? 0);
  if (Number.isNaN(h)) return false;
  const mins = h * 60 + (Number.isNaN(m) ? 0 : m);
  return mins >= 0 && mins <= 4 * 60;
}

function getLocalApiBase(): string {
  if (import.meta.env.DEV) return '/_kakao/dapi';
  return 'https://dapi.kakao.com';
}

function getNaviApiBase(): string {
  if (import.meta.env.DEV) return '/_kakao/navi';
  return 'https://apis-navi.kakaomobility.com';
}

function getRestKey(): string | undefined {
  const k = import.meta.env.VITE_KAKAO_REST_API_KEY;
  return typeof k === 'string' && k.trim() !== '' ? k.trim() : undefined;
}

function parseDirectionsDistanceDuration(data: unknown): { distance: number; duration: number } | null {
  if (!data || typeof data !== 'object') return null;
  const d = data as Record<string, unknown>;

  const trySummary = (summary: unknown): { distance: number; duration: number } | null => {
    if (!summary || typeof summary !== 'object') return null;
    const s = summary as Record<string, unknown>;
    const distance = Number(s.distance);
    const duration = Number(s.duration);
    if (!Number.isFinite(distance) || !Number.isFinite(duration)) return null;
    return { distance, duration };
  };

  const routes = d.routes;
  if (Array.isArray(routes) && routes[0] && typeof routes[0] === 'object') {
    const r0 = routes[0] as Record<string, unknown>;
    if (r0.summary) {
      const x = trySummary(r0.summary);
      if (x) return x;
    }
  }

  const route = d.route;
  if (route && typeof route === 'object') {
    const r = route as Record<string, unknown>;
    if (r.summary) {
      const x = trySummary(r.summary);
      if (x) return x;
    }
  }

  const result = d.result;
  if (result && typeof result === 'object') {
    const res = parseDirectionsDistanceDuration(result);
    if (res) return res;
  }

  return null;
}

async function keywordToLngLat(query: string, apiKey: string): Promise<{ lng: number; lat: number } | null> {
  const url = `${getLocalApiBase()}/v2/local/search/keyword.json?query=${encodeURIComponent(query.trim())}&size=1`;
  const res = await fetch(url, {
    headers: {
      Authorization: `KakaoAK ${apiKey}`,
    },
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { documents?: Array<{ x?: string; y?: string }> };
  const doc = data.documents?.[0];
  if (!doc?.x || !doc?.y) return null;
  const lng = Number(doc.x);
  const lat = Number(doc.y);
  if (!Number.isFinite(lng) || !Number.isFinite(lat)) return null;
  return { lng, lat };
}

async function fetchDirectionsDistance(
  originLng: number,
  originLat: number,
  destLng: number,
  destLat: number,
  apiKey: string,
): Promise<{ distance: number; duration: number } | null> {
  const origin = `${originLng},${originLat}`;
  const destination = `${destLng},${destLat}`;
  const qs = new URLSearchParams({
    origin,
    destination,
    priority: 'RECOMMEND',
  });
  const url = `${getNaviApiBase()}/v1/directions?${qs.toString()}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `KakaoAK ${apiKey}`,
      'Content-Type': 'application/json',
    },
  });
  if (!res.ok) return null;
  const data = await res.json();
  return parseDirectionsDistanceDuration(data);
}

export type FareEstimateResult =
  | {
      ok: true;
      totalFare: number;
      distanceM: number;
      durationSec: number;
      isNight: boolean;
    }
  | { ok: false };

export async function fetchEstimatedFare(params: {
  originQuery: string;
  destinationQuery: string;
  departureTime: string;
}): Promise<FareEstimateResult> {
  const apiKey = getRestKey();
  if (!apiKey) {
    return { ok: false };
  }

  try {
    const [from, to] = await Promise.all([
      keywordToLngLat(params.originQuery, apiKey),
      keywordToLngLat(params.destinationQuery, apiKey),
    ]);
    if (!from || !to) {
      return { ok: false };
    }

    const route = await fetchDirectionsDistance(from.lng, from.lat, to.lng, to.lat, apiKey);
    if (!route) {
      return { ok: false };
    }

    const isNight = isNightDeparture(params.departureTime);
    const totalFare = calculateFare(route.distance, isNight);

    return {
      ok: true,
      totalFare,
      distanceM: route.distance,
      durationSec: route.duration,
      isNight,
    };
  } catch {
    return { ok: false };
  }
}
