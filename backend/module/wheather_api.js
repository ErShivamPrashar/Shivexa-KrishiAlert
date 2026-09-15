const api = async(lat,lon)=>{
    
    // console.log(lat=26.6500,lon=84.9167);
const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${lat}` +
    `&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,wind_speed_10m` +
    `&hourly=rain` +
    `&past_hours=72` +
    `&timezone=Asia/Kolkata` +
    `&wind_speed_unit=kmh`;

    const response = await fetch(url);
const data = await response.json();


    //    const res = await fetch(
    //   `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=77891931877afc0afee7478fb12d8500&units=metric`
    // );

    // const wheather = await res.json()
    return data
}

module.exports=api



// 🔴 High Risk

// Screen:

// 🐛 कीट का खतरा ज्यादा
// 🔊 सुनें

// Voice:

// "सावधान! आपकी धान की फसल में कीट लगने का खतरा ज्यादा है। आज ही खेत में जाकर पौधों की जाँच करें।"

// Yani farmer ko sirf डराना nahi hai, next action bhi batana hai.

// 🟡 Medium Risk

// Voice:

// "ध्यान दें! आपकी धान की फसल में कीट लगने का खतरा मध्यम है। अगले कुछ दिनों तक खेत की नियमित जाँच करते रहें।"

// Ismein emergency nahi hai, lekin monitoring karni hai.

// 🟢 Low Risk

// Voice:

// "अभी चिंता की बात नहीं है। आपकी धान की फसल में कीट का खतरा कम है। खेत की निगरानी करते रहें।"

// Farmer ko unnecessary tension nahi milegi.

// Disease ke liye

// Agar disease High hai:

// "सावधान! आपकी धान की फसल में रोग का खतरा ज्यादा है। खेत में पत्तियों और पौधों को ध्यान से देखें।"

// Agar Medium:

// "ध्यान दें! फसल में रोग का खतरा मध्यम है। खेत की नियमित जाँच करते रहें।"