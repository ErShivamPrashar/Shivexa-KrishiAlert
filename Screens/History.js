// AlertHistoryScreen.js

import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from "react-native";

const filters = ["सभी", "मौसम", "कीट / रोग", "सलाह", "सिस्टम"];

const alerts = [
  {
    emoji: "⚠️",
    type: "कीट / रोग",
    title: "उच्च रोग जोखिम",
    desc: "आपके क्षेत्र में झुलसा रोग का खतरा अधिक है।",
    extra: "अगले 2 दिनों में सावधानी बरतें।",
    time: "10:30 AM",
    date: "16 मई 2024",
    bg: "#FFF4F2",
    accent: "#E4584F",
    risk: "Risk",
  },
  {
    emoji: "🌧️",
    type: "मौसम",
    title: "बारिश की संभावना",
    desc: "आपके क्षेत्र में अगले 24 घंटों में हल्की से",
    extra: "मध्यम बारिश की संभावना है।",
    time: "09:15 AM",
    date: "16 मई 2024",
    bg: "#F1F7FC",
    accent: "#4389C5",
    risk: "Weathershow",
  },
  {
    emoji: "🌿",
    type: "सलाह",
    title: "सलाह: फफूंदनाशी का प्रयोग",
    desc: "रोग से बचाव के लिए 1-2 दिनों में",
    extra: "फफूंदनाशी का छिड़काव करें।",
    time: "08:45 AM",
    date: "16 मई 2024",
    bg: "#F1F8EF",
    accent: "#3C9147",
    risk: "salah",
  },
];

const oldAlerts = [
  {
    emoji: "🌧️",
    title: "बारिश की संभावना कम",
    desc: "अगले 2-3 दिनों तक बारिश की संभावना कम है।",
    date: "14 मई 2024",
    time: "05:30 PM",
  },
  {
    emoji: "🐛",
    title: "तना छेदक की चेतावनी",
    desc: "तना छेदक की उपस्थिति देखी गई है, निरीक्षण करें।",
    date: "13 मई 2024",
    time: "11:20 AM",
  },
];

export default function AlertHistoryScreen({ navigation }) {
  const [activeFilter, setActiveFilter] = useState("सभी");

  const filteredAlerts =
    activeFilter === "सभी"
      ? alerts
      : alerts.filter((item) => item.type === activeFilter);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#F6F8F4"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* ================= HEADER ================= */}

        <View style={styles.header}>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate("Home")}
          >
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>
              अलर्ट इतिहास
            </Text>

            <Text style={styles.headerSubtitle}>
              आपके खेत के लिए जारी अलर्ट
            </Text>
          </View>

          <View style={styles.headerCount}>
            <Text style={styles.headerCountNumber}>
              {alerts.length}
            </Text>

            <Text style={styles.headerCountLabel}>
              अलर्ट
            </Text>
          </View>

        </View>


        {/* ================= SUMMARY ================= */}

        <View style={styles.summary}>

          <View style={styles.summaryLeft}>
            <Text style={styles.summarySmall}>
              पिछले 7 दिनों में
            </Text>

            <Text style={styles.summaryBig}>
              {alerts.length + oldAlerts.length} अलर्ट
            </Text>
          </View>

          <View style={styles.summaryRight}>

            <View style={styles.summaryStatus}>
              <View style={styles.greenDot} />
              <Text style={styles.summaryStatusText}>
                खेत निगरानी सक्रिय
              </Text>
            </View>

          </View>

        </View>


        {/* ================= FILTER ================= */}

        <View style={styles.filterHeader}>

          <Text style={styles.filterHeading}>
            अलर्ट देखें
          </Text>

          <Text style={styles.filterHint}>
            श्रेणी चुनें
          </Text>

        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >

          {filters.map((item) => {

            const selected = activeFilter === item;

            return (
              <TouchableOpacity
                key={item}
                activeOpacity={0.8}
                onPress={() => setActiveFilter(item)}
                style={[
                  styles.filterChip,
                  selected && styles.filterChipActive,
                ]}
              >

                <Text
                  style={[
                    styles.filterChipText,
                    selected && styles.filterChipTextActive,
                  ]}
                >
                  {item}
                </Text>

              </TouchableOpacity>
            );
          })}

        </ScrollView>


        {/* ================= CURRENT ALERTS ================= */}

        <View style={styles.sectionHeader}>

          <View>
            <Text style={styles.sectionTitle}>
              हाल के अलर्ट
            </Text>

            <Text style={styles.sectionSubtitle}>
              सबसे नए अलर्ट पहले दिखाए गए हैं
            </Text>
          </View>

          <Text style={styles.todayText}>
            आज
          </Text>

        </View>


        {filteredAlerts.length > 0 ? (
          filteredAlerts.map((item, index) => (

            <TouchableOpacity
              key={index}
              activeOpacity={0.9}
              onPress={() => navigation.navigate(item.risk)}
              style={[
                styles.alertCard,
                { backgroundColor: item.bg },
              ]}
            >

              {/* Timeline */}

              <View style={styles.timeline}>

                <View
                  style={[
                    styles.alertIcon,
                    { borderColor: item.accent },
                  ]}
                >
                  <Text style={styles.alertEmoji}>
                    {item.emoji}
                  </Text>
                </View>

                {index !== filteredAlerts.length - 1 && (
                  <View
                    style={[
                      styles.timelineLine,
                      { backgroundColor: item.accent + "35" },
                    ]}
                  />
                )}

              </View>


              {/* Content */}

              <View style={styles.alertContent}>

                <View style={styles.alertHeader}>

                  <View style={styles.alertTitleBox}>

                    <Text style={styles.alertTitle}>
                      {item.title}
                    </Text>

                    <View style={styles.typeBadge}>
                      <Text
                        style={[
                          styles.typeBadgeText,
                          { color: item.accent },
                        ]}
                      >
                        {item.type}
                      </Text>
                    </View>

                  </View>

                  <View style={styles.timeBox}>

                    <Text style={styles.time}>
                      {item.time}
                    </Text>

                    <Text style={styles.date}>
                      {item.date}
                    </Text>

                  </View>

                </View>


                <Text style={styles.alertDesc}>
                  {item.desc}
                </Text>

                <Text style={styles.alertExtra}>
                  {item.extra}
                </Text>


                <View style={styles.detailRow}>

                  <Text
                    style={[
                      styles.detailText,
                      { color: item.accent },
                    ]}
                  >
                    विवरण देखें
                  </Text>

                  <Text
                    style={[
                      styles.detailArrow,
                      { color: item.accent },
                    ]}
                  >
                    →
                  </Text>

                </View>

              </View>

            </TouchableOpacity>

          ))
        ) : (

          <View style={styles.emptyBox}>

            <Text style={styles.emptyIcon}>
              🔔
            </Text>

            <Text style={styles.emptyTitle}>
              इस श्रेणी में कोई अलर्ट नहीं
            </Text>

            <Text style={styles.emptyText}>
              नए अलर्ट आने पर यहां दिखाई देंगे।
            </Text>

          </View>

        )}


        {/* ================= OLD ALERTS ================= */}

        <View style={styles.oldHeader}>

          <View style={styles.oldLine} />

          <Text style={styles.oldTitle}>
            पुराने अलर्ट
          </Text>

          <View style={styles.oldLine} />

        </View>


        {oldAlerts.map((item, index) => (

          <View
            key={index}
            style={styles.oldCard}
          >

            <View style={styles.oldIcon}>
              <Text style={styles.oldEmoji}>
                {item.emoji}
              </Text>
            </View>

            <View style={styles.oldContent}>

              <Text style={styles.oldCardTitle}>
                {item.title}
              </Text>

              <Text style={styles.oldCardDesc}>
                {item.desc}
              </Text>

            </View>

            <View style={styles.oldTime}>

              <Text style={styles.oldDate}>
                {item.date}
              </Text>

              <Text style={styles.oldTimeText}>
                {item.time}
              </Text>

            </View>

          </View>

        ))}


        {/* ================= INFORMATION ================= */}

        <View style={styles.infoCard}>

          <View style={styles.infoLeft}>

            <View style={styles.infoBadge}>
              <Text style={styles.infoBadgeIcon}>
                i
              </Text>
            </View>

            <View style={styles.infoContent}>

              <Text style={styles.infoTitle}>
                अलर्ट कैसे आते हैं?
              </Text>

              <Text style={styles.infoText}>
                अलर्ट आपके स्थान, मौसम और फसल की
                जानकारी के आधार पर तैयार किए जाते हैं।
              </Text>

              <Text style={styles.infoText}>
                समय पर अलर्ट देखकर सही निर्णय लें।
              </Text>

            </View>

          </View>

          <Image
            source={require("../assets/krishilert.png")}
            style={styles.infoImage}
          />

        </View>


        <View style={{ height: 10 }} />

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
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F6F8F4",
  },

  scrollContent: {
    paddingTop: 12,
  },


  /* ================= HEADER ================= */

  header: {
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  backButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  backIcon: {
    fontSize: 35,
    color: "#1E4D26",
    marginTop: -4,
  },

  headerCenter: {
    flex: 1,
    marginLeft: 12,
  },

  headerTitle: {
    color: "#1E4D26",
    fontSize: 22,
    fontWeight: "900",
  },

  headerSubtitle: {
    color: "#7A847A",
    fontSize: 10,
    marginTop: 3,
  },

  headerCount: {
    minWidth: 53,
    height: 50,
    borderRadius: 16,
    backgroundColor: "#EAF4E7",
    justifyContent: "center",
    alignItems: "center",
  },

  headerCountNumber: {
    color: "#287638",
    fontSize: 17,
    fontWeight: "900",
  },

  headerCountLabel: {
    color: "#6D816E",
    fontSize: 7,
    fontWeight: "700",
    marginTop: 1,
  },


  /* ================= SUMMARY ================= */

  summary: {
    marginHorizontal: 18,
    minHeight: 77,
    backgroundColor: "#1F6E2F",
    borderRadius: 22,
    paddingHorizontal: 17,
    paddingVertical: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 23,
    elevation: 6,
    shadowColor: "#1F6E2F",
    shadowOpacity: 0.18,
    shadowRadius: 9,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  summarySmall: {
    color: "#C8E2CC",
    fontSize: 9,
    fontWeight: "600",
  },

  summaryBig: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "900",
    marginTop: 2,
  },

  summaryRight: {
    alignItems: "flex-end",
  },

  summaryStatus: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 10,
  },

  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#BCE8BE",
    marginRight: 5,
  },

  summaryStatusText: {
    color: "#E1F2E2",
    fontSize: 8,
    fontWeight: "800",
  },


  /* ================= FILTER ================= */

  filterHeader: {
    marginHorizontal: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 9,
  },

  filterHeading: {
    color: "#29432E",
    fontSize: 15,
    fontWeight: "900",
  },

  filterHint: {
    color: "#8C968E",
    fontSize: 8,
    fontWeight: "600",
  },

  filterRow: {
    paddingHorizontal: 18,
    paddingBottom: 23,
  },

  filterChip: {
    height: 36,
    paddingHorizontal: 15,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#E6EAE4",
  },

  filterChipActive: {
    backgroundColor: "#2F8F3B",
    borderColor: "#2F8F3B",
  },

  filterChipText: {
    color: "#536056",
    fontSize: 10,
    fontWeight: "800",
  },

  filterChipTextActive: {
    color: "#FFFFFF",
  },


  /* ================= SECTION ================= */

  sectionHeader: {
    marginHorizontal: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 11,
  },

  sectionTitle: {
    color: "#1E4D26",
    fontSize: 18,
    fontWeight: "900",
  },

  sectionSubtitle: {
    color: "#8A938B",
    fontSize: 8,
    marginTop: 3,
  },

  todayText: {
    color: "#3A8644",
    backgroundColor: "#EAF5E8",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
    fontSize: 8,
    fontWeight: "900",
  },


  /* ================= ALERT CARD ================= */

  alertCard: {
    marginHorizontal: 18,
    marginBottom: 12,
    borderRadius: 21,
    padding: 14,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#E8ECE5",
  },

  timeline: {
    width: 42,
    alignItems: "center",
  },

  alertIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },

  alertEmoji: {
    fontSize: 20,
  },

  timelineLine: {
    width: 2,
    flex: 1,
    marginTop: 5,
    borderRadius: 2,
  },

  alertContent: {
    flex: 1,
    marginLeft: 10,
  },

  alertHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  alertTitleBox: {
    flex: 1,
    paddingRight: 6,
  },

  alertTitle: {
    color: "#273329",
    fontSize: 14,
    fontWeight: "900",
  },

  typeBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    marginTop: 5,
  },

  typeBadgeText: {
    fontSize: 7,
    fontWeight: "900",
  },

  timeBox: {
    alignItems: "flex-end",
  },

  time: {
    color: "#68736A",
    fontSize: 8,
    fontWeight: "700",
  },

  date: {
    color: "#9AA19B",
    fontSize: 7,
    marginTop: 2,
  },

  alertDesc: {
    color: "#5D675F",
    fontSize: 10,
    lineHeight: 16,
    marginTop: 9,
  },

  alertExtra: {
    color: "#687269",
    fontSize: 9,
    lineHeight: 15,
  },

  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  detailText: {
    fontSize: 9,
    fontWeight: "900",
  },

  detailArrow: {
    fontSize: 16,
    fontWeight: "800",
    marginLeft: 5,
  },


  /* ================= EMPTY ================= */

  emptyBox: {
    marginHorizontal: 18,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    alignItems: "center",
    paddingVertical: 30,
    marginBottom: 15,
  },

  emptyIcon: {
    fontSize: 30,
  },

  emptyTitle: {
    color: "#344238",
    fontSize: 13,
    fontWeight: "900",
    marginTop: 8,
  },

  emptyText: {
    color: "#89928B",
    fontSize: 9,
    marginTop: 4,
  },


  /* ================= OLD ================= */

  oldHeader: {
    marginHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    marginTop: 7,
    marginBottom: 12,
  },

  oldLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#DCE2DA",
  },

  oldTitle: {
    color: "#778078",
    fontSize: 10,
    fontWeight: "900",
    marginHorizontal: 9,
  },

  oldCard: {
    marginHorizontal: 18,
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    padding: 12,
    marginBottom: 9,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ECEFEA",
  },

  oldIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "#F2F4F0",
    justifyContent: "center",
    alignItems: "center",
  },

  oldEmoji: {
    fontSize: 18,
  },

  oldContent: {
    flex: 1,
    marginLeft: 9,
    paddingRight: 5,
  },

  oldCardTitle: {
    color: "#3A453C",
    fontSize: 10,
    fontWeight: "900",
  },

  oldCardDesc: {
    color: "#818A83",
    fontSize: 8,
    lineHeight: 13,
    marginTop: 3,
  },

  oldTime: {
    alignItems: "flex-end",
  },

  oldDate: {
    color: "#8C958E",
    fontSize: 7,
  },

  oldTimeText: {
    color: "#A1A8A2",
    fontSize: 7,
    marginTop: 2,
  },


  /* ================= INFO ================= */

  infoCard: {
    marginHorizontal: 18,
    marginTop: 8,
    backgroundColor: "#EAF5E7",
    borderRadius: 21,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DDEBD9",
  },

  infoLeft: {
    flex: 1,
    flexDirection: "row",
  },

  infoBadge: {
    width: 26,
    height: 26,
    borderRadius: 9,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  infoBadgeIcon: {
    color: "#388341",
    fontSize: 14,
    fontWeight: "900",
  },

  infoContent: {
    flex: 1,
    marginLeft: 8,
  },

  infoTitle: {
    color: "#286D34",
    fontSize: 11,
    fontWeight: "900",
    marginBottom: 3,
  },

  infoText: {
    color: "#68736A",
    fontSize: 8,
    lineHeight: 13,
  },

  infoImage: {
    width: 72,
    height: 72,
    resizeMode: "contain",
    marginLeft: 6,
  },


  /* ================= FOOTER ================= */

  bottomNavContainer: {
    height: 76,
    backgroundColor: "#F6F8F4",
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
    borderColor: "#F6F8F4",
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