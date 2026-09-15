
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Image,
} from "react-native";

const reports = [
  {
    id: 1,
    title: "धान में पत्ती झुलसा रोग",
    category: "रोग / कीट",
    distance: "2.3 KM",
    photos: "3 फोटो",
    location: "मलिहाबाद, लखनऊ",
    time: "16 मई 2024, 08:30 AM",
    color: "#D94B4B",
    bg: "#FFF0F0",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
  },
  {
    id: 2,
    title: "गेहूं में पीलापन (नाइट्रोजन की कमी)",
    category: "पोषण समस्या",
    distance: "3.8 KM",
    photos: "2 फोटो",
    location: "काकोरी, लखनऊ",
    time: "16 मई 2024, 07:45 AM",
    color: "#C78B12",
    bg: "#FFF7E4",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399",
  },
  {
    id: 3,
    title: "मक्का में तना छेदक कीट",
    category: "रोग / कीट",
    distance: "4.6 KM",
    photos: "4 फोटो",
    location: "मोहन रोड, लखनऊ",
    time: "16 मई 2024, 06:20 AM",
    color: "#D94B4B",
    bg: "#FFF0F0",
    image:
      "https://images.unsplash.com/photo-1471193945509-9ad0617afabf",
  },
  {
    id: 4,
    title: "फसल अच्छी स्थिति में है",
    category: "सामान्य स्थिति",
    distance: "5.1 KM",
    photos: "1 फोटो",
    location: "निगोहां, लखनऊ",
    time: "16 मई 2024, 05:50 AM",
    color: "#3D9148",
    bg: "#ECF8ED",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
  },
];

const NearbyReportsScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#F5F8F3"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.backButton}
            onPress={() => navigation.navigate("Home")}
          >
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>आस-पास की रिपोर्ट</Text>
            <Text style={styles.headerSubtitle}>
              आपके आसपास किसानों की फसल रिपोर्ट
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.filterButton}
          >
            <Text style={styles.filterIcon}>☷</Text>
            <Text style={styles.filterText}>फिल्टर</Text>
          </TouchableOpacity>
        </View>

        {/* LOCATION + RADIUS */}
        <View style={styles.locationCard}>
          <View style={styles.locationMain}>
            <View style={styles.locationIconBox}>
              <Text style={styles.locationIcon}>📍</Text>
            </View>

            <View>
              <Text style={styles.locationLabel}>आपका स्थान</Text>
              <Text style={styles.locationValue}>
                लखनऊ, उत्तर प्रदेश
              </Text>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.radiusButton}
          >
            <Text style={styles.radiusLabel}>दायरा</Text>
            <Text style={styles.radiusValue}>10 KM⌄</Text>
          </TouchableOpacity>
        </View>

        {/* MAP SECTION */}
        <View style={styles.mapCard}>
          <Image
            source={{
              uri: "https://i.imgur.com/Ju7kL6H.png",
            }}
            style={styles.mapImage}
          />

          <View style={styles.mapOverlay} />

          {/* MAP LABEL */}
          <View style={styles.mapTopLabel}>
            <Text style={styles.mapTopIcon}>📍</Text>
            <Text style={styles.mapTopText}>10 KM के अंदर</Text>
          </View>

          {/* PINS */}
          <View
            style={[
              styles.pin,
              {
                top: 48,
                left: 65,
                backgroundColor: "#D94B4B",
              },
            ]}
          >
            <Text style={styles.pinIcon}>🐞</Text>
          </View>

          <View
            style={[
              styles.pin,
              {
                top: 87,
                left: 275,
                backgroundColor: "#D99A1C",
              },
            ]}
          >
            <Text style={styles.pinIcon}>🍂</Text>
          </View>

          <View
            style={[
              styles.pin,
              {
                top: 184,
                left: 85,
                backgroundColor: "#D99A1C",
              },
            ]}
          >
            <Text style={styles.pinIcon}>🍂</Text>
          </View>

          <View
            style={[
              styles.pin,
              {
                top: 194,
                left: 295,
                backgroundColor: "#31833B",
              },
            ]}
          >
            <Text style={styles.pinIcon}>🌿</Text>
          </View>

          <View
            style={[
              styles.pin,
              {
                top: 116,
                left: 350,
                backgroundColor: "#D94B4B",
              },
            ]}
          >
            <Text style={styles.pinIcon}>🐞</Text>
          </View>

          {/* USER LOCATION */}
          <View style={styles.userLocation}>
            <View style={styles.userPulse} />
            <View style={styles.userDot} />
          </View>

          {/* MAP CONTROLS */}
          <View style={styles.mapControls}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.mapControl}
            >
              <Text style={styles.mapControlIcon}>◎</Text>
              <Text style={styles.mapControlText}>
                मेरी लोकेशन
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.mapControl}
            >
              <Text style={styles.mapControlIcon}>▤</Text>
              <Text style={styles.mapControlText}>लेयर</Text>
            </TouchableOpacity>
          </View>

          {/* MAP LEGEND */}
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendDot,
                  { backgroundColor: "#D94B4B" },
                ]}
              />
              <Text style={styles.legendText}>रोग / कीट</Text>
            </View>

            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendDot,
                  { backgroundColor: "#D99A1C" },
                ]}
              />
              <Text style={styles.legendText}>पोषण</Text>
            </View>

            <View style={styles.legendItem}>
              <View
                style={[
                  styles.legendDot,
                  { backgroundColor: "#31833B" },
                ]}
              />
              <Text style={styles.legendText}>अच्छी स्थिति</Text>
            </View>
          </View>
        </View>

        {/* STATS */}
        <View style={styles.statsHeader}>
          <Text style={styles.statsHeading}>क्षेत्र की स्थिति</Text>
          <Text style={styles.statsCount}>42 रिपोर्ट</Text>
        </View>

        <View style={styles.statsRow}>
          <StatsCard
            icon="🐞"
            title="रोग / कीट"
            value="12"
            color="#D94B4B"
            bg="#FFF0F0"
          />

          <StatsCard
            icon="🍂"
            title="पोषण"
            value="7"
            color="#C78B12"
            bg="#FFF7E4"
          />

          <StatsCard
            icon="🌿"
            title="अच्छी स्थिति"
            value="23"
            color="#3D9148"
            bg="#ECF8ED"
          />
        </View>

        {/* REPORT HEADER */}
        <View style={styles.latestHeader}>
          <View>
            <Text style={styles.latestTitle}>
              नवीनतम रिपोर्ट
            </Text>
            <Text style={styles.latestSubtitle}>
              आपके आसपास हाल में दर्ज की गई रिपोर्ट
            </Text>
          </View>

          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.viewAll}>सभी देखें</Text>
          </TouchableOpacity>
        </View>

        {/* REPORT LIST */}
        {reports.map((item) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.84}
            style={styles.reportCard}
          >
            <View style={styles.imageWrapper}>
              <Image
                source={{ uri: item.image }}
                style={styles.reportImage}
              />

              <View
                style={[
                  styles.imageStatus,
                  { backgroundColor: item.color },
                ]}
              />
            </View>

            <View style={styles.reportMiddle}>
              <View
                style={[
                  styles.categoryBadge,
                  { backgroundColor: item.bg },
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    { color: item.color },
                  ]}
                >
                  {item.category}
                </Text>
              </View>

              <Text
                numberOfLines={2}
                style={styles.reportTitle}
              >
                {item.title}
              </Text>

              <Text style={styles.reportLocation}>
                📍 {item.location}
              </Text>

              <Text style={styles.reportTime}>
                {item.time}
              </Text>
            </View>

            <View style={styles.reportRight}>
              <Text
                style={[
                  styles.distanceValue,
                  { color: item.color },
                ]}
              >
                {item.distance}
              </Text>

              <View
                style={[
                  styles.photoBadge,
                  { backgroundColor: item.bg },
                ]}
              >
                <Text
                  style={[
                    styles.photoText,
                    { color: item.color },
                  ]}
                >
                  📷 {item.photos}
                </Text>
              </View>

              <Text style={styles.cardArrow}>›</Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* SHARE CARD */}
        <View style={styles.shareCard}>
          <View style={styles.shareIconBox}>
            <Text style={styles.shareIcon}>📷</Text>
          </View>

          <View style={styles.shareContent}>
            <Text style={styles.shareTitle}>
              अपनी फसल की रिपोर्ट करें
            </Text>

            <Text style={styles.shareText}>
              अपनी फसल की स्थिति साझा करें और आसपास के
              किसानों की मदद करें।
            </Text>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => navigation.navigate("Report")}
              style={styles.shareButton}
            >
              <Text style={styles.shareButtonText}>
                + रिपोर्ट जोड़ें
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* FLOATING BOTTOM NAV */}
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
            <Text style={styles.reportNavText}>रिपोर्ट</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("History")}
            style={[styles.navItem, styles.activeNavItem]}
          >
            <Text style={styles.activeNavIcon}>⎘</Text>
            <Text style={styles.activeNavText}>इतिहास</Text>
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

const StatsCard = ({
  icon,
  title,
  value,
  color,
  bg,
}) => (
  <View style={styles.statsCard}>
    <View
      style={[
        styles.statsIconBox,
        { backgroundColor: bg },
      ]}
    >
      <Text style={styles.statsIcon}>{icon}</Text>
    </View>

    <Text style={styles.statsTitle}>{title}</Text>

    <Text
      style={[
        styles.statsValue,
        { color: color },
      ]}
    >
      {value}
    </Text>

    <Text style={styles.statsSub}>रिपोर्ट</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F8F3",
  },

  scrollContent: {
    paddingTop: 8,
  },

  /* HEADER */

  header: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 8,
    flexDirection: "row",
    alignItems: "center",
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  backIcon: {
    fontSize: 32,
    color: "#1D5528",
    marginTop: -3,
  },

  headerText: {
    flex: 1,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#1D5128",
  },

  headerSubtitle: {
    fontSize: 11,
    color: "#727C70",
    marginTop: 4,
  },

  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E4EBE1",
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 13,
  },

  filterIcon: {
    fontSize: 17,
    color: "#287535",
    marginRight: 5,
  },

  filterText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#287535",
  },

  /* LOCATION */

  locationCard: {
    marginHorizontal: 16,
    marginTop: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#E7EEE4",
  },

  locationMain: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  locationIconBox: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#EAF6E8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  locationIcon: {
    fontSize: 20,
  },

  locationLabel: {
    fontSize: 10,
    color: "#788176",
  },

  locationValue: {
    fontSize: 13,
    fontWeight: "800",
    color: "#28572F",
    marginTop: 3,
  },

  radiusButton: {
    alignItems: "flex-end",
    paddingLeft: 15,
  },

  radiusLabel: {
    fontSize: 9,
    color: "#899186",
  },

  radiusValue: {
    fontSize: 12,
    fontWeight: "900",
    color: "#2C6E34",
    marginTop: 3,
  },

  /* MAP */

  mapCard: {
    height: 310,
    marginTop: 14,
    marginHorizontal: 16,
    borderRadius: 23,
    overflow: "hidden",
    backgroundColor: "#DDE6D9",
    elevation: 4,
  },

  mapImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.08)",
  },

  mapTopLabel: {
    position: "absolute",
    top: 13,
    left: 13,
    backgroundColor: "rgba(255,255,255,0.94)",
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  mapTopIcon: {
    fontSize: 12,
    marginRight: 5,
  },

  mapTopText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#465145",
  },

  pin: {
    position: "absolute",
    width: 43,
    height: 43,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
    elevation: 6,
  },

  pinIcon: {
    fontSize: 19,
  },

  userLocation: {
    position: "absolute",
    top: 132,
    left: "43%",
    width: 55,
    height: 55,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },

  userPulse: {
    position: "absolute",
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: "rgba(66,133,244,0.20)",
  },

  userDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#4285F4",
    borderWidth: 4,
    borderColor: "#FFFFFF",
    elevation: 4,
  },

  mapControls: {
    position: "absolute",
    right: 12,
    top: 55,
  },

  mapControl: {
    width: 72,
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 13,
    paddingVertical: 9,
    alignItems: "center",
    marginBottom: 9,
    elevation: 3,
  },

  mapControlIcon: {
    fontSize: 17,
    color: "#394439",
  },

  mapControlText: {
    fontSize: 8,
    color: "#4F594E",
    fontWeight: "700",
    marginTop: 3,
  },

  legend: {
    position: "absolute",
    bottom: 11,
    left: 11,
    right: 11,
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 13,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
  },

  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 5,
  },

  legendText: {
    fontSize: 8,
    color: "#586156",
    fontWeight: "700",
  },

  /* STATS */

  statsHeader: {
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  statsHeading: {
    fontSize: 17,
    fontWeight: "900",
    color: "#244E2B",
  },

  statsCount: {
    fontSize: 11,
    fontWeight: "700",
    color: "#788177",
  },

  statsRow: {
    marginHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  statsCard: {
    width: "31.5%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: 13,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E7EDE5",
  },

  statsIconBox: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  statsIcon: {
    fontSize: 20,
  },

  statsTitle: {
    fontSize: 10,
    fontWeight: "700",
    color: "#60695E",
    marginTop: 8,
    textAlign: "center",
  },

  statsValue: {
    fontSize: 21,
    fontWeight: "900",
    marginTop: 2,
  },

  statsSub: {
    fontSize: 9,
    color: "#8A9187",
    marginTop: 1,
  },

  /* LATEST */

  latestHeader: {
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  latestTitle: {
    fontSize: 19,
    fontWeight: "900",
    color: "#214D28",
  },

  latestSubtitle: {
    fontSize: 10,
    color: "#7A8377",
    marginTop: 4,
  },

  viewAll: {
    fontSize: 11,
    color: "#2B8136",
    fontWeight: "900",
  },

  /* REPORT CARD */

  reportCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 11,
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E7EDE5",
  },

  imageWrapper: {
    width: 77,
    height: 88,
    position: "relative",
  },

  reportImage: {
    width: "100%",
    height: "100%",
    borderRadius: 15,
  },

  imageStatus: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: 5,
    right: 6,
    top: 6,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },

  reportMiddle: {
    flex: 1,
    marginLeft: 11,
    minWidth: 0,
  },

  categoryBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },

  categoryText: {
    fontSize: 9,
    fontWeight: "900",
  },

  reportTitle: {
    fontSize: 12,
    lineHeight: 17,
    fontWeight: "900",
    color: "#30382F",
    marginTop: 6,
  },

  reportLocation: {
    fontSize: 9,
    color: "#737B70",
    marginTop: 5,
  },

  reportTime: {
    fontSize: 8,
    color: "#92998E",
    marginTop: 3,
  },

  reportRight: {
    width: 57,
    alignItems: "flex-end",
    alignSelf: "stretch",
    justifyContent: "space-between",
  },

  distanceValue: {
    fontSize: 11,
    fontWeight: "900",
  },

  photoBadge: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 8,
  },

  photoText: {
    fontSize: 8,
    fontWeight: "800",
  },

  cardArrow: {
    fontSize: 24,
    color: "#7A8277",
    lineHeight: 24,
  },

  /* SHARE */

  shareCard: {
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 21,
    padding: 15,
    backgroundColor: "#EAF6E8",
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: "#DDECD9",
  },

  shareIconBox: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },

  shareIcon: {
    fontSize: 21,
  },

  shareContent: {
    flex: 1,
  },

  shareTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: "#286331",
  },

  shareText: {
    fontSize: 10,
    lineHeight: 16,
    color: "#647064",
    marginTop: 4,
  },

  shareButton: {
    alignSelf: "flex-start",
    marginTop: 9,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: "#278036",
  },

  shareButtonText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },

  /* FLOATING NAV */

  bottomNavContainer: {
    height: 76,
    backgroundColor: "#F5F7F3",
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
    shadowOpacity: 0.1,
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

  activeNavItem: {
    backgroundColor: "#EEF8ED",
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

  activeNavIcon: {
    fontSize: 23,
    color: "#19742A",
  },

  activeNavText: {
    fontSize: 9,
    fontWeight: "900",
    color: "#19742A",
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
    borderColor: "#F5F7F3",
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

export default NearbyReportsScreen;

