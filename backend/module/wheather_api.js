
const api = async (lat, lon) => {
    try {
        lat = Number(lat);
        lon = Number(lon);

        if (
            !Number.isFinite(lat) ||
            !Number.isFinite(lon) ||
            lat < -90 || lat > 90 ||
            lon < -180 || lon > 180
        ) {
            throw new Error("Invalid latitude or longitude");
        }

        const params = new URLSearchParams({
            latitude: String(lat),
            longitude: String(lon),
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

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(
                `Open-Meteo HTTP Error: ${response.status}`
            );
        }

        const result = await response.json();

        if (result.error) {
            throw new Error(
                result.reason || "Open-Meteo API error"
            );
        }

        if (!result.current || !result.hourly) {
            throw new Error(
                "Weather API returned incomplete data"
            );
        }

        const current = result.current;

        const requiredValues = [
            current.temperature_2m,
            current.relative_humidity_2m,
            current.wind_speed_10m
        ];

        if (!requiredValues.every(Number.isFinite)) {
            throw new Error("Invalid current weather values");
        }

        if (
            !Array.isArray(result.hourly.time) ||
            !Array.isArray(result.hourly.rain) ||
            result.hourly.time.length !== result.hourly.rain.length
        ) {
            throw new Error("Invalid hourly rainfall response");
        }

        return result;

    } catch (error) {
        console.error("WEATHER API ERROR:", error.message);
        throw error;
    }
};

module.exports = api;
