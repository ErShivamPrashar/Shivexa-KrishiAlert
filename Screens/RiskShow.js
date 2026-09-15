
import React from "react";
import {
  Linking,
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Image,
  TouchableOpacity,
  ImageBackground,
} from "react-native";

const RiskDetailsScreen = ({ navigation, route }) => {
  const { pest, risk } = route.params || {};
  const data = pest?.[0] || {};

  const riskLevel = data?.riskLevel || "Low";
  const score = Math.round(data?.riskScore || 0);

  const riskTheme = {
    High: {
      label: "उच्च जोखिम",
      color: "#D64545",
      bg: "#FFF3F2",
      border: "#F7D8D5",
    },
    Medium: {
      label: "मध्यम जोखिम",
      color: "#C98716",
      bg: "#FFF8E9",
      border: "#F2E0B5",
    },
    Low: {
      label: "कम जोखिम",
      color: "#27833A",
      bg: "#F0F8F1",
      border: "#D5EBD8",
    },
  };

  const theme = riskTheme[riskLevel] || riskTheme.Low;

  const value = (v, unit = "") => {
    if (v === undefined || v === null || v === "") return "--";
    return `${Math.round(Number(v))}${unit}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#F5F7F3"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* =====================================================
            HEADER
        ===================================================== */}

        <View style={styles.header}>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backArrow}>‹</Text>
          </TouchableOpacity>

          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>
              जोखिम विवरण
            </Text>

            <View style={styles.locationRow}>
              <Text style={styles.locationPin}>⌖</Text>
              <Text style={styles.locationText}>
                मोतिहारी, बिहार
              </Text>
            </View>
          </View>

          <View style={styles.headerStatus}>
            <View style={styles.headerStatusDot} />
          </View>

        </View>


        {/* =====================================================
            CROP HERO
        ===================================================== */}

        <View style={styles.cropHero}>

          <ImageBackground
            source={require("../assets/hero2.jpeg")}
            style={styles.cropHeroImage}
            imageStyle={styles.cropHeroRadius}
            resizeMode="cover"
          >

            <View style={styles.heroOverlay} />

            <View style={styles.cropHeroContent}>

              <View>

                <Text style={styles.heroCaption}>
                  वर्तमान फसल
                </Text>

                <Text style={styles.heroCropName}>
                  गेहूं
                </Text>

                <Text style={styles.heroVariety}>
                  HD 2967
                </Text>

              </View>

              <View
                style={[
                  styles.heroStatus,
                  {
                    backgroundColor: theme.bg,
                    borderColor: theme.border,
                  },
                ]}
              >
                <View
                  style={[
                    styles.statusDot,
                    { backgroundColor: theme.color },
                  ]}
                />

                <Text
                  style={[
                    styles.heroStatusText,
                    { color: theme.color },
                  ]}
                >
                  {theme.label}
                </Text>

              </View>

            </View>


            <View style={styles.heroFooter}>

              <View style={styles.updatePill}>
                <Text style={styles.updateIcon}>↻</Text>
                <Text style={styles.updateText}>
                  आज, 10:30 AM अपडेट
                </Text>
              </View>

              <View style={styles.aiPill}>
                <Text style={styles.aiCheck}>✓</Text>
                <Text style={styles.aiText}>
                  AI Analysis
                </Text>
              </View>

            </View>

          </ImageBackground>

        </View>


        {/* =====================================================
            RISK SCORE CARD
        ===================================================== */}

        <View style={styles.riskCard}>

          <View style={styles.riskCardHeader}>

            <View>
              <Text style={styles.cardEyebrow}>
                CROP HEALTH
              </Text>

              <Text style={styles.cardTitle}>
                आज का जोखिम
              </Text>
            </View>

            <View
              style={[
                styles.riskPill,
                { backgroundColor: theme.bg },
              ]}
            >
              <View
                style={[
                  styles.riskPillDot,
                  { backgroundColor: theme.color },
                ]}
              />

              <Text
                style={[
                  styles.riskPillText,
                  { color: theme.color },
                ]}
              >
                {theme.label}
              </Text>

            </View>

          </View>


          {/* Score Area */}

          <View style={styles.scoreArea}>

            <View
              style={[
                styles.scoreOuter,
                {
                  borderColor: theme.border,
                },
              ]}
            >

              <View
                style={[
                  styles.scoreMiddle,
                  {
                    borderColor: theme.color,
                  },
                ]}
              >

                <View style={styles.scoreInner}>

                  <Text
                    style={[
                      styles.scoreNumber,
                      { color: theme.color },
                    ]}
                  >
                    {score}
                  </Text>

                  <Text style={styles.scorePercent}>
                    %
                  </Text>

                  <Text style={styles.scoreLabel}>
                    जोखिम
                  </Text>

                </View>

              </View>

            </View>


            <View style={styles.scoreInfo}>

              <Text style={styles.scoreInfoTitle}>
                वर्तमान स्थिति
              </Text>

              <Text
                style={[
                  styles.scoreRisk,
                  { color: theme.color },
                ]}
              >
                {theme.label}
              </Text>

              <Text style={styles.scoreDescription}>
                {riskLevel === "High"
                  ? "संक्रमण की संभावना अधिक है। समय पर कार्रवाई करें।"
                  : riskLevel === "Medium"
                  ? "संक्रमण की संभावना बन रही है। निगरानी बढ़ाएं।"
                  : "फिलहाल स्थिति सामान्य है। नियमित निगरानी रखें।"}
              </Text>

              <View style={styles.confidence}>

                <View style={styles.confidenceIcon}>
                  ✓
                </View>

                <Text style={styles.confidenceText}>
                  {data?.confidence
                    ? `${Math.round(data.confidence)}% विश्लेषण भरोसा`
                    : "मौसम डेटा आधारित विश्लेषण"}
                </Text>

              </View>

            </View>

          </View>


          {/* Next Hours */}

          <View
            style={[
              styles.nextBox,
              {
                backgroundColor: theme.bg,
                borderColor: theme.border,
              },
            ]}
          >

            <View
              style={[
                styles.nextIcon,
                { backgroundColor: theme.color },
              ]}
            >
              <Text style={styles.nextIconText}>
                !
              </Text>
            </View>

            <View style={styles.nextTextContainer}>

              <Text
                style={[
                  styles.nextTitle,
                  { color: theme.color },
                ]}
              >
                अगले 24–48 घंटे
              </Text>

              <Text style={styles.nextText}>
                {riskLevel === "High"
                  ? "फसल की विशेष निगरानी और उचित उपाय जरूरी है।"
                  : riskLevel === "Medium"
                  ? "फसल की नियमित जांच करते रहें।"
                  : "अभी विशेष कार्रवाई की जरूरत नहीं है।"}
              </Text>

            </View>

          </View>

        </View>


        {/* =====================================================
            WEATHER FACTORS
        ===================================================== */}

        <View style={styles.sectionHeader}>

          <View>
            <Text style={styles.sectionEyebrow}>
              WEATHER DATA
            </Text>

            <Text style={styles.sectionTitle}>
              जोखिम के मुख्य कारक
            </Text>
          </View>

          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>
              LIVE
            </Text>
          </View>

        </View>


        <View style={styles.factorGrid}>

          <FactorCard
            icon="💧"
            title="नमी"
            english="Humidity"
            value={value(data?.humidity, "%")}
            color="#4388D0"
          />

          <FactorCard
            icon="🌡"
            title="तापमान"
            english="Temperature"
            value={value(data?.temp, "°C")}
            color="#DF6540"
          />

          <FactorCard
            icon="🌧"
            title="बारिश"
            english="72 Hours"
            value={value(data?.rainfall_72_hrs, " mm")}
            color="#4B88C5"
          />

          <FactorCard
            icon="🌬"
            title="हवा"
            english="Wind Speed"
            value={value(data?.wind, " km/h")}
            color="#647783"
          />

        </View>


        {/* =====================================================
            SYMPTOMS
        ===================================================== */}

        <View style={styles.symptomCard}>

          <View style={styles.symptomHeader}>

            <View>

              <Text style={styles.sectionEyebrow}>
                FIELD INSPECTION
              </Text>

              <Text style={styles.sectionTitle}>
                संभावित लक्षण
              </Text>

            </View>

            <View style={styles.symptomCount}>
              <Text style={styles.symptomCountNumber}>
                {data?.symptoms?.length || 0}
              </Text>

              <Text style={styles.symptomCountLabel}>
                संकेत
              </Text>
            </View>

          </View>


          <Text style={styles.symptomSubtext}>
            खेत में नीचे दिए गए संकेतों की जांच करें
          </Text>


          <View style={styles.symptomsList}>

            {data?.symptoms?.map((symptom, index) => (
              <DiseaseItem
                key={index}
                title={symptom}
                index={index}
                color={theme.color}
                risk={riskLevel}
              />
            ))}

            {!data?.symptoms?.length && (
              <View style={styles.emptySymptoms}>
                <Text style={styles.emptyText}>
                  अभी कोई लक्षण उपलब्ध नहीं है।
                </Text>
              </View>
            )}

          </View>

        </View>


        {/* =====================================================
            SOLUTION
        ===================================================== */}

        <View style={styles.solutionCard}>

          <View style={styles.solutionTop}>

            <View style={styles.solutionIcon}>
              <Text style={styles.solutionIconText}>
                ✓
              </Text>
            </View>

            <View style={styles.solutionText}>
              <Text style={styles.solutionTitle}>
                फसल को सुरक्षित रखें
              </Text>

              <Text style={styles.solutionDescription}>
                जोखिम के अनुसार सही उपाय और उपचार देखें।
              </Text>
            </View>

          </View>


          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => navigation.navigate("Upay")}
            style={styles.solutionButton}
          >

            <Text style={styles.solutionButtonText}>
              उपाय और उपचार देखें
            </Text>

            <View style={styles.solutionArrow}>
              <Text style={styles.solutionArrowText}>
                →
              </Text>
            </View>

          </TouchableOpacity>

        </View>


        {/* =====================================================
            INFO
        ===================================================== */}

        <View style={styles.infoCard}>

          <View style={styles.infoIcon}>
            <Text style={styles.infoEmoji}>
              🔔
            </Text>
          </View>

          <View style={styles.infoContent}>

            <Text style={styles.infoTitle}>
              जोखिम अपडेट देखते रहें
            </Text>

            <Text style={styles.infoText}>
              जोखिम बदलने पर ऐप में नया अपडेट दिखाई देगा।
            </Text>

          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => Linking.openSettings()}
          >
            <Text style={styles.infoSettings}>
              सेटिंग
            </Text>
          </TouchableOpacity>

        </View>


        <View style={{ height: 20 }} />

      </ScrollView>


      {/* =====================================================
          FLOATING FOOTER
      ===================================================== */}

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
            style={styles.reportButton}
          >
            <Text style={styles.reportIcon}>
              ⚘
            </Text>

            <Text style={styles.reportText}>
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
   FACTOR CARD
========================================================= */

const FactorCard = ({
  icon,
  title,
  english,
  value,
  color,
}) => {
  return (
    <View style={styles.factorCard}>

      <View style={styles.factorHeader}>

        <View
          style={[
            styles.factorIconBox,
            { backgroundColor: `${color}12` },
          ]}
        >
          <Text style={styles.factorEmoji}>
            {icon}
          </Text>
        </View>

        <View
          style={[
            styles.factorIndicator,
            { backgroundColor: `${color}18` },
          ]}
        >
          <View
            style={[
              styles.factorIndicatorDot,
              { backgroundColor: color },
            ]}
          />
        </View>

      </View>


      <Text style={styles.factorEnglish}>
        {english}
      </Text>

      <Text style={styles.factorTitle}>
        {title}
      </Text>

      <Text
        style={[
          styles.factorValue,
          { color },
        ]}
      >
        {value}
      </Text>

      <View style={styles.factorBottomLine}>
        <View
          style={[
            styles.factorBottomFill,
            { backgroundColor: color },
          ]}
        />
      </View>

    </View>
  );
};


/* =========================================================
   SYMPTOM ITEM
========================================================= */

const DiseaseItem = ({
  title,
  index,
  color,
  risk,
}) => {
  return (
    <View style={styles.diseaseItem}>

      <View
        style={[
          styles.symptomNumber,
          { backgroundColor: `${color}10` },
        ]}
      >
        <Text
          style={[
            styles.symptomNumberText,
            { color },
          ]}
        >
          {index + 1}
        </Text>
      </View>


      <View style={styles.symptomImageBox}>

        <Image
          source={require("../assets/jokhim.jpeg")}
          style={styles.symptomImage}
        />

      </View>


      <View style={styles.diseaseContent}>

        <Text
          numberOfLines={2}
          style={styles.diseaseTitle}
        >
          {title}
        </Text>

        <Text style={styles.diseaseDescription}>
          खेत में इस संकेत की जांच करें
        </Text>

      </View>


      <View
        style={[
          styles.diseaseRisk,
          {
            backgroundColor: `${color}10`,
            borderColor: `${color}25`,
          },
        ]}
      >

        <View
          style={[
            styles.diseaseRiskDot,
            { backgroundColor: color },
          ]}
        />

        <Text
          style={[
            styles.diseaseRiskText,
            { color },
          ]}
        >
          {risk}
        </Text>

      </View>

    </View>
  );
};


/* =========================================================
   STYLES
========================================================= */

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F7F3",
  },

  scrollContent: {
    paddingTop: 4,
  },


  /* ================= HEADER ================= */

  header: {
    height: 74,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
  },

  backButton: {
    width: 45,
    height: 45,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#172A1B",
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  backArrow: {
    fontSize: 35,
    color: "#244B2D",
    lineHeight: 38,
    marginTop: -4,
  },

  headerTitleContainer: {
    flex: 1,
    alignItems: "center",
  },

  headerTitle: {
    color: "#1E3524",
    fontSize: 19,
    fontWeight: "900",
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },

  locationPin: {
    color: "#4A8754",
    fontSize: 12,
    marginRight: 3,
  },

  locationText: {
    color: "#818B84",
    fontSize: 10,
    fontWeight: "700",
  },

  headerStatus: {
    width: 45,
    alignItems: "center",
  },

  headerStatusDot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: "#3C9148",
  },


  /* ================= HERO ================= */

  cropHero: {
    marginHorizontal: 18,
    borderRadius: 29,
    overflow: "hidden",
    elevation: 7,
    shadowColor: "#18381E",
    shadowOpacity: 0.13,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 6,
    },
  },

  cropHeroImage: {
    height: 205,
    justifyContent: "space-between",
  },

  cropHeroRadius: {
    borderRadius: 29,
  },

  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.34)",
  },

  cropHeroContent: {
    padding: 19,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  heroCaption: {
    color: "#64746A",
    fontSize: 10,
    fontWeight: "800",
  },

  heroCropName: {
    color: "#216A30",
    fontSize: 30,
    fontWeight: "900",
    marginTop: 1,
  },

  heroVariety: {
    color: "#637169",
    fontSize: 11,
    fontWeight: "700",
  },

  heroStatus: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    marginRight: 6,
  },

  heroStatusText: {
    fontSize: 10,
    fontWeight: "900",
  },

  heroFooter: {
    paddingHorizontal: 14,
    paddingBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  updatePill: {
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  updateIcon: {
    color: "#348041",
    fontSize: 14,
    marginRight: 4,
  },

  updateText: {
    color: "#5F7065",
    fontSize: 9,
    fontWeight: "800",
  },

  aiPill: {
    backgroundColor: "rgba(255,255,255,0.9)",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  aiCheck: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#31803E",
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 14,
    fontSize: 8,
    fontWeight: "900",
    marginRight: 5,
  },

  aiText: {
    color: "#5C7061",
    fontSize: 9,
    fontWeight: "900",
  },


  /* ================= RISK CARD ================= */

  riskCard: {
    marginHorizontal: 18,
    marginTop: -13,
    backgroundColor: "#FFFFFF",
    borderRadius: 29,
    padding: 19,
    elevation: 8,
    shadowColor: "#142719",
    shadowOpacity: 0.09,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 6,
    },
  },

  riskCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  cardEyebrow: {
    color: "#A0AAA3",
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
  },

  cardTitle: {
    color: "#203928",
    fontSize: 19,
    fontWeight: "900",
    marginTop: 2,
  },

  riskPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 12,
  },

  riskPillDot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    marginRight: 5,
  },

  riskPillText: {
    fontSize: 9,
    fontWeight: "900",
  },


  /* SCORE */

  scoreArea: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 21,
  },

  scoreOuter: {
    width: 132,
    height: 132,
    borderRadius: 70,
    borderWidth: 5,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FAFBF9",
  },

  scoreMiddle: {
    width: 111,
    height: 111,
    borderRadius: 60,
    borderWidth: 6,
    alignItems: "center",
    justifyContent: "center",
  },

  scoreInner: {
    width: 88,
    height: 88,
    borderRadius: 48,
    backgroundColor: "#F7F9F6",
    alignItems: "center",
    justifyContent: "center",
  },

  scoreNumber: {
    fontSize: 31,
    fontWeight: "900",
    lineHeight: 34,
  },

  scorePercent: {
    color: "#879189",
    fontSize: 10,
    fontWeight: "800",
    marginTop: -3,
  },

  scoreLabel: {
    color: "#9AA49D",
    fontSize: 8,
    fontWeight: "800",
    marginTop: 2,
  },

  scoreInfo: {
    flex: 1,
    marginLeft: 17,
  },

  scoreInfoTitle: {
    color: "#89948D",
    fontSize: 10,
    fontWeight: "700",
  },

  scoreRisk: {
    fontSize: 23,
    fontWeight: "900",
    marginTop: 1,
  },

  scoreDescription: {
    color: "#66736A",
    fontSize: 10,
    lineHeight: 15,
    marginTop: 5,
  },

  confidence: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  confidenceIcon: {
    width: 15,
    height: 15,
    borderRadius: 5,
    backgroundColor: "#EAF5EB",
    color: "#388144",
    fontSize: 9,
    fontWeight: "900",
    textAlign: "center",
    lineHeight: 15,
  },

  confidenceText: {
    color: "#5D7C63",
    fontSize: 8,
    fontWeight: "800",
    marginLeft: 5,
  },


  /* NEXT */

  nextBox: {
    marginTop: 18,
    padding: 11,
    borderRadius: 17,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
  },

  nextIcon: {
    width: 32,
    height: 32,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },

  nextIconText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "900",
  },

  nextTextContainer: {
    flex: 1,
    marginLeft: 9,
  },

  nextTitle: {
    fontSize: 10,
    fontWeight: "900",
  },

  nextText: {
    color: "#6D776F",
    fontSize: 9,
    marginTop: 2,
    lineHeight: 13,
  },


  /* ================= SECTION ================= */

  sectionHeader: {
    marginHorizontal: 20,
    marginTop: 29,
    marginBottom: 13,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },

  sectionEyebrow: {
    color: "#9BA69F",
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
  },

  sectionTitle: {
    color: "#203928",
    fontSize: 18,
    fontWeight: "900",
    marginTop: 2,
  },

  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EAF5EB",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 9,
  },

  liveDot: {
    width: 5,
    height: 5,
    borderRadius: 5,
    backgroundColor: "#3D9149",
    marginRight: 4,
  },

  liveText: {
    color: "#43804C",
    fontSize: 7,
    fontWeight: "900",
  },


  /* ================= FACTORS ================= */

  factorGrid: {
    marginHorizontal: 18,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  factorCard: {
    width: "48.3%",
    height: 145,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 14,
    marginBottom: 11,
    elevation: 3,
    shadowColor: "#17291B",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  factorHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  factorIconBox: {
    width: 41,
    height: 41,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  factorEmoji: {
    fontSize: 19,
  },

  factorIndicator: {
    width: 20,
    height: 20,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },

  factorIndicatorDot: {
    width: 5,
    height: 5,
    borderRadius: 5,
  },

  factorEnglish: {
    color: "#A1AAA4",
    fontSize: 7,
    fontWeight: "800",
    marginTop: 8,
  },

  factorTitle: {
    color: "#627067",
    fontSize: 10,
    fontWeight: "800",
    marginTop: 1,
  },

  factorValue: {
    fontSize: 19,
    fontWeight: "900",
    marginTop: 2,
  },

  factorBottomLine: {
    height: 4,
    backgroundColor: "#EFF2EF",
    borderRadius: 5,
    marginTop: 9,
    overflow: "hidden",
  },

  factorBottomFill: {
    height: 4,
    width: "68%",
    borderRadius: 5,
  },


  /* ================= SYMPTOMS ================= */

  symptomCard: {
    marginHorizontal: 18,
    marginTop: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 18,
    elevation: 4,
    shadowColor: "#17291B",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  symptomHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  symptomCount: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "#F1F6F1",
    alignItems: "center",
    justifyContent: "center",
  },

  symptomCountNumber: {
    color: "#338041",
    fontSize: 15,
    fontWeight: "900",
  },

  symptomCountLabel: {
    color: "#93A097",
    fontSize: 7,
    fontWeight: "700",
    marginTop: -1,
  },

  symptomSubtext: {
    color: "#8B968F",
    fontSize: 9,
    marginTop: 3,
    marginBottom: 7,
  },

  symptomsList: {
    marginTop: 2,
  },

  diseaseItem: {
    minHeight: 68,
    borderTopWidth: 1,
    borderTopColor: "#F0F2F0",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },

  symptomNumber: {
    width: 25,
    height: 25,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },

  symptomNumberText: {
    fontSize: 10,
    fontWeight: "900",
  },

  symptomImageBox: {
    width: 40,
    height: 40,
    borderRadius: 13,
    overflow: "hidden",
    marginLeft: 8,
    marginRight: 9,
  },

  symptomImage: {
    width: "100%",
    height: "100%",
  },

  diseaseContent: {
    flex: 1,
  },

  diseaseTitle: {
    color: "#294A31",
    fontSize: 12,
    fontWeight: "900",
    lineHeight: 16,
  },

  diseaseDescription: {
    color: "#9AA39D",
    fontSize: 8,
    marginTop: 3,
  },

  diseaseRisk: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    marginLeft: 5,
  },

  diseaseRiskDot: {
    width: 5,
    height: 5,
    borderRadius: 5,
    marginRight: 4,
  },

  diseaseRiskText: {
    fontSize: 8,
    fontWeight: "900",
  },

  emptySymptoms: {
    paddingVertical: 20,
    alignItems: "center",
  },

  emptyText: {
    color: "#8D9891",
    fontSize: 11,
  },


  /* ================= SOLUTION ================= */

  solutionCard: {
    marginHorizontal: 18,
    marginTop: 16,
    backgroundColor: "#E9F5EA",
    borderRadius: 27,
    padding: 18,
    borderWidth: 1,
    borderColor: "#D6EAD7",
  },

  solutionTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  solutionIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: "#277D35",
    alignItems: "center",
    justifyContent: "center",
  },

  solutionIconText: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
  },

  solutionText: {
    flex: 1,
    marginLeft: 11,
  },

  solutionTitle: {
    color: "#21652A",
    fontSize: 18,
    fontWeight: "900",
  },

  solutionDescription: {
    color: "#647267",
    fontSize: 10,
    lineHeight: 15,
    marginTop: 3,
  },

  solutionButton: {
    height: 51,
    backgroundColor: "#257832",
    borderRadius: 16,
    marginTop: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },

  solutionButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },

  solutionArrow: {
    width: 28,
    height: 28,
    borderRadius: 9,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 9,
  },

  solutionArrowText: {
    color: "#FFFFFF",
    fontSize: 17,
  },


  /* ================= INFO ================= */

  infoCard: {
    marginHorizontal: 18,
    marginTop: 14,
    padding: 13,
    borderRadius: 21,
    backgroundColor: "#FFF9E9",
    borderWidth: 1,
    borderColor: "#F3E6C4",
    flexDirection: "row",
    alignItems: "center",
  },

  infoIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: "#FFF0C7",
    alignItems: "center",
    justifyContent: "center",
  },

  infoEmoji: {
    fontSize: 17,
  },

  infoContent: {
    flex: 1,
    marginHorizontal: 9,
  },

  infoTitle: {
    color: "#735A20",
    fontSize: 10,
    fontWeight: "900",
  },

  infoText: {
    color: "#908469",
    fontSize: 8,
    lineHeight: 13,
    marginTop: 2,
  },

  infoSettings: {
    color: "#2C7937",
    fontSize: 10,
    fontWeight: "900",
  },


  /* ================= BOTTOM NAV ================= */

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
    elevation: 9,
    shadowColor: "#152719",
    shadowOpacity: 0.10,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 5,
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
    color: "#56805D",
  },

  navText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#65796B",
    marginTop: 2,
  },

  reportButton: {
    width: 68,
    height: 58,
    borderRadius: 20,
    backgroundColor: "#24852F",
    alignItems: "center",
    justifyContent: "center",
    marginTop: -22,
    borderWidth: 4,
    borderColor: "#F5F7F3",
    elevation: 6,
  },

  reportIcon: {
    color: "#FFFFFF",
    fontSize: 22,
  },

  reportText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "900",
    marginTop: 1,
  },

});

export default RiskDetailsScreen;

