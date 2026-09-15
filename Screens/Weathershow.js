// WeatherInfoScreen.js

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";

const hourlyData = [
  { time: "अब", temp: "32°", humidity: "68%", wind: "12", icon: "⛅" },
  { time: "11 AM", temp: "33°", humidity: "60%", wind: "14", icon: "⛅" },
  { time: "12 PM", temp: "34°", humidity: "55%", wind: "16", icon: "☀️" },
  { time: "1 PM", temp: "34°", humidity: "50%", wind: "18", icon: "☀️" },
  { time: "2 PM", temp: "33°", humidity: "45%", wind: "18", icon: "⛅" },
  { time: "3 PM", temp: "30°", humidity: "60%", wind: "16", icon: "🌧️" },
  { time: "4 PM", temp: "28°", humidity: "65%", wind: "14", icon: "🌧️" },
];

const forecastData = [
  {
    day: "आज",
    date: "15 नवंबर",
    icon: "⛅",
    temp: "34°",
    rain: "10 mm",
    status: "कम बारिश",
    bg: "#E8F5E9",
    color: "#2E7D32",
  },
  {
    day: "कल",
    date: "16 नवंबर",
    icon: "🌧️",
    temp: "33°",
    rain: "15 mm",
    status: "बारिश संभव",
    bg: "#FFF4D6",
    color: "#B77900",
  },
  {
    day: "रविवार",
    date: "17 नवंबर",
    icon: "☀️",
    temp: "32°",
    rain: "5 mm",
    status: "कम बारिश",
    bg: "#E8F5E9",
    color: "#2E7D32",
  },
  {
    day: "सोमवार",
    date: "18 नवंबर",
    icon: "☀️",
    temp: "31°",
    rain: "0 mm",
    status: "मौसम साफ",
    bg: "#E8F5E9",
    color: "#2E7D32",
  },
  {
    day: "मंगलवार",
    date: "19 नवंबर",
    icon: "⛅",
    temp: "30°",
    rain: "2 mm",
    status: "कम बारिश",
    bg: "#E8F5E9",
    color: "#2E7D32",
  },
];

const WeatherInfoScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#F7F8F5"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* ================= TOP ================= */}

        <View style={styles.topBar}>

          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.navigate("Home")}
          >
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>

          <View style={styles.topTitleBox}>
            <Text style={styles.topTitle}>मौसम</Text>

            <View style={styles.locationRow}>
              <Text style={styles.locationDot}>●</Text>

              <Text style={styles.location}>
                सीकर, राजस्थान
              </Text>
            </View>
          </View>

          <TouchableOpacity style={styles.refreshBtn}>
            <Text style={styles.refreshIcon}>↻</Text>
          </TouchableOpacity>

        </View>


        {/* ================= DATE STRIP ================= */}

        <View style={styles.dateStrip}>

          <View>
            <Text style={styles.dateMain}>
              आज का मौसम
            </Text>

            <Text style={styles.dateSmall}>
              शुक्रवार, 15 नवंबर 2024
            </Text>
          </View>

          <View style={styles.liveBox}>
            <View style={styles.liveDot} />

            <Text style={styles.liveText}>
              LIVE
            </Text>
          </View>

        </View>


        {/* ================= HERO WEATHER ================= */}

        <View style={styles.heroWeather}>

          <View style={styles.heroTop}>

            <View>
              <Text style={styles.heroSmall}>
                अभी का तापमान
              </Text>

              <View style={styles.temperatureRow}>
                <Text style={styles.heroTemp}>
                  32
                </Text>

                <Text style={styles.degree}>
                  °C
                </Text>
              </View>

              <Text style={styles.condition}>
                आंशिक बादल
              </Text>
            </View>

            <View style={styles.heroIconCircle}>
              <Text style={styles.heroIcon}>
                ⛅
              </Text>
            </View>

          </View>


          <View style={styles.heroDivider} />


          <View style={styles.heroBottom}>

            <View>
              <Text style={styles.heroBottomLabel}>
                आज
              </Text>

              <Text style={styles.heroBottomValue}>
                34° / 21°
              </Text>
            </View>

            <View>
              <Text style={styles.heroBottomLabel}>
                बारिश
              </Text>

              <Text style={styles.heroBottomValue}>
                10 mm
              </Text>
            </View>

            <View>
              <Text style={styles.heroBottomLabel}>
                नमी
              </Text>

              <Text style={styles.heroBottomValue}>
                68%
              </Text>
            </View>

          </View>

        </View>


        {/* ================= FARMER WEATHER SUMMARY ================= */}

        <View style={styles.summaryCard}>

          <View style={styles.summaryIcon}>
            <Text>🌾</Text>
          </View>

          <View style={styles.summaryContent}>

            <Text style={styles.summaryTitle}>
              आज खेती के लिए मौसम
            </Text>

            <Text style={styles.summaryText}>
              मौसम सामान्य है। नमी अधिक रहने के कारण
              फसल पर नजर रखना बेहतर रहेगा।
            </Text>

          </View>

        </View>


        {/* ================= IMPORTANT DATA ================= */}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            जरूरी जानकारी
          </Text>

          <Text style={styles.sectionHint}>
            अभी
          </Text>
        </View>


        <View style={styles.statsCard}>

          <WeatherStat
            icon="💧"
            value="68%"
            label="नमी"
          />

          <WeatherStat
            icon="🌧️"
            value="10 mm"
            label="आज बारिश"
          />

          <WeatherStat
            icon="🌬️"
            value="12"
            unit="km/h"
            label="हवा"
          />

          <WeatherStat
            icon="🌡️"
            value="34°"
            label="अधिकतम"
          />

        </View>


        {/* ================= HOURLY ================= */}

        <View style={styles.sectionHeader}>

          <View>
            <Text style={styles.sectionTitle}>
              आज का मौसम
            </Text>

            <Text style={styles.sectionSub}>
              अगले कुछ घंटों में बदलाव
            </Text>
          </View>

          <Text style={styles.scrollHint}>
            ← देखें
          </Text>

        </View>


        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.hourlyScroll}
        >

          {hourlyData.map((item, index) => (

            <View
              key={index}
              style={[
                styles.hourItem,
                index === 0 && styles.currentHour,
              ]}
            >

              {index === 0 && (
                <View style={styles.nowPill}>
                  <Text style={styles.nowPillText}>
                    अभी
                  </Text>
                </View>
              )}

              <Text
                style={[
                  styles.hourTime,
                  index === 0 && styles.currentHourText,
                ]}
              >
                {item.time}
              </Text>

              <Text style={styles.hourIcon}>
                {item.icon}
              </Text>

              <Text style={styles.hourTemp}>
                {item.temp}
              </Text>

              <View style={styles.hourInfo}>
                <Text style={styles.hourInfoIcon}>
                  💧
                </Text>

                <Text style={styles.hourInfoText}>
                  {item.humidity}
                </Text>
              </View>

              <View style={styles.hourInfo}>
                <Text style={styles.hourInfoIcon}>
                  🌬
                </Text>

                <Text style={styles.hourInfoText}>
                  {item.wind} km/h
                </Text>
              </View>

            </View>

          ))}

        </ScrollView>


        {/* ================= 5 DAY ================= */}

        <View style={styles.sectionHeader}>

          <View>
            <Text style={styles.sectionTitle}>
              अगले 5 दिन
            </Text>

            <Text style={styles.sectionSub}>
              बारिश और तापमान का अनुमान
            </Text>
          </View>

        </View>


        <View style={styles.forecastBox}>

          {forecastData.map((item, index) => (

            <View
              key={index}
              style={[
                styles.forecastItem,
                index === forecastData.length - 1 &&
                  styles.lastForecast,
              ]}
            >

              <View style={styles.forecastDay}>
                <Text style={styles.forecastDayText}>
                  {item.day}
                </Text>

                <Text style={styles.forecastDate}>
                  {item.date}
                </Text>
              </View>


              <View style={styles.forecastWeatherIcon}>
                <Text style={styles.forecastIcon}>
                  {item.icon}
                </Text>
              </View>


              <View style={styles.forecastTempBox}>
                <Text style={styles.forecastTemp}>
                  {item.temp}
                </Text>

                <Text style={styles.forecastTempLabel}>
                  तापमान
                </Text>
              </View>


              <View style={styles.rainBox}>
                <Text style={styles.rainIcon}>
                  💧
                </Text>

                <Text style={styles.rainText}>
                  {item.rain}
                </Text>
              </View>


              <View
                style={[
                  styles.statusBox,
                  { backgroundColor: item.bg },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    { color: item.color },
                  ]}
                >
                  {item.status}
                </Text>
              </View>

            </View>

          ))}

        </View>


        {/* ================= FARMER ADVICE ================= */}

        <View style={styles.adviceCard}>

          <View style={styles.adviceHeader}>

            <View style={styles.adviceIconBox}>
              <Text style={styles.adviceIcon}>
                🌱
              </Text>
            </View>

            <View style={styles.adviceTitleBox}>

              <Text style={styles.adviceTitle}>
                किसान सलाह
              </Text>

              <Text style={styles.adviceSub}>
                मौसम के आधार पर
              </Text>

            </View>

            <View style={styles.importantBadge}>
              <Text style={styles.importantText}>
                ध्यान दें
              </Text>
            </View>

          </View>


          <View style={styles.adviceBody}>

            <View style={styles.advicePoint}>
              <View style={styles.point} />

              <Text style={styles.pointText}>
                नमी अधिक रहने से फफूंद का खतरा बढ़ सकता है।
              </Text>
            </View>

            <View style={styles.advicePoint}>
              <View style={styles.point} />

              <Text style={styles.pointText}>
                खेत में पानी जमा न होने दें और फसल की निगरानी रखें।
              </Text>
            </View>

          </View>


          <TouchableOpacity
            style={styles.adviceButton}
          >
            <Text style={styles.adviceButtonText}>
              फसल की सलाह देखें
            </Text>

            <Text style={styles.adviceArrow}>
              →
            </Text>
          </TouchableOpacity>

        </View>


        <View style={{ height: 20 }} />

      </ScrollView>


      {/* ================= COMMON FOOTER ================= */}

      <View style={styles.bottomNavContainer}>

        <View style={styles.bottomNav}>

          <TouchableOpacity
            onPress={() => navigation.navigate("Home")}
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>⌂</Text>
            <Text style={styles.navText}>होम</Text>
          </TouchableOpacity>


          <TouchableOpacity
            onPress={() => navigation.navigate("Samuday")}
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>♟</Text>
            <Text style={styles.navText}>समुदाय</Text>
          </TouchableOpacity>


          <TouchableOpacity
            onPress={() => navigation.navigate("Report")}
            style={styles.reportNavButton}
          >
            <Text style={styles.reportNavIcon}>⚘</Text>

            <Text style={styles.reportNavText}>
              रिपोर्ट
            </Text>
          </TouchableOpacity>


          <TouchableOpacity
            onPress={() => navigation.navigate("History")}
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>⎘</Text>
            <Text style={styles.navText}>इतिहास</Text>
          </TouchableOpacity>


          <TouchableOpacity
            onPress={() => navigation.navigate("Profile")}
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>☻</Text>
            <Text style={styles.navText}>प्रोफ़ाइल</Text>
          </TouchableOpacity>

        </View>

      </View>

    </SafeAreaView>
  );
};


/* =========================================================
   COMPONENT
========================================================= */

const WeatherStat = ({
  icon,
  value,
  unit,
  label,
}) => {
  return (
    <View style={styles.statItem}>

      <View style={styles.statIconBox}>
        <Text style={styles.statIcon}>
          {icon}
        </Text>
      </View>

      <Text style={styles.statValue}>
        {value}

        {unit && (
          <Text style={styles.statUnit}>
            {" "}{unit}
          </Text>
        )}
      </Text>

      <Text style={styles.statLabel}>
        {label}
      </Text>

    </View>
  );
};


/* =========================================================
   STYLES
========================================================= */

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F7F8F5",
  },

  scrollContent: {
    paddingTop: 12,
  },


  /* ================= TOP BAR ================= */

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    marginBottom: 15,
  },

  backBtn: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  backIcon: {
    fontSize: 35,
    color: "#183D24",
    marginTop: -4,
  },

  topTitleBox: {
    flex: 1,
    marginLeft: 12,
  },

  topTitle: {
    fontSize: 23,
    fontWeight: "900",
    color: "#183D24",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 3,
  },

  locationDot: {
    color: "#319043",
    fontSize: 8,
    marginRight: 5,
  },

  location: {
    color: "#647069",
    fontSize: 11,
    fontWeight: "600",
  },

  refreshBtn: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  refreshIcon: {
    color: "#287D38",
    fontSize: 25,
    fontWeight: "700",
  },


  /* ================= DATE ================= */

  dateStrip: {
    marginHorizontal: 18,
    marginBottom: 13,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  dateMain: {
    fontSize: 13,
    fontWeight: "900",
    color: "#2B4031",
  },

  dateSmall: {
    fontSize: 9,
    color: "#929A94",
    marginTop: 3,
  },

  liveBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EAF5E8",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 10,
  },

  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#39A448",
    marginRight: 5,
  },

  liveText: {
    fontSize: 7,
    color: "#31823A",
    fontWeight: "900",
  },


  /* ================= HERO ================= */

  heroWeather: {
    marginHorizontal: 18,
    backgroundColor: "#1F7130",
    borderRadius: 30,
    padding: 22,
    marginBottom: 14,
    elevation: 8,
    shadowColor: "#185B25",
    shadowOpacity: 0.22,
    shadowRadius: 13,
    shadowOffset: {
      width: 0,
      height: 7,
    },
  },

  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  heroSmall: {
    color: "#CBE2CE",
    fontSize: 10,
    fontWeight: "600",
  },

  temperatureRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 1,
  },

  heroTemp: {
    fontSize: 65,
    lineHeight: 68,
    color: "#FFFFFF",
    fontWeight: "900",
  },

  degree: {
    fontSize: 20,
    color: "#D6EBD8",
    marginTop: 10,
    fontWeight: "800",
  },

  condition: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 2,
  },

  heroIconCircle: {
    width: 105,
    height: 105,
    borderRadius: 35,
    backgroundColor: "rgba(255,255,255,0.11)",
    justifyContent: "center",
    alignItems: "center",
  },

  heroIcon: {
    fontSize: 58,
  },

  heroDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.16)",
    marginVertical: 18,
  },

  heroBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  heroBottomLabel: {
    color: "#BBD9BF",
    fontSize: 9,
    fontWeight: "600",
  },

  heroBottomValue: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
    marginTop: 3,
  },


  /* ================= SUMMARY ================= */

  summaryCard: {
    marginHorizontal: 18,
    marginBottom: 25,
    backgroundColor: "#EAF5E7",
    borderRadius: 20,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DCEBD9",
  },

  summaryIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  summaryContent: {
    flex: 1,
    marginLeft: 11,
  },

  summaryTitle: {
    color: "#287537",
    fontSize: 12,
    fontWeight: "900",
  },

  summaryText: {
    color: "#657067",
    fontSize: 9,
    lineHeight: 15,
    marginTop: 3,
  },


  /* ================= SECTION ================= */

  sectionHeader: {
    marginHorizontal: 18,
    marginBottom: 11,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#1B3824",
  },

  sectionSub: {
    fontSize: 9,
    color: "#8B948E",
    marginTop: 3,
  },

  sectionHint: {
    backgroundColor: "#EEF5EC",
    color: "#408048",
    fontSize: 8,
    fontWeight: "900",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 9,
  },

  scrollHint: {
    color: "#829087",
    fontSize: 9,
    fontWeight: "700",
  },


  /* ================= STATS ================= */

  statsCard: {
    marginHorizontal: 18,
    marginBottom: 25,
    backgroundColor: "#FFFFFF",
    borderRadius: 23,
    paddingVertical: 17,
    flexDirection: "row",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  statItem: {
    flex: 1,
    alignItems: "center",
    borderRightWidth: 1,
    borderRightColor: "#EDF0EC",
  },

  statIconBox: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#EFF7ED",
    justifyContent: "center",
    alignItems: "center",
  },

  statIcon: {
    fontSize: 18,
  },

  statValue: {
    marginTop: 7,
    fontSize: 13,
    color: "#26372B",
    fontWeight: "900",
  },

  statUnit: {
    fontSize: 8,
    color: "#6F7972",
  },

  statLabel: {
    fontSize: 8,
    color: "#89928C",
    marginTop: 3,
    fontWeight: "600",
  },


  /* ================= HOURLY ================= */

  hourlyScroll: {
    paddingHorizontal: 18,
    paddingBottom: 4,
    marginBottom: 24,
  },

  hourItem: {
    width: 92,
    height: 154,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    marginRight: 10,
    alignItems: "center",
    paddingTop: 13,
    borderWidth: 1,
    borderColor: "#E9EEE7",
  },

  currentHour: {
    backgroundColor: "#EAF6E8",
    borderColor: "#69A663",
  },

  nowPill: {
    position: "absolute",
    top: 7,
    right: 7,
    backgroundColor: "#2B8238",
    paddingHorizontal: 5,
    paddingVertical: 3,
    borderRadius: 7,
  },

  nowPillText: {
    color: "#FFFFFF",
    fontSize: 6,
    fontWeight: "900",
  },

  hourTime: {
    fontSize: 10,
    color: "#5E6961",
    fontWeight: "800",
  },

  currentHourText: {
    color: "#287537",
  },

  hourIcon: {
    fontSize: 29,
    marginVertical: 9,
  },

  hourTemp: {
    fontSize: 21,
    color: "#27372C",
    fontWeight: "900",
  },

  hourInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },

  hourInfoIcon: {
    fontSize: 9,
    marginRight: 3,
  },

  hourInfoText: {
    color: "#7B857E",
    fontSize: 8,
    fontWeight: "600",
  },


  /* ================= FORECAST ================= */

  forecastBox: {
    marginHorizontal: 18,
    marginBottom: 25,
    backgroundColor: "#FFFFFF",
    borderRadius: 23,
    paddingHorizontal: 11,
    paddingVertical: 2,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  forecastItem: {
    height: 67,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#EEF1ED",
  },

  lastForecast: {
    borderBottomWidth: 0,
  },

  forecastDay: {
    width: 72,
  },

  forecastDayText: {
    color: "#26372B",
    fontSize: 11,
    fontWeight: "900",
  },

  forecastDate: {
    color: "#929A94",
    fontSize: 8,
    marginTop: 2,
  },

  forecastWeatherIcon: {
    width: 38,
    alignItems: "center",
  },

  forecastIcon: {
    fontSize: 21,
  },

  forecastTempBox: {
    width: 42,
    alignItems: "center",
  },

  forecastTemp: {
    color: "#27372C",
    fontSize: 16,
    fontWeight: "900",
  },

  forecastTempLabel: {
    color: "#9AA29C",
    fontSize: 6,
    marginTop: 1,
  },

  rainBox: {
    width: 58,
  },

  rainIcon: {
    fontSize: 9,
  },

  rainText: {
    color: "#3B87C0",
    fontSize: 8,
    fontWeight: "800",
  },

  statusBox: {
    minWidth: 65,
    paddingVertical: 7,
    paddingHorizontal: 5,
    borderRadius: 9,
    alignItems: "center",
  },

  statusText: {
    fontSize: 7,
    fontWeight: "900",
    textAlign: "center",
  },


  /* ================= ADVICE ================= */

  adviceCard: {
    marginHorizontal: 18,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: "#DFEBDD",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  adviceHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  adviceIconBox: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "#EAF6E8",
    justifyContent: "center",
    alignItems: "center",
  },

  adviceIcon: {
    fontSize: 24,
  },

  adviceTitleBox: {
    flex: 1,
    marginLeft: 10,
  },

  adviceTitle: {
    color: "#287337",
    fontSize: 16,
    fontWeight: "900",
  },

  adviceSub: {
    color: "#929A94",
    fontSize: 8,
    marginTop: 2,
  },

  importantBadge: {
    backgroundColor: "#FFF3D8",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },

  importantText: {
    color: "#B27810",
    fontSize: 7,
    fontWeight: "900",
  },

  adviceBody: {
    marginTop: 14,
  },

  advicePoint: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 9,
  },

  point: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#41924A",
    marginTop: 5,
    marginRight: 8,
  },

  pointText: {
    flex: 1,
    color: "#5D675F",
    fontSize: 10,
    lineHeight: 16,
  },

  adviceButton: {
    marginTop: 3,
    height: 39,
    borderRadius: 12,
    backgroundColor: "#EFF7ED",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  adviceButtonText: {
    color: "#2D7938",
    fontSize: 10,
    fontWeight: "900",
  },

  adviceArrow: {
    color: "#2D7938",
    fontSize: 17,
    marginLeft: 6,
    fontWeight: "700",
  },


  /* ================= FOOTER ================= */

  bottomNavContainer: {
    height: 76,
    backgroundColor: "#F7F8F5",
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 5,
  },

  bottomNav: {
    width: "94%",
    height: 67,
    borderRadius: 23,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.10,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  navItem: {
    width: 57,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
  },

  navIcon: {
    fontSize: 22,
    color: "#53835A",
  },

  navText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#638069",
    marginTop: 2,
  },

  reportNavButton: {
    height: 58,
    width: 68,
    borderRadius: 20,
    backgroundColor: "#24852F",
    alignItems: "center",
    justifyContent: "center",
    marginTop: -22,
    borderWidth: 4,
    borderColor: "#F7F8F5",
    elevation: 5,
  },

  reportNavIcon: {
    fontSize: 22,
    color: "#FFFFFF",
  },

  reportNavText: {
    fontSize: 9,
    fontWeight: "900",
    color: "#FFFFFF",
    marginTop: 1,
  },

});

export default WeatherInfoScreen;