
const CACHE_TTL = 15 * 60 * 1000; // 15 minutes

const weatherCache = new Map();
const pendingRequests = new Map();

const api = async (lat, lon) => {
    const latitude = Number(lat);
    const longitude = Number(lon);

    if (
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        latitude < -90 ||
        latitude > 90 ||
        longitude < -180 ||
        longitude > 180
    ) {
        throw new Error("Invalid latitude or longitude");
    }

    // Keep four decimal places for location-specific cache.
    const cacheKey =
        `${latitude.toFixed(4)},${longitude.toFixed(4)}`;

    // Return cached weather if still fresh.
    const cached = weatherCache.get(cacheKey);

    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
        console.log("WEATHER CACHE HIT:", cacheKey);
        return cached.data;
    }

    // Reuse an already-running request for the same location.
    if (pendingRequests.has(cacheKey)) {
        console.log("WEATHER REQUEST REUSED:", cacheKey);
        return pendingRequests.get(cacheKey);
    }

    const requestPromise = (async () => {
        const params = new URLSearchParams({
            latitude: String(latitude),
            longitude: String(longitude),
            current: "temperature_2m,relative_humidity_2m,wind_speed_10m",
            hourly: "rain",
            past_hours: "72",
            forecast_hours: "1",
            timezone: "UTC",
            wind_speed_unit: "kmh"
        });

        const url =
            `https://api.open-meteo.com/v1/forecast?${params}`;

        console.log("WEATHER API REQUEST:", cacheKey);

        const response = await fetch(url);

        const responseText = await response.text();

        let result;

        try {
            result = JSON.parse(responseText);
        } catch {
            throw new Error("Invalid JSON response from Open-Meteo");
        }

        if (!response.ok) {
            const reason =
                result?.reason || result?.message || response.statusText;

            throw new Error(
                `Open-Meteo HTTP Error: ${response.status} - ${reason}`
            );
        }

        if (result.error) {
            throw new Error(
                `Open-Meteo API Error: ${result.reason || "Unknown error"}`
            );
        }

        if (
            !result.current ||
            !result.hourly ||
            !Array.isArray(result.hourly.time) ||
            !Array.isArray(result.hourly.rain)
        ) {
            throw new Error("Incomplete weather response");
        }

        const values = [
            result.current.temperature_2m,
            result.current.relative_humidity_2m,
            result.current.wind_speed_10m
        ];

        if (!values.every(Number.isFinite)) {
            throw new Error("Invalid current weather values");
        }

        // Cache only successful responses.
        weatherCache.set(cacheKey, {
            timestamp: Date.now(),
            data: result
        });

        console.log("WEATHER CACHE SAVED:", cacheKey);

        return result;
    })();

    pendingRequests.set(cacheKey, requestPromise);

    try {
        return await requestPromise;
    } catch (error) {
        console.error("WEATHER API ERROR:", error.message);
        throw error;
    } finally {
        pendingRequests.delete(cacheKey);
    }
};

module.exports = api;
