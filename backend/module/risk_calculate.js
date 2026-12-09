
const data = require("../data/gehu_bihar.json");
const weather = require("./wheather_api");

// =====================================
// WEATHER VALIDATION
// =====================================

const validateWeather = (api) => {
    if (!api || !api.current || !api.hourly) {
        throw new Error("Weather current/hourly data missing");
    }

    const values = [
        api.current.temperature_2m,
        api.current.relative_humidity_2m,
        api.current.wind_speed_10m
    ];

    if (!values.every(Number.isFinite)) {
        throw new Error("Invalid weather values");
    }

    if (
        !Array.isArray(api.hourly.time) ||
        !Array.isArray(api.hourly.rain) ||
        api.hourly.time.length !== api.hourly.rain.length
    ) {
        throw new Error("Invalid hourly rainfall data");
    }
};

// =====================================
// PARSE WEATHER TIME
// =====================================

const parseWeatherTime = (value) => {
    if (typeof value !== "string") return NaN;

    const hasTimezone =
        /Z$|[+-]\d{2}:\d{2}$/.test(value);

    return Date.parse(
        hasTimezone ? value : `${value}Z`
    );
};

// =====================================
// LAST 72 HOURS RAINFALL
// =====================================

const calculateLast72Rainfall = (hourly) => {
    const now = Date.now();
    const start = now - 72 * 60 * 60 * 1000;

    let totalRain = 0;
    let validHours = 0;

    for (let i = 0; i < hourly.time.length; i++) {
        const time = parseWeatherTime(hourly.time[i]);
        const rain = hourly.rain[i];

        if (
            Number.isFinite(time) &&
            time >= start &&
            time <= now &&
            Number.isFinite(rain) &&
            rain >= 0
        ) {
            totalRain += rain;
            validHours++;
        }
    }

    if (validHours < 60) {
        throw new Error(
            `Insufficient rainfall history: only ${validHours} valid hours found`
        );
    }

    return Number(totalRain.toFixed(1));
};

// =====================================
// FACTOR CALCULATION
// =====================================

const calculateFactor = (actual, min, max, weight) => {
    if (
        !Number.isFinite(actual) ||
        !Number.isFinite(min) ||
        !Number.isFinite(max) ||
        !Number.isFinite(weight) ||
        max <= min ||
        weight < 0
    ) {
        return 0;
    }

    if (actual < min || actual > max) {
        return 0;
    }

    const percentage =
        ((actual - min) / (max - min)) * 100;

    return percentage * weight;
};

// =====================================
// SINGLE RISK CALCULATION
// =====================================

const real_risk1 = (value, api, item, last72Rain) => {

    const temp = api.current.temperature_2m;
    const humidity = api.current.relative_humidity_2m;
    const wind = api.current.wind_speed_10m;

    // Existing crop-stage assumption
    const cropStage = 20;

    const conditions = value.weather_conditions;
    const weights = value.weightage;

    if (!conditions || !weights) {
        throw new Error(
            `Weather conditions or weightage missing: ${value.name}`
        );
    }

    // WEATHER LIMITS

    const minTemp = Number(conditions.temperature_c?.minimum);
    const maxTemp = Number(conditions.temperature_c?.maximum);

    const minHum = Number(conditions.humidity_percent?.minimum);
    const maxHum = Number(conditions.humidity_percent?.maximum);

    const minStage = Number(value.affected_stage_days?.start_day);
    const maxStage = Number(value.affected_stage_days?.end_day);

    const maxWind = Number(conditions.wind_speed_kmh?.maximum);

    // Rainfall threshold is OPTIONAL
    const rawRainfallLimit =
        conditions.rainfall?.last_72_hours_min_mm;

    const hasRainfallLimit =
        rawRainfallLimit !== undefined &&
        rawRainfallLimit !== null &&
        rawRainfallLimit !== "";

    const rainfallLimit = hasRainfallLimit
        ? Number(rawRainfallLimit)
        : null;

    // WEIGHTS

    const weightTemp = Number(weights.temperature);
    const weightHum = Number(weights.humidity);
    const weightStage = Number(weights.crop_stage);
    const weightWind = Number(weights.wind_speed);
    const weightRain = Number(weights.rainfall);

    const baseWeights = [
        weightTemp,
        weightHum,
        weightStage,
        weightWind
    ];

    if (
        !baseWeights.every(
            weight => Number.isFinite(weight) && weight >= 0
        )
    ) {
        throw new Error(`Invalid weightage: ${value.name}`);
    }

    if (
        !Number.isFinite(weightRain) ||
        weightRain < 0
    ) {
        throw new Error(`Invalid rainfall weightage: ${value.name}`);
    }

    if (
        !baseWeights.some(weight => weight > 0) &&
        !(hasRainfallLimit && weightRain > 0)
    ) {
        throw new Error(`All weightages are zero: ${value.name}`);
    }

    // VALIDATE WEATHER LIMITS

    if (
        ![
            minTemp,
            maxTemp,
            minHum,
            maxHum,
            minStage,
            maxStage,
            maxWind
        ].every(Number.isFinite) ||
        maxTemp <= minTemp ||
        maxHum <= minHum ||
        maxStage <= minStage ||
        maxWind <= 0
    ) {
        throw new Error(
            `Invalid weather limits: ${value.name}`
        );
    }

    if (
        hasRainfallLimit &&
        (!Number.isFinite(rainfallLimit) || rainfallLimit < 0)
    ) {
        throw new Error(
            `Invalid rainfall limit: ${value.name}`
        );
    }

    // =================================
    // AVAILABLE FACTORS
    // =================================

    const tempAvailable =
        temp >= minTemp && temp <= maxTemp;

    const humAvailable =
        humidity >= minHum && humidity <= maxHum;

    const stageAvailable =
        cropStage >= minStage && cropStage <= maxStage;

    const windAvailable =
        wind >= 0 && wind <= maxWind;

    const rainAvailable =
        hasRainfallLimit &&
        last72Rain >= rainfallLimit;

    // =================================
    // FACTOR SCORES
    // =================================

    const tempFactor = tempAvailable
        ? calculateFactor(
            temp, minTemp, maxTemp, weightTemp
        )
        : 0;

    const humFactor = humAvailable
        ? calculateFactor(
            humidity, minHum, maxHum, weightHum
        )
        : 0;

    const stageFactor = stageAvailable
        ? calculateFactor(
            cropStage, minStage, maxStage, weightStage
        )
        : 0;

    const windFactor = windAvailable
        ? calculateFactor(
            wind, 0, maxWind, weightWind
        )
        : 0;

    const rainFactor =
        rainAvailable ? 100 * weightRain : 0;

    // =================================
    // TOTAL ACTIVE WEIGHT
    // =================================

    const activeWeights = [
        weightTemp,
        weightHum,
        weightStage,
        weightWind
    ];

    // Include rainfall only when its threshold exists.
    if (hasRainfallLimit) {
        activeWeights.push(weightRain);
    }

    const totalWeight = activeWeights.reduce(
        (sum, weight) => sum + weight,
        0
    );

    if (totalWeight <= 0) {
        throw new Error(
            `No active weightage available: ${value.name}`
        );
    }

    // =================================
    // FINAL RISK SCORE
    // =================================

    const riskScore =
        tempFactor +
        humFactor +
        stageFactor +
        windFactor +
        (hasRainfallLimit ? rainFactor : 0);

    const finalScore = Math.max(
        0,
        Math.min(
            100,
            Math.round(riskScore / totalWeight)
        )
    );

    // =================================
    // RISK LEVEL
    // =================================

    let riskLevel;

    if (finalScore >= 70) {
        riskLevel = "High";
    } else if (finalScore >= 40) {
        riskLevel = "Medium";
    } else {
        riskLevel = "Low";
    }

    // =================================
    // FARMER VOICE MESSAGE
    // =================================

    const cropName = "गेहूं की फसल";

    let voiceMessage = "";

    if (item === "pest") {

        if (riskLevel === "High") {
            voiceMessage =
                `सावधान! आपकी ${cropName} में कीट लगने का खतरा ज्यादा है। आज ही खेत में जाकर पौधों की जाँच करें।`;
        } else if (riskLevel === "Medium") {
            voiceMessage =
                `ध्यान दें! आपकी ${cropName} में कीट लगने का खतरा मध्यम है। अगले कुछ दिनों तक खेत की नियमित जाँच करते रहें।`;
        } else {
            voiceMessage =
                `अभी चिंता की बात नहीं है। आपकी ${cropName} में कीट का खतरा कम है। खेत की निगरानी करते रहें।`;
        }

    } else {

        if (riskLevel === "High") {
            voiceMessage =
                `सावधान! आपकी ${cropName} में रोग का खतरा ज्यादा है। खेत में पत्तियों और पौधों को ध्यान से देखें।`;
        } else if (riskLevel === "Medium") {
            voiceMessage =
                `ध्यान दें! आपकी ${cropName} में रोग का खतरा मध्यम है। खेत की नियमित जाँच करते रहें।`;
        } else {
            voiceMessage =
                `अभी चिंता की बात नहीं है। आपकी ${cropName} में रोग का खतरा कम है। खेत की निगरानी करते रहें।`;
        }
    }

    // =================================
    // RESULT
    // =================================

  

    return {
        id: item,

        name_hi: value.name,
        name_scientific: value.scientific_name,

        riskLevel,
        riskScore: finalScore,

        // Configured active weight total, not calibrated confidence.
        confidence: Math.round(totalWeight),

        symptoms: value.symptoms,
        solution: value.organic_solution,
        action: value.actions,
        monitoring: value.monitoring,

        voiceMessage,

        temp: Math.round(temp),
        humidity,
        cropStage,
        wind: Math.round(wind),

        rainfall_72_hrs: last72Rain
    };
};

// =====================================
// GENERATE ALL RISKS
// =====================================

const risk_generate = async (lat, lon) => {

    const api = await weather(lat, lon);

    validateWeather(api);

    const last72Rain =
        calculateLast72Rainfall(api.hourly);

    const risk_data = [];

    if (
        !Array.isArray(data.pests) ||
        !Array.isArray(data.diseases)
    ) {
        throw new Error("Invalid wheat crop JSON data");
    }

    // PESTS

    for (const pest of data.pests) {
        risk_data.push(
            real_risk1(pest, api, "pest", last72Rain)
        );
    }

    // DISEASES

    for (const disease of data.diseases) {
        risk_data.push(
            real_risk1(disease, api, "disease", last72Rain)
        );
    }

    // HIGHEST RISK FIRST

    risk_data.sort(
        (a, b) => b.riskScore - a.riskScore
    );

    

    return risk_data;
};

// =====================================
// MAIN FUNCTION
// =====================================

const risk_calculate = async (lat, lon) => {
    try {
        return await risk_generate(lat, lon);
    } catch (error) {
        console.error(
            "RISK CALCULATION ERROR:",
            error.message
        );

        throw error;
    }
};

// =====================================
// EXPORT
// =====================================

module.exports = {
    risk_calculate
};
