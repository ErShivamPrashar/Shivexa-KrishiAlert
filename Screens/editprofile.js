import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

const ProfileSetupScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [village, setVillage] = useState("");

  const [openDropdown, setOpenDropdown] = useState(null);

  const states = ["बिहार", "उत्तर प्रदेश", "झारखंड", "पश्चिम बंगाल"];

  const districts = {
    बिहार: ["पूर्वी चंपारण", "पश्चिमी चंपारण", "मुजफ्फरपुर", "पटना"],
    "उत्तर प्रदेश": ["लखनऊ", "गोरखपुर", "वाराणसी", "प्रयागराज"],
    झारखंड: ["रांची", "धनबाद", "बोकारो", "जमशेदपुर"],
    "पश्चिम बंगाल": ["कोलकाता", "मालदा", "मुर्शिदाबाद", "नदिया"],
  };

  const villages = {
    "पूर्वी चंपारण": ["पहाड़पुर", "मोतिहारी", "अरेराज", "हरसिद्धि"],
    "पश्चिमी चंपारण": ["बेतिया", "नरकटियागंज", "बगहा"],
    मुजफ्फरपुर: ["मुशहरी", "कुढ़नी", "सकरा"],
    पटना: ["फुलवारी", "दानापुर", "बख्तियारपुर"],
  };

  const currentDistricts = districts[state] || [];
  const currentVillages = villages[district] || [];

  const selectState = (value) => {
    setState(value);
    setDistrict("");
    setVillage("");
    setOpenDropdown(null);
  };

  const selectDistrict = (value) => {
    setDistrict(value);
    setVillage("");
    setOpenDropdown(null);
  };

  const selectVillage = (value) => {
    setVillage(value);
    setOpenDropdown(null);
  };

  const DropdownField = ({
    label,
    icon,
    value,
    placeholder,
    type,
    options,
    disabled = false,
    onSelect,
  }) => {
    const isOpen = openDropdown === type;

    return (
      <View style={styles.fieldWrapper}>
        <Text style={styles.label}>
          {label} <Text style={styles.required}>*</Text>
        </Text>

        <TouchableOpacity
          activeOpacity={0.8}
          disabled={disabled}
          onPress={() =>
            setOpenDropdown(isOpen ? null : type)
          }
          style={[
            styles.dropdownButton,
            disabled && styles.disabledField,
          ]}
        >
          <View style={styles.leftField}>
            <View style={styles.iconBox}>
              <Text style={styles.icon}>{icon}</Text>
            </View>

            <Text
              style={[
                styles.dropdownText,
                !value && styles.placeholder,
              ]}
            >
              {value || placeholder}
            </Text>
          </View>

          <Text style={styles.arrow}>
            {isOpen ? "⌃" : "⌄"}
          </Text>
        </TouchableOpacity>

        {isOpen && !disabled && (
          <View style={styles.dropdownMenu}>
            {options.length > 0 ? (
              options.map((item, index) => (
                <TouchableOpacity
                  key={index}
                  activeOpacity={0.7}
                  onPress={() => onSelect(item)}
                  style={[
                    styles.option,
                    value === item && styles.selectedOption,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionText,
                      value === item && styles.selectedOptionText,
                    ]}
                  >
                    {item}
                  </Text>

                  {value === item && (
                    <Text style={styles.check}>✓</Text>
                  )}
                </TouchableOpacity>
              ))
            ) : (
              <Text style={styles.noOption}>
                पहले पिछला विकल्प चुनें
              </Text>
            )}
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.container}>

          {/* HEADER */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
            >
              <Text style={styles.backIcon}>‹</Text>
            </TouchableOpacity>

            <View style={styles.headerCenter}>
              <Text style={styles.headerTitle}>प्रोफ़ाइल सेटअप</Text>
              <Text style={styles.headerSub}>
                अपनी जानकारी पूरी करें
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => navigation.navigate("Sahayta")}
              style={styles.helpButton}
            >
              <Text style={styles.helpIcon}>?</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}
          >

            {/* HERO */}
            <View style={styles.heroCard}>
              <View style={styles.heroTop}>
                <View style={styles.heroIconBox}>
                  <Text style={styles.heroIcon}>👨‍🌾</Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.heroTitle}>
                    अपनी प्रोफाइल पूरी करें
                  </Text>
                  <Text style={styles.heroSubtitle}>
                    सही जानकारी से आपको बेहतर कृषि अलर्ट मिलेंगे
                  </Text>
                </View>
              </View>

              <View style={styles.progressRow}>
                <View style={styles.progressTrack}>
                  <View style={styles.progressFill} />
                </View>
                <Text style={styles.progressText}>1/1</Text>
              </View>
            </View>

            {/* FORM */}
            <View style={styles.formCard}>

              <Text style={styles.sectionTitle}>
                व्यक्तिगत जानकारी
              </Text>

              {/* NAME */}
              <View style={styles.fieldWrapper}>
                <Text style={styles.label}>
                  नाम <Text style={styles.required}>*</Text>
                </Text>

                <View style={styles.inputBox}>
                  <View style={styles.iconBox}>
                    <Text style={styles.icon}>👤</Text>
                  </View>

                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder="अपना पूरा नाम लिखें"
                    placeholderTextColor="#9BA89D"
                    style={styles.input}
                  />
                </View>
              </View>

              {/* MOBILE */}
              <View style={styles.fieldWrapper}>
                <Text style={styles.label}>
                  मोबाइल नंबर <Text style={styles.required}>*</Text>
                </Text>

                <View style={styles.inputBox}>
                  <View style={styles.iconBox}>
                    <Text style={styles.icon}>📱</Text>
                  </View>

                  <Text style={styles.prefix}>+91</Text>

                  <TextInput
                    value={mobile}
                    onChangeText={setMobile}
                    placeholder="10 अंकों का मोबाइल नंबर"
                    placeholderTextColor="#9BA89D"
                    keyboardType="phone-pad"
                    maxLength={10}
                    style={styles.input}
                  />
                </View>
              </View>

              {/* STATE DROPDOWN */}
              <DropdownField
                label="राज्य"
                icon="📍"
                value={state}
                placeholder="राज्य चुनें"
                type="state"
                options={states}
                onSelect={selectState}
              />

              {/* DISTRICT DROPDOWN */}
              <DropdownField
                label="जिला"
                icon="🏙️"
                value={district}
                placeholder="जिला चुनें"
                type="district"
                options={currentDistricts}
                disabled={!state}
                onSelect={selectDistrict}
              />

              {/* VILLAGE DROPDOWN */}
              <DropdownField
                label="ग्राम / शहर"
                icon="🏡"
                value={village}
                placeholder="ग्राम या शहर चुनें"
                type="village"
                options={currentVillages}
                disabled={!district}
                onSelect={selectVillage}
              />

              {/* LOCATION INFO */}
              <View style={styles.infoCard}>
                <View style={styles.infoIconBox}>
                  <Text style={styles.infoIcon}>📍</Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.infoTitle}>
                    स्थान की जानकारी क्यों?
                  </Text>
                  <Text style={styles.infoText}>
                    आपके क्षेत्र के मौसम और फसल के अनुसार
                    सटीक अलर्ट देने के लिए।
                  </Text>
                </View>
              </View>

              {/* SECURITY */}
              <View style={styles.securityCard}>
                <Text style={styles.securityIcon}>🔒</Text>

                <View style={{ flex: 1 }}>
                  <Text style={styles.securityTitle}>
                    आपकी जानकारी सुरक्षित है
                  </Text>
                  <Text style={styles.securityText}>
                    आपकी व्यक्तिगत जानकारी सुरक्षित रखी जाती है
                    और बिना अनुमति साझा नहीं की जाती।
                  </Text>
                </View>
              </View>

              {/* BUTTON */}
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={() => {
                  navigation.replace("Profile");
                }}
                style={styles.saveButton}
              >
                <Text style={styles.saveButtonText}>
                  प्रोफ़ाइल सेव करें
                </Text>

                <Text style={styles.saveArrow}>→</Text>
              </TouchableOpacity>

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
                style={[
                  styles.navItem,
                  styles.activeNavItem,
                ]}
              >
                <Text style={styles.activeNavIcon}>☻</Text>
                <Text style={styles.activeNavText}>
                  प्रोफ़ाइल
                </Text>
              </TouchableOpacity>

            </View>
          </View>

        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F7F3",
  },

  container: {
    flex: 1,
    backgroundColor: "#F5F7F3",
  },

  header: {
    height: 72,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E8EEE7",
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#F0F6EF",
    alignItems: "center",
    justifyContent: "center",
  },

  backIcon: {
    fontSize: 34,
    color: "#277832",
    marginTop: -4,
  },

  headerCenter: {
    flex: 1,
    marginLeft: 13,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: "#173B1C",
  },

  headerSub: {
    fontSize: 11,
    color: "#7C8C7E",
    marginTop: 2,
  },

  helpButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#EEF7EC",
    alignItems: "center",
    justifyContent: "center",
  },

  helpIcon: {
    fontSize: 19,
    fontWeight: "900",
    color: "#277832",
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 25,
  },

  heroCard: {
    backgroundColor: "#267A31",
    borderRadius: 24,
    padding: 18,
    marginBottom: 15,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  heroTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  heroIconBox: {
    width: 58,
    height: 58,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  heroIcon: {
    fontSize: 30,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "900",
  },

  heroSubtitle: {
    color: "#DDF0DF",
    fontSize: 11,
    marginTop: 4,
    lineHeight: 17,
  },

  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
  },

  progressTrack: {
    flex: 1,
    height: 7,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.25)",
    overflow: "hidden",
  },

  progressFill: {
    width: "100%",
    height: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
  },

  progressText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
    marginLeft: 10,
  },

  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 17,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#18391D",
    marginBottom: 17,
  },

  fieldWrapper: {
    marginBottom: 15,
    position: "relative",
    zIndex: 10,
  },

  label: {
    fontSize: 12,
    fontWeight: "800",
    color: "#425747",
    marginBottom: 7,
  },

  required: {
    color: "#D94B3D",
  },

  inputBox: {
    height: 54,
    borderWidth: 1,
    borderColor: "#DFE8DE",
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 9,
    backgroundColor: "#FBFDFC",
  },

  iconBox: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: "#EEF7EC",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 9,
  },

  icon: {
    fontSize: 17,
  },

  input: {
    flex: 1,
    height: 52,
    fontSize: 14,
    color: "#1C3320",
    fontWeight: "600",
  },

  prefix: {
    fontSize: 14,
    fontWeight: "800",
    color: "#4D6351",
    marginRight: 4,
  },

  dropdownButton: {
    height: 54,
    borderWidth: 1,
    borderColor: "#DFE8DE",
    borderRadius: 15,
    backgroundColor: "#FBFDFC",
    paddingHorizontal: 9,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  disabledField: {
    backgroundColor: "#F3F5F3",
    opacity: 0.65,
  },

  leftField: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  dropdownText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1C3320",
  },

  placeholder: {
    color: "#9BA89D",
    fontWeight: "600",
  },

  arrow: {
    fontSize: 22,
    color: "#4E7655",
    marginRight: 7,
    marginTop: -3,
  },

  dropdownMenu: {
    marginTop: 6,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E0E9DF",
    overflow: "hidden",
    elevation: 7,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  option: {
    minHeight: 48,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F3EF",
  },

  selectedOption: {
    backgroundColor: "#EEF8ED",
  },

  optionText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#425747",
  },

  selectedOptionText: {
    color: "#23742D",
    fontWeight: "900",
  },

  check: {
    fontSize: 18,
    color: "#23742D",
    fontWeight: "900",
  },

  noOption: {
    padding: 16,
    textAlign: "center",
    color: "#8A968B",
    fontSize: 12,
    fontWeight: "600",
  },

  infoCard: {
    flexDirection: "row",
    padding: 14,
    borderRadius: 17,
    backgroundColor: "#F2F8F1",
    marginTop: 4,
    marginBottom: 12,
  },

  infoIconBox: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  infoIcon: {
    fontSize: 18,
  },

  infoTitle: {
    fontSize: 12,
    fontWeight: "900",
    color: "#285A2F",
  },

  infoText: {
    fontSize: 10,
    lineHeight: 15,
    color: "#657667",
    marginTop: 3,
  },

  securityCard: {
    flexDirection: "row",
    padding: 14,
    borderRadius: 17,
    backgroundColor: "#F8F9F8",
    borderWidth: 1,
    borderColor: "#E9EDE9",
    marginBottom: 16,
  },

  securityIcon: {
    fontSize: 19,
    marginRight: 10,
  },

  securityTitle: {
    fontSize: 11,
    fontWeight: "900",
    color: "#425747",
  },

  securityText: {
    fontSize: 9,
    lineHeight: 14,
    color: "#788479",
    marginTop: 3,
  },

  saveButton: {
    height: 55,
    borderRadius: 17,
    backgroundColor: "#247A30",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
  },

  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },

  saveArrow: {
    color: "#FFFFFF",
    fontSize: 21,
    marginLeft: 12,
  },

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
    shadowOpacity: 0.10,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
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

export default ProfileSetupScreen;