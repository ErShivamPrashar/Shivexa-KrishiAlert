// CropSelectScreen.js

import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from "react-native";

const crops = [
  {
    name: "धान (चावल)",
    image: require("../assets/info.jpeg"),
  },
  {
    name: "गेहूं",
    image: require("../assets/info.jpeg"),
  },
  {
    name: "मक्का",
    image: require("../assets/info.jpeg"),
  },
];

export default function CropSelectScreen({ navigation }) {
  const [selected, setSelected] = useState(0);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* TOP BAR */}
        <View style={styles.topRow}>

          <TouchableOpacity
            onPress={() => navigation.navigate("Home")}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Text style={styles.back}>‹</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("Sahayta")}
            style={styles.helpWrap}
            activeOpacity={0.7}
          >
            <View style={styles.helpCircle}>
              <Text style={styles.helpCircleText}>?</Text>
            </View>

            <Text style={styles.helpText}>मदद</Text>
          </TouchableOpacity>

        </View>

        {/* HERO */}
        <View style={styles.hero}>

          <View style={styles.heroText}>

            <View style={styles.smallBadge}>
              <Text style={styles.smallBadgeText}>
                🌱 KRISHIALERT
              </Text>
            </View>

            <Text style={styles.title}>
              अपनी फसल चुनें
            </Text>

            <Text style={styles.subtitle}>
              अपनी उगाई हुई फसल चुनें
            </Text>

            <Text style={styles.subtitle}>
              ताकि आपको सही जानकारी मिले।
            </Text>

          </View>

          <View style={styles.heroImageContainer}>
            <Image
              source={require("../assets/info.jpeg")}
              style={styles.heroImage}
            />
          </View>

        </View>

        {/* SEARCH */}
        <View style={styles.searchBox}>

          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            placeholder="फसल खोजें..."
            placeholderTextColor="#9AA39A"
            style={styles.searchInput}
          />

        </View>

        {/* SECTION HEADER */}
        <View style={styles.sectionHeader}>

          <View>
            <Text style={styles.sectionTitle}>
              आपकी फसल
            </Text>

            <Text style={styles.sectionSubTitle}>
              अभी उपलब्ध फसलें
            </Text>
          </View>

          <View style={styles.countBadge}>
            <Text style={styles.countText}>3</Text>
          </View>

        </View>

        {/* CROP GRID */}
        <View style={styles.grid}>

          {crops.map((item, index) => {

            const active = selected === index;

            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.card,
                  active && styles.activeCard,
                ]}
                onPress={() => setSelected(index)}
                activeOpacity={0.88}
              >

                <View style={styles.imageWrapper}>

                  <Image
                    source={item.image}
                    style={styles.cropImage}
                  />

                  {active && (
                    <View style={styles.tick}>
                      <Text style={styles.tickText}>✓</Text>
                    </View>
                  )}

                </View>

                <Text
                  style={[
                    styles.cropName,
                    active && styles.activeCropName,
                  ]}
                >
                  {item.name}
                </Text>

                {active ? (
                  <Text style={styles.selectedText}>
                    चयनित
                  </Text>
                ) : (
                  <Text style={styles.selectText}>
                    चुनें
                  </Text>
                )}

              </TouchableOpacity>
            );
          })}

        </View>

        {/* SELECTED CROP */}
        <View style={styles.selectedBox}>

          <View style={styles.selectedIcon}>
            <Text style={styles.selectedIconText}>✓</Text>
          </View>

          <View style={styles.selectedInfo}>

            <Text style={styles.selectedLabel}>
              चुनी गई फसल
            </Text>

            <Text style={styles.selectedCrop}>
              {crops[selected].name}
            </Text>

          </View>

          <View style={styles.readyBadge}>
            <Text style={styles.readyText}>
              तैयार
            </Text>
          </View>

        </View>

        {/* INFO CARD */}
        <View style={styles.infoBox}>

          <View style={styles.infoIconBox}>
            <Text style={styles.infoLeaf}>
              🌱
            </Text>
          </View>

          <View style={styles.infoContent}>

            <Text style={styles.infoTitle}>
              सही फसल चुनना क्यों जरूरी है?
            </Text>

            <Text style={styles.infoText}>
              आपकी फसल के अनुसार मौसम, रोग, कीट और
            </Text>

            <Text style={styles.infoText}>
              समाधान की जानकारी अलग-अलग होती है।
            </Text>

          </View>

        </View>

        {/* CONTINUE BUTTON */}
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.85}
          onPress={() => {
            console.log(
              "Selected Crop:",
              crops[selected].name
            );
          }}
        >

          <Text style={styles.buttonText}>
            आगे बढ़ें
          </Text>

          <View style={styles.arrowCircle}>
            <Text style={styles.buttonArrow}>
              →
            </Text>
          </View>

        </TouchableOpacity>

        <View style={{ height: 10 }} />

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F6F8F3",
  },

  scrollContent: {
    paddingBottom: 20,
  },

  /* TOP */

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingTop: 8,
    marginTop: 28,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",

    elevation: 3,

    shadowColor: "#1B3B20",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  back: {
    fontSize: 36,
    lineHeight: 40,
    color: "#174B22",
    marginTop: -4,
  },

  helpWrap: {
    alignItems: "center",
  },

  helpCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",

    borderWidth: 1,
    borderColor: "#CFE0CB",

    elevation: 2,
  },

  helpCircleText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#267332",
  },

  helpText: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: "600",
    color: "#667267",
  },

  /* HERO */

  hero: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    marginTop: 12,
  },

  heroText: {
    flex: 1,
    paddingRight: 5,
  },

  smallBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#EAF5E8",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
    marginBottom: 9,
  },

  smallBadgeText: {
    fontSize: 9,
    fontWeight: "800",
    color: "#267332",
    letterSpacing: 0.4,
  },

  title: {
    fontSize: 27,
    fontWeight: "800",
    color: "#173F20",
    letterSpacing: -0.4,
  },

  subtitle: {
    fontSize: 13,
    color: "#6B756A",
    marginTop: 4,
    lineHeight: 20,
  },

  heroImageContainer: {
    width: 145,
    height: 145,
    alignItems: "center",
    justifyContent: "center",
  },

  heroImage: {
    width: 145,
    height: 145,
    resizeMode: "contain",
  },

  /* SEARCH */

  searchBox: {
    flexDirection: "row",
    alignItems: "center",

    marginHorizontal: 18,
    marginTop: 5,

    height: 56,

    backgroundColor: "#FFFFFF",

    borderRadius: 17,

    paddingHorizontal: 15,

    borderWidth: 1,
    borderColor: "#E4E9E1",

    elevation: 3,

    shadowColor: "#203B23",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  searchIcon: {
    fontSize: 23,
    color: "#728071",
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#263A29",
  },

  /* SECTION */

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    marginHorizontal: 18,
    marginTop: 23,
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#1C4725",
  },

  sectionSubTitle: {
    fontSize: 11,
    color: "#7A8379",
    marginTop: 2,
  },

  countBadge: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: "#EAF4E7",
    alignItems: "center",
    justifyContent: "center",
  },

  countText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#277132",
  },

  /* CROP GRID */

  grid: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 18,
  },

  card: {
    width: "31.5%",
    backgroundColor: "#FFFFFF",

    borderRadius: 18,

    padding: 8,

    borderWidth: 1,
    borderColor: "#E6EAE3",

    elevation: 3,

    shadowColor: "#203B23",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  activeCard: {
    borderWidth: 1.5,
    borderColor: "#2D8738",
    backgroundColor: "#F8FCF6",

    elevation: 5,

    shadowOpacity: 0.1,
  },

  imageWrapper: {
    width: "100%",
    height: 98,
    borderRadius: 13,
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#EEF3EA",
  },

  cropImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },

  tick: {
    position: "absolute",
    top: 7,
    right: 7,

    width: 25,
    height: 25,

    borderRadius: 13,

    backgroundColor: "#23812F",

    alignItems: "center",
    justifyContent: "center",

    borderWidth: 2,
    borderColor: "#FFFFFF",
  },

  tickText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },

  cropName: {
    marginTop: 9,
    fontSize: 13,
    fontWeight: "700",
    color: "#304432",
    textAlign: "center",
  },

  activeCropName: {
    color: "#196527",
  },

  selectText: {
    marginTop: 4,
    textAlign: "center",
    fontSize: 10,
    color: "#8A9389",
    fontWeight: "600",
  },

  selectedText: {
    marginTop: 4,
    textAlign: "center",
    fontSize: 10,
    color: "#23812F",
    fontWeight: "800",
  },

  /* SELECTED CROP */

  selectedBox: {
    flexDirection: "row",
    alignItems: "center",

    marginHorizontal: 18,
    marginTop: 15,

    backgroundColor: "#FFFFFF",

    borderRadius: 17,

    padding: 12,

    borderWidth: 1,
    borderColor: "#DCE7D9",

    elevation: 2,

    shadowColor: "#203B23",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  selectedIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,

    backgroundColor: "#E9F6E7",

    alignItems: "center",
    justifyContent: "center",
  },

  selectedIconText: {
    color: "#23812F",
    fontSize: 17,
    fontWeight: "900",
  },

  selectedInfo: {
    flex: 1,
    marginLeft: 11,
  },

  selectedLabel: {
    fontSize: 10,
    color: "#7A847A",
    fontWeight: "600",
  },

  selectedCrop: {
    fontSize: 15,
    color: "#1C5125",
    fontWeight: "800",
    marginTop: 2,
  },

  readyBadge: {
    backgroundColor: "#EEF7EC",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 9,
  },

  readyText: {
    fontSize: 10,
    color: "#277332",
    fontWeight: "800",
  },

  /* INFO */

  infoBox: {
    flexDirection: "row",

    marginHorizontal: 18,
    marginTop: 12,

    backgroundColor: "#EEF6EB",

    borderRadius: 18,

    padding: 14,

    borderWidth: 1,
    borderColor: "#D9E7D5",
  },

  infoIconBox: {
    width: 43,
    height: 43,
    borderRadius: 14,

    backgroundColor: "#FFFFFF",

    alignItems: "center",
    justifyContent: "center",

    marginRight: 11,
  },

  infoLeaf: {
    fontSize: 23,
  },

  infoContent: {
    flex: 1,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#23482A",
    marginBottom: 5,
  },

  infoText: {
    fontSize: 12,
    color: "#69746A",
    lineHeight: 18,
  },

  /* BUTTON */

  button: {
    marginHorizontal: 18,
    marginTop: 18,

    height: 56,

    borderRadius: 18,

    backgroundColor: "#217A2C",

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    elevation: 5,

    shadowColor: "#175820",
    shadowOpacity: 0.18,
    shadowRadius: 9,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },

  arrowCircle: {
    position: "absolute",
    right: 9,

    width: 38,
    height: 38,

    borderRadius: 13,

    backgroundColor: "rgba(255,255,255,0.16)",

    alignItems: "center",
    justifyContent: "center",
  },

  buttonArrow: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "700",
  },

});