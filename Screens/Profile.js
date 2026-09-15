import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  SafeAreaView,
} from "react-native";
import React from "react";

const Profile = ({ navigation }) => {
  const SettingItem = ({
    image,
    title,
    subtitle,
    rightText,
    onPress,
    danger = false,
  }) => (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={[
        styles.settingItem,
        danger && styles.dangerItem,
      ]}
    >
      <View
        style={[
          styles.settingIconBox,
          danger && styles.dangerIconBox,
        ]}
      >
        {image ? (
          <Image
            source={image}
            resizeMode="cover"
            style={styles.settingIcon}
          />
        ) : (
          <Text style={styles.logoutIcon}>↪</Text>
        )}
      </View>

      <View style={styles.settingContent}>
        <Text
          style={[
            styles.settingTitle,
            danger && styles.dangerTitle,
          ]}
        >
          {title}
        </Text>

        <Text style={styles.settingSubtitle}>{subtitle}</Text>
      </View>

      {rightText ? (
        <Text style={styles.rightText}>{rightText}</Text>
      ) : (
        <Text
          style={[
            styles.chevron,
            danger && styles.dangerChevron,
          ]}
        >
          ›
        </Text>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >

          {/* HEADER */}
          <View style={styles.header}>
            <View>
              <Text style={styles.headerSmall}>कृषिAlert</Text>
              <Text style={styles.headerTitle}>मेरी प्रोफ़ाइल</Text>
            </View>

            <TouchableOpacity
              onPress={() => navigation.navigate("Sahayta")}
              style={styles.helpButton}
            >
              <Text style={styles.helpIcon}>?</Text>
            </TouchableOpacity>
          </View>

          {/* PROFILE CARD */}
          <View style={styles.profileCard}>

            <View style={styles.profileTop}>

              <View style={styles.avatarOuter}>
                <Image
                  source={require("../assets/profile.jpeg")}
                  resizeMode="cover"
                  style={styles.avatar}
                />

                <View style={styles.onlineDot} />
              </View>

              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>
                  शिवम कुमार
                </Text>

                <Text style={styles.profileMobile}>
                  +91 6299213491
                </Text>

                <View style={styles.locationRow}>
                  <Text style={styles.locationIcon}>⌖</Text>
                  <Text style={styles.locationText}>
                    पहाड़पुर, पूर्वी चंपारण
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={() => navigation.navigate("Editprofile")}
                style={styles.editButton}
              >
                <Text style={styles.editIcon}>✎</Text>
                <Text style={styles.editText}>संपादित करें</Text>
              </TouchableOpacity>

            </View>

            {/* PROFILE STATUS */}
            <View style={styles.profileBottom}>

              <View style={styles.statusItem}>
                <Text style={styles.statusValue}>100%</Text>
                <Text style={styles.statusLabel}>
                  प्रोफ़ाइल पूरी
                </Text>
              </View>

              <View style={styles.statusDivider} />

              <View style={styles.statusItem}>
                <Text style={styles.statusValue}>3</Text>
                <Text style={styles.statusLabel}>
                  फसलें
                </Text>
              </View>

              <View style={styles.statusDivider} />

              <View style={styles.statusItem}>
                <Text style={styles.statusValue}>12</Text>
                <Text style={styles.statusLabel}>
                  रिपोर्ट
                </Text>
              </View>

            </View>
          </View>

          {/* FARM INFORMATION */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                मेरी कृषि जानकारी
              </Text>
              <Text style={styles.sectionSubtitle}>
                आपकी फसल से जुड़ी जानकारी
              </Text>
            </View>
          </View>

          <View style={styles.card}>

            <SettingItem
              image={require("../assets/plant.jpeg")}
              title="मेरी फसल"
              subtitle="अपनी वर्तमान फसल और स्थिति देखें"
              rightText="3 फसलें"
              onPress={() => navigation.navigate("Fasalselect")}
            />

            <SettingItem
              image={require("../assets/location.jpeg")}
              title="मेरा क्षेत्र"
              subtitle="स्थान और क्षेत्र की जानकारी"
              rightText="पूर्वी चंपारण"
              onPress={() => navigation.navigate("ProfileSetup")}
            />

            <SettingItem
              image={require("../assets/calender.jpeg")}
              title="फसल का मौसम"
              subtitle="फसल के चरण और मौसम की जानकारी"
              rightText="खरीफ"
            />

          </View>

          {/* APP SETTINGS */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                ऐप सेटिंग्स
              </Text>
              <Text style={styles.sectionSubtitle}>
                ऐप को अपनी जरूरत के अनुसार बदलें
              </Text>
            </View>
          </View>

          <View style={styles.card}>

            <SettingItem
              image={require("../assets/bhasha.jpeg")}
              title="भाषा"
              subtitle="ऐप की भाषा चुनें"
              rightText="हिंदी"
            />

            <SettingItem
              image={require("../assets/notification.jpeg")}
              title="अलर्ट सेटिंग्स"
              subtitle="फसल और मौसम के अलर्ट नियंत्रित करें"
              rightText="चालू"
            />

            <SettingItem
              image={require("../assets/location.jpeg")}
              title="स्थान"
              subtitle="सटीक कृषि अलर्ट के लिए स्थान"
              rightText="चालू"
            />

          </View>

          {/* HELP & SUPPORT */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                सहायता और जानकारी
              </Text>
              <Text style={styles.sectionSubtitle}>
                किसी भी समस्या में हम आपके साथ हैं
              </Text>
            </View>
          </View>

          <View style={styles.card}>

            <SettingItem
              image={require("../assets/question.jpeg")}
              title="सहायता केंद्र"
              subtitle="सवालों के जवाब और मदद पाएं"
              onPress={() => navigation.navigate("Sahayta")}
            />

            <SettingItem
              image={require("../assets/contact.jpeg")}
              title="हमसे संपर्क करें"
              subtitle="सहायता टीम से संपर्क करें"
            />

            <SettingItem
              image={require("../assets/info.jpeg")}
              title="KrishiAlert के बारे में"
              subtitle="ऐप और हमारी सेवाओं के बारे में जानें"
            />

          </View>

          {/* FEEDBACK */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => navigation.navigate("Feedback")}
            style={styles.feedbackCard}
          >
            <View style={styles.feedbackIconBox}>
              <Image
                source={require("../assets/rating.jpeg")}
                resizeMode="cover"
                style={styles.feedbackIcon}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.feedbackTitle}>
                अपना अनुभव बताएं
              </Text>

              <Text style={styles.feedbackSubtitle}>
                आपके सुझाव से KrishiAlert और बेहतर बनेगा
              </Text>
            </View>

            <View style={styles.feedbackArrow}>
              <Text style={styles.feedbackArrowText}>→</Text>
            </View>
          </TouchableOpacity>

          {/* LOGOUT */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.logoutButton}
          >
            <View style={styles.logoutCircle}>
              <Text style={styles.logoutSymbol}>↪</Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.logoutTitle}>
                लॉगआउट
              </Text>
              <Text style={styles.logoutSubtitle}>
                इस डिवाइस से अपना अकाउंट हटाएं
              </Text>
            </View>

            <Text style={styles.logoutArrow}>›</Text>
          </TouchableOpacity>

          {/* VERSION */}
          <View style={styles.versionBox}>
            <Text style={styles.versionText}>
              KrishiAlert
            </Text>
            <Text style={styles.versionNumber}>
              Version 1.0.0 • Made for Farmers 🌱
            </Text>
          </View>

          <View style={{ height: 10 }} />

        </ScrollView>

        {/* COMMON FOOTER */}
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
              style={styles.navItem}
            >
              <Text style={styles.navIcon}>⎘</Text>
              <Text style={styles.navText}>इतिहास</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate("Profile")}
              style={[styles.navItem, styles.activeNavItem]}
            >
              <Text style={styles.activeNavIcon}>☻</Text>
              <Text style={styles.activeNavText}>
                प्रोफ़ाइल
              </Text>
            </TouchableOpacity>

          </View>
        </View>

      </View>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F7F3",
  },

  container: {
    flex: 1,
    backgroundColor: "#F5F7F3",
  },

  scrollContent: {
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 20,
  },

  /* HEADER */

  header: {
    height: 65,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerSmall: {
    fontSize: 10,
    fontWeight: "800",
    color: "#4D9257",
    letterSpacing: 0.5,
  },

  headerTitle: {
    fontSize: 23,
    fontWeight: "900",
    color: "#17391D",
    marginTop: 2,
  },

  helpButton: {
    height: 43,
    width: 43,
    borderRadius: 15,
    backgroundColor: "#EAF5E8",
    alignItems: "center",
    justifyContent: "center",
  },

  helpIcon: {
    fontSize: 19,
    fontWeight: "900",
    color: "#277832",
  },

  /* PROFILE */

  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 15,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 9,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  profileTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatarOuter: {
    height: 76,
    width: 76,
    borderRadius: 25,
    padding: 3,
    backgroundColor: "#E5F3E3",
    position: "relative",
  },

  avatar: {
    height: "100%",
    width: "100%",
    borderRadius: 22,
  },

  onlineDot: {
    position: "absolute",
    height: 13,
    width: 13,
    borderRadius: 7,
    backgroundColor: "#35A744",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    right: 1,
    bottom: 2,
  },

  profileInfo: {
    flex: 1,
    marginLeft: 12,
  },

  profileName: {
    fontSize: 18,
    fontWeight: "900",
    color: "#193B1F",
  },

  profileMobile: {
    fontSize: 11,
    color: "#718073",
    fontWeight: "600",
    marginTop: 3,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },

  locationIcon: {
    fontSize: 15,
    color: "#368040",
    marginRight: 4,
  },

  locationText: {
    fontSize: 10,
    color: "#718073",
    fontWeight: "600",
  },

  editButton: {
    height: 39,
    paddingHorizontal: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#CDE3CB",
    backgroundColor: "#F5FAF4",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },

  editIcon: {
    fontSize: 14,
    color: "#267B31",
    marginRight: 4,
  },

  editText: {
    fontSize: 10,
    fontWeight: "900",
    color: "#267B31",
  },

  profileBottom: {
    marginTop: 15,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: "#EEF2EE",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },

  statusItem: {
    alignItems: "center",
    flex: 1,
  },

  statusValue: {
    fontSize: 15,
    fontWeight: "900",
    color: "#287832",
  },

  statusLabel: {
    fontSize: 9,
    color: "#829084",
    fontWeight: "700",
    marginTop: 2,
  },

  statusDivider: {
    height: 28,
    width: 1,
    backgroundColor: "#E7ECE7",
  },

  /* SECTION */

  sectionHeader: {
    marginTop: 21,
    marginBottom: 9,
    paddingHorizontal: 3,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: "#24452A",
  },

  sectionSubtitle: {
    fontSize: 10,
    color: "#829084",
    marginTop: 3,
  },

  /* CARD */

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  settingItem: {
    minHeight: 67,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#F0F3EF",
  },

  settingIconBox: {
    height: 40,
    width: 40,
    borderRadius: 13,
    backgroundColor: "#F0F7EE",
    alignItems: "center",
    justifyContent: "center",
  },

  settingIcon: {
    height: 29,
    width: 29,
    borderRadius: 8,
  },

  settingContent: {
    flex: 1,
    marginLeft: 11,
  },

  settingTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: "#29412D",
  },

  settingSubtitle: {
    fontSize: 9.5,
    color: "#879288",
    marginTop: 3,
    fontWeight: "600",
  },

  rightText: {
    maxWidth: 90,
    fontSize: 9,
    fontWeight: "800",
    color: "#6E8271",
    textAlign: "right",
  },

  chevron: {
    fontSize: 23,
    color: "#A0ADA2",
    marginLeft: 7,
  },

  /* FEEDBACK */

  feedbackCard: {
    marginTop: 20,
    padding: 14,
    borderRadius: 20,
    backgroundColor: "#EAF6E8",
    flexDirection: "row",
    alignItems: "center",
  },

  feedbackIconBox: {
    height: 47,
    width: 47,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  feedbackIcon: {
    height: 32,
    width: 32,
    borderRadius: 8,
  },

  feedbackTitle: {
    fontSize: 13,
    fontWeight: "900",
    color: "#245E2B",
  },

  feedbackSubtitle: {
    fontSize: 9.5,
    color: "#66806A",
    marginTop: 4,
    lineHeight: 14,
  },

  feedbackArrow: {
    height: 35,
    width: 35,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  feedbackArrowText: {
    fontSize: 18,
    color: "#2B8035",
    fontWeight: "900",
  },

  /* LOGOUT */

  logoutButton: {
    marginTop: 12,
    minHeight: 67,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "#FFF3F1",
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F8DAD6",
  },

  logoutCircle: {
    height: 40,
    width: 40,
    borderRadius: 13,
    backgroundColor: "#FFE3DF",
    alignItems: "center",
    justifyContent: "center",
  },

  logoutSymbol: {
    fontSize: 22,
    color: "#D94A3D",
    fontWeight: "900",
  },

  logoutTitle: {
    fontSize: 13,
    fontWeight: "900",
    color: "#C83E34",
  },

  logoutSubtitle: {
    fontSize: 9.5,
    color: "#8D7774",
    marginTop: 3,
  },

  logoutArrow: {
    fontSize: 23,
    color: "#D56A61",
  },

  /* VERSION */

  versionBox: {
    alignItems: "center",
    marginTop: 22,
  },

  versionText: {
    fontSize: 12,
    fontWeight: "900",
    color: "#5D7561",
  },

  versionNumber: {
    fontSize: 9,
    color: "#9AA59C",
    marginTop: 3,
  },

  /* FOOTER */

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

  dangerItem: {
    backgroundColor: "#FFF9F8",
  },

  dangerIconBox: {
    backgroundColor: "#FFE8E5",
  },

  dangerTitle: {
    color: "#C84339",
  },

  dangerChevron: {
    color: "#D76B62",
  },

  logoutIcon: {
    fontSize: 21,
    color: "#D94A3D",
    fontWeight: "900",
  },
});