
const CACHE_TTL = 15 * 60 * 1000; // 15 minutes
const DAILY_LIMIT_COOLDOWN = 24 * 60 * 60 * 1000; // 24 hours
const REQUEST_TIMEOUT = 15000; // 15 seconds

const weatherCache = new Map();
const pendingRequests = new Map();
const blockedLocations = new Map();

// =====================================
// WEATHER API
// =====================================

const api = async (lat, lon) => {

    const latitude = Number(lat);
    const longitude = Number(lon);

    // VALIDATE LOCATION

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

    // LOCATION CACHE KEY

    const cacheKey =
        `${latitude.toFixed(4)},${longitude.toFixed(4)}`;

    const now = Date.now();

    // =================================
    // CHECK SUCCESSFUL CACHE
    // =================================

    const cached = weatherCache.get(cacheKey);

    if (cached && now - cached.timestamp < CACHE_TTL) {

        console.log("WEATHER CACHE HIT:", cacheKey);

        return cached.data;
    }

    // =================================
    // CHECK DAILY API LIMIT COOLDOWN
    // =================================

    const blockedUntil = blockedLocations.get(cacheKey);

    if (blockedUntil && now < blockedUntil) {

        const remainingMinutes = Math.ceil(
            (blockedUntil - now) / 60000
        );

        // Do not silently use expired weather as current weather.
        throw new Error(
            `Open-Meteo daily limit reached. Try again later. Cooldown remaining: ${remainingMinutes} minutes`
        );
    }

    if (blockedUntil && now >= blockedUntil) {
        blockedLocations.delete(cacheKey);
    }

    // =================================
    // REUSE PENDING REQUEST
    // =================================

    if (pendingRequests.has(cacheKey)) {

        console.log("WEATHER REQUEST REUSED:", cacheKey);

        return pendingRequests.get(cacheKey);
    }

    // =================================
    // CREATE API REQUEST
    // =================================

    const requestPromise = (async () => {

        const params = new URLSearchParams({
            latitude: String(latitude),
            longitude: String(longitude),

            current:
                "temperature_2m,relative_humidity_2m,wind_speed_10m",

            hourly: "rain",

            past_hours: "72",
            forecast_hours: "1",

            timezone: "UTC",
            wind_speed_unit: "kmh"
        });

        const url =
            `https://api.open-meteo.com/v1/forecast?${params}`;

        console.log("WEATHER API REQUEST:", cacheKey);

        // TIMEOUT CONTROLLER

        const controller = new AbortController();

        const timeout = setTimeout(
            () => controller.abort(),
            REQUEST_TIMEOUT
        );

        try {

            const response = await fetch(url, {
                method: "GET",
                signal: controller.signal
            });

            const responseText = await response.text();

            let result;

            try {
                result = JSON.parse(responseText);
            } catch {
                throw new Error(
                    "Invalid JSON response from Open-Meteo"
                );
            }

            // =================================
            // HTTP ERROR HANDLING
            // =================================

            if (!response.ok) {

                const reason =
                    result?.reason ||
                    result?.message ||
                    response.statusText;

                if (response.status === 429) {

                    const isDailyLimit =
                        /daily.*limit|limit.*exceeded|try again tomorrow/i
                            .test(String(reason));

                    if (isDailyLimit) {

                        blockedLocations.set(
                            cacheKey,
                            Date.now() + DAILY_LIMIT_COOLDOWN
                        );

                        throw new Error(
                            "Open-Meteo daily API request limit exceeded. Weather requests paused for 24 hours."
                        );
                    }

                    throw new Error(
                        `Open-Meteo rate limit reached: ${reason}`
                    );
                }

                throw new Error(
                    `Open-Meteo HTTP Error: ${response.status} - ${reason}`
                );
            }

            // =================================
            // API ERROR HANDLING
            // =================================

            if (result.error) {

                throw new Error(
                    `Open-Meteo API Error: ${
                        result.reason || "Unknown error"
                    }`
                );
            }

            // =================================
            // RESPONSE VALIDATION
            // =================================

            if (
                !result.current ||
                !result.hourly ||
                !Array.isArray(result.hourly.time) ||
                !Array.isArray(result.hourly.rain) ||
                result.hourly.time.length !== result.hourly.rain.length
            ) {

                throw new Error(
                    "Incomplete weather response from Open-Meteo"
                );
            }

            const values = [
                result.current.temperature_2m,
                result.current.relative_humidity_2m,
                result.current.wind_speed_10m
            ];

            if (!values.every(Number.isFinite)) {

                throw new Error(
                    "Invalid current weather values"
                );
            }

            // =================================
            // SAVE SUCCESSFUL CACHE
            // =================================

            weatherCache.set(cacheKey, {
                timestamp: Date.now(),
                data: result
            });

            // Remove expired cache entries.
            for (const [key, value] of weatherCache.entries()) {

                if (
                    Date.now() - value.timestamp >
                    CACHE_TTL
                ) {
                    weatherCache.delete(key);
                }
            }

            console.log("WEATHER CACHE SAVED:", cacheKey);

            return result;

        } catch (error) {

            if (error.name === "AbortError") {
                throw new Error(
                    "Open-Meteo request timed out"
                );
            }

            console.error(
                "WEATHER API ERROR:",
                error.message
            );

            throw error;

        } finally {

            clearTimeout(timeout);
        }

    })();

    pendingRequests.set(cacheKey, requestPromise);

    try {

        return await requestPromise;

    } finally {

        pendingRequests.delete(cacheKey);
    }
};

// =====================================
// EXPORT
// =====================================

module.exports = api;
