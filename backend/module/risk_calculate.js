const data = require("../data/dhan_bihar.json");
const weather = require("./wheather_api");


// ===============================
// SINGLE RISK CALCULATION
// ===============================
const real_risk1 = (value, api,item) => {
// console.log(api);

    // let score = 0
    let riskLevel = null

    const temp = api.current.temperature_2m;

const humidity =
    api.current.relative_humidity_2m;

const wind =
    api.current.wind_speed_10m;


const now = new Date();

const start = new Date(
    now.getTime() - 72 * 60 * 60 * 1000
);

let last72Rain = 0;
let count = 0;

for (let i = 0; i < api.hourly.time.length; i++) {

    const time = new Date(api.hourly.time[i]);

    if (time >= start && time <= now) {
        last72Rain += api.hourly.rain[i] || 0;
        count++;
    }
}

last72Rain = Number(last72Rain.toFixed(1));

// console.log("Selected hours:", count);
// console.log("Last 72h rain:", last72Rain);

    // const temp = api.main.temp;
    // const humidity = api.main.humidity;
    // const wind = Math.round(api.wind.speed*3.6);
    const cropStage = 80;

// console.log(wind);

    // -------------------------------
    // LIMITS
    // -------------------------------

      
    const maxTemp = value.weather_conditions.temperature_c.maximum;
    const minTemp = value.weather_conditions.temperature_c.minimum;

    const maxHum = value.weather_conditions.humidity_percent.maximum;
    const minHum = value.weather_conditions.humidity_percent.minimum;

    const maxStage = value.affected_stage_days.end_day;
    const minStage = value.affected_stage_days.start_day;
//    console.log(maxTemp);

  const maxWind = value.weather_conditions.wind_speed_kmh.maximum;
    const minWind = 0;

  const rainfall = value.weather_conditions.rainfall.last_72_hours_min_mm;



  
    // console.log(maxWind+"kmh")
    // -------------------------------
    // AVAILABILITY
    // -------------------------------

    let tempAvailable = 0;
    let humAvailable = 0;
    let stageAvailable = 0;
    let windAvailable = 0;
    let rainAvailable = 0;


    if (temp <= maxTemp && temp >= minTemp) {
        // score += value.weightage.temperature * 100;
        tempAvailable = 1;
    }


    if (humidity <= maxHum && humidity >= minHum) {
        // score += value.weightage.humidity * 100;
        humAvailable = 1;
    }


    if (cropStage <= maxStage && cropStage >= minStage) {
        // score += value.weightage.crop_stage * 100;
        stageAvailable = 1;
    }

     if (wind <= maxWind && wind >= minWind) {
        // score += value.weightage.wind_speed * 100;
        windAvailable = 1;
    }

      if (last72Rain>=rainfall) {
        // score += value.weightage.wind_speed * 100;
rainAvailable    }
// console.log("socre" + score)

    // -------------------------------
    // FACTOR SCORE
    // -------------------------------

    const tempFactor =
        tempAvailable *
        (((temp - minTemp) / (maxTemp - minTemp)) * 100) *
        value.weightage.temperature;


    const humFactor =
        humAvailable *
        (((humidity - minHum) / (maxHum - minHum)) * 100) *
        value.weightage.humidity;


    const stageFactor =
        stageAvailable *
        (((cropStage - minStage) / (maxStage - minStage)) * 100) *
        value.weightage.crop_stage;

    const windFactor =
        windAvailable *
        (((wind - minWind) / (maxWind - minWind)) * 100) *
        value.weightage.wind_speed;

            const rainFactor =
        rainAvailable *value.weightage.rainfall;

        // console.log(rainFactor+" realdata");
        
    // -------------------------------
    // TOTAL WEIGHT
    // -------------------------------

    const totalWeight = value.weightage.temperature +
        value.weightage.humidity +
        value.weightage.crop_stage+
        value.weightage.wind_speed+
        value.weightage.rainfall;


    // -------------------------------
    // RISK SCORE
    // -------------------------------

    const riskScore =
        tempFactor +
        humFactor +
        stageFactor+
        windFactor+
        rainFactor;

        // console.log(riskScore);
        // console.log(totalWeight);
        
const finalScore =
    Math.round((riskScore / totalWeight));

        console.log(finalScore);

    // -------------------------------
    // CONFIDENCE
    // -------------------------------

    const confidence =
        Math.round(totalWeight);


   

    if (finalScore >= 70) {

        riskLevel = "High";

    } else if (finalScore >= 40) {

        riskLevel = "Medium";

    } else {

        riskLevel = "Low";

    }



    return {
        id: item,
        name_hi: value.name,

        name_scientific: value.scientific_name,

        riskLevel: riskLevel,

        riskScore: finalScore,

        confidence: confidence,

        symptoms: value.symptoms,

        solution: value.organic_solution,
        action:value.actions,
        monitoring: value.monitoring,
        temp:Math.round(temp),
        humidity:humidity,
        cropStage:cropStage,
        wind:Math.round(wind),
        rainfall_72_hrs:Math.round(last72Rain)
        // cloud:api.clouds.all,
        // city:api.name

    };
};





const risk_generate = async (lat,lon) => {

    // Get weather
    const api = await weather(lat,lon);


    // Store all risk results
    const risk_data = [];


    // Calculate every pest
    for (const pest of data.pests) {

        const result = real_risk1(pest, api,"pest");

        risk_data.push(result);

    }

     for (const disease of data.diseases) {

        const result = real_risk1(disease, api,"disease");

        risk_data.push(result);

    }


    // Highest risk first
    risk_data.sort(
        (a, b) => b.riskScore - a.riskScore
    );


    return risk_data;
};



// ===============================
// MAIN FUNCTION
// ===============================

const risk_calculate = async (lat,lon) => {

    const risks = await risk_generate(lat,lon);

    return risks;

};



// ===============================
// EXPORT
// ===============================

module.exports = {
    risk_calculate
};