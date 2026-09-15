
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  TextInput,
} from "react-native";

const feedbackTypes = [
  {
    id: 1,
    title: "बग रिपोर्ट करें",
    icon: "🐞",
    color: "#2E7D32",
    bg: "#EEF8EE",
  },
  {
    id: 2,
    title: "सुझाव दें",
    icon: "💡",
    color: "#D99716",
    bg: "#FFF8E7",
  },
  {
    id: 3,
    title: "शिकायत करें",
    icon: "📢",
    color: "#D95C5C",
    bg: "#FFF1F1",
  },
  {
    id: 4,
    title: "अन्य",
    icon: "💬",
    color: "#777F78",
    bg: "#F3F5F3",
  },
];

const FeedbackScreen = ({ navigation }) => {
  const [selectedType, setSelectedType] = useState(1);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");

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

        {/* HEADER */}
        <View style={styles.header}>

          <TouchableOpacity
            onPress={() => navigation.navigate("Profile")}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>
              फीडबैक दें
            </Text>

            <Text style={styles.headerSub}>
              आपकी राय हमारे लिए महत्वपूर्ण है
            </Text>
          </View>

          <View style={styles.farmerBox}>
            <Text style={styles.farmerEmoji}>👨‍🌾</Text>
          </View>

        </View>

        {/* INTRO CARD */}
        <View style={styles.introCard}>

          <View style={styles.introIcon}>
            <Text style={styles.introStar}>★</Text>
          </View>

          <View style={styles.introContent}>
            <Text style={styles.introTitle}>
              KrishiAlert को बेहतर बनाएं
            </Text>

            <Text style={styles.introText}>
              अपना अनुभव, सुझाव या समस्या हमारे साथ साझा करें।
            </Text>
          </View>

        </View>

        {/* MAIN CARD */}
        <View style={styles.formCard}>

          {/* 1 RATING */}
          <View style={styles.headingRow}>
            <View style={styles.numberCircle}>
              <Text style={styles.numberText}>1</Text>
            </View>

            <View>
              <Text style={styles.sectionTitle}>
                रेटिंग दें
              </Text>

              <Text style={styles.sectionSub}>
                आपका अनुभव कैसा रहा?
              </Text>
            </View>
          </View>

          {/* STARS */}
          <View style={styles.ratingBox}>

            <View style={styles.ratingRow}>
              {[1, 2, 3, 4, 5].map((item) => (
                <TouchableOpacity
                  key={item}
                  onPress={() => setRating(item)}
                  activeOpacity={0.7}
                  style={styles.starButton}
                >
                  <Text
                    style={[
                      styles.star,
                      rating >= item && styles.activeStar,
                    ]}
                  >
                    ★
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.ratingLabels}>
              <Text style={styles.ratingText}>
                बहुत खराब
              </Text>

              <Text style={styles.ratingValue}>
                {rating === 0
                  ? "रेटिंग चुनें"
                  : `${rating}/5`}
              </Text>

              <Text style={styles.ratingText}>
                बहुत अच्छा
              </Text>
            </View>

          </View>

          <View style={styles.divider} />

          {/* 2 FEEDBACK TYPE */}
          <View style={styles.headingRow}>
            <View style={styles.numberCircle}>
              <Text style={styles.numberText}>2</Text>
            </View>

            <View>
              <Text style={styles.sectionTitle}>
                फीडबैक का प्रकार
              </Text>

              <Text style={styles.sectionSub}>
                आप हमें क्या बताना चाहते हैं?
              </Text>
            </View>
          </View>

          {/* TYPE GRID */}
          <View style={styles.typeGrid}>

            {feedbackTypes.map((item) => {

              const active = selectedType === item.id;

              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.typeCard,
                    active && {
                      borderColor: item.color,
                      backgroundColor: item.bg,
                    },
                  ]}
                  onPress={() => setSelectedType(item.id)}
                  activeOpacity={0.8}
                >

                  {active && (
                    <View
                      style={[
                        styles.checkCircle,
                        {
                          backgroundColor: item.color,
                        },
                      ]}
                    >
                      <Text style={styles.checkText}>
                        ✓
                      </Text>
                    </View>
                  )}

                  <View
                    style={[
                      styles.typeIconBox,
                      {
                        backgroundColor: item.bg,
                      },
                    ]}
                  >
                    <Text style={styles.typeIcon}>
                      {item.icon}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.typeTitle,
                      active && {
                        color: item.color,
                      },
                    ]}
                  >
                    {item.title}
                  </Text>

                </TouchableOpacity>
              );
            })}

          </View>

          <View style={styles.divider} />

          {/* 3 FEEDBACK */}
          <View style={styles.headingRow}>
            <View style={styles.numberCircle}>
              <Text style={styles.numberText}>3</Text>
            </View>

            <View>
              <Text style={styles.sectionTitle}>
                अपना फीडबैक लिखें
              </Text>

              <Text style={styles.sectionSub}>
                कृपया विस्तार से बताएं...
              </Text>
            </View>
          </View>

          <View style={styles.inputBox}>

            <TextInput
              placeholder="यहाँ अपना फीडबैक लिखें..."
              multiline
              value={feedback}
              onChangeText={setFeedback}
              style={styles.input}
              maxLength={500}
              textAlignVertical="top"
              placeholderTextColor="#A0A7A0"
            />

            <View style={styles.counterRow}>
              <Text style={styles.inputHint}>
                अधिक जानकारी देने से हमें बेहतर समझने में मदद मिलेगी
              </Text>

              <Text style={styles.counter}>
                {feedback.length}/500
              </Text>
            </View>

          </View>

          <View style={styles.divider} />

          {/* 4 SCREENSHOT */}
          <View style={styles.headingRow}>
            <View style={styles.numberCircle}>
              <Text style={styles.numberText}>4</Text>
            </View>

            <View>
              <Text style={styles.sectionTitle}>
                स्क्रीनशॉट जोड़ें
              </Text>

              <Text style={styles.optional}>
                वैकल्पिक
              </Text>
            </View>
          </View>

          <Text style={styles.sectionSubUpload}>
            यदि समस्या दिखाई दे रही हो तो स्क्रीनशॉट जोड़ सकते हैं।
          </Text>

          <TouchableOpacity
            style={styles.uploadBox}
            activeOpacity={0.8}
          >

            <View style={styles.uploadIconBox}>
              <Text style={styles.uploadIcon}>
                ↑
              </Text>
            </View>

            <Text style={styles.uploadTitle}>
              स्क्रीनशॉट जोड़ें
            </Text>

            <Text style={styles.uploadSub}>
              JPG या PNG • अधिकतम 5 MB
            </Text>

          </TouchableOpacity>

          <View style={styles.divider} />

          {/* 5 CONTACT */}
          <View style={styles.headingRow}>
            <View style={styles.numberCircle}>
              <Text style={styles.numberText}>5</Text>
            </View>

            <View>
              <Text style={styles.sectionTitle}>
                संपर्क जानकारी
              </Text>

              <Text style={styles.optional}>
                वैकल्पिक
              </Text>
            </View>
          </View>

          <Text style={styles.sectionSubUpload}>
            जरूरत पड़ने पर हम आपसे संपर्क कर सकें।
          </Text>

          <View style={styles.phoneInput}>

            <View style={styles.phoneIconBox}>
              <Text style={styles.phoneIcon}>
                ☎
              </Text>
            </View>

            <TextInput
              placeholder="मोबाइल नंबर"
              style={styles.phoneTextInput}
              keyboardType="phone-pad"
              placeholderTextColor="#929992"
            />

          </View>

          {/* SECURITY */}
          <View style={styles.securityBox}>

            <View style={styles.lockBox}>
              <Text style={styles.lockIcon}>
                🔒
              </Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.securityTitle}>
                आपकी जानकारी सुरक्षित है
              </Text>

              <Text style={styles.securityText}>
                आपकी जानकारी केवल सहायता और फीडबैक के लिए उपयोग की जाएगी।
              </Text>
            </View>

          </View>

          {/* SUBMIT */}
          <TouchableOpacity
            style={styles.submitBtn}
            activeOpacity={0.85}
            onPress={() => {
              console.log({
                rating,
                selectedType,
                feedback,
              });
            }}
          >

            <Text style={styles.submitText}>
              फीडबैक सबमिट करें
            </Text>

            <View style={styles.submitArrow}>
              <Text style={styles.arrowText}>
                →
              </Text>
            </View>

          </TouchableOpacity>

        </View>

        <View style={{ height: 10 }} />

      </ScrollView>

      {/* FLOATING FOOTER */}
      <View style={styles.bottomNavContainer}>

        <View style={styles.bottomNav}>

          {/* HOME */}
          <TouchableOpacity
            onPress={() => navigation.navigate("Home")}
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>⌂</Text>
            <Text style={styles.navText}>होम</Text>
          </TouchableOpacity>

          {/* COMMUNITY */}
          <TouchableOpacity
            onPress={() => navigation.navigate("Samuday")}
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>♟</Text>
            <Text style={styles.navText}>समुदाय</Text>
          </TouchableOpacity>

          {/* REPORT */}
          <TouchableOpacity
            onPress={() => navigation.navigate("Report")}
            style={styles.reportNavButton}
          >
            <Text style={styles.reportNavIcon}>⚘</Text>
            <Text style={styles.reportNavText}>रिपोर्ट</Text>
          </TouchableOpacity>

          {/* HISTORY */}
          <TouchableOpacity
            onPress={() => navigation.navigate("History")}
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>⎘</Text>
            <Text style={styles.navText}>इतिहास</Text>
          </TouchableOpacity>

          {/* PROFILE */}
          <TouchableOpacity
            onPress={() => navigation.navigate("Profile")}
            style={[styles.navItem, styles.activeNavItem]}
          >
            <Text style={styles.activeNavIcon}>☻</Text>
            <Text style={styles.activeNavText}>प्रोफ़ाइल</Text>
          </TouchableOpacity>

        </View>
      </View>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F7F3",
  },

  scrollContent: {
    paddingBottom: 20,
  },

  /* HEADER */

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    marginTop: 30,
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",

    elevation: 3,

    shadowColor: "#18351D",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  backIcon: {
    fontSize: 36,
    color: "#174B22",
    marginTop: -4,
  },

  headerText: {
    flex: 1,
    marginLeft: 12,
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: "800",
    color: "#173F20",
  },

  headerSub: {
    marginTop: 3,
    fontSize: 12,
    color: "#737C74",
  },

  farmerBox: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#EAF4E7",
    alignItems: "center",
    justifyContent: "center",
  },

  farmerEmoji: {
    fontSize: 30,
  },

  /* INTRO */

  introCard: {
    marginHorizontal: 18,
    marginTop: 18,

    backgroundColor: "#EAF5E7",

    borderRadius: 20,

    padding: 15,

    flexDirection: "row",
    alignItems: "center",

    borderWidth: 1,
    borderColor: "#D8E8D4",
  },

  introIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  introStar: {
    fontSize: 24,
    color: "#E0A315",
  },

  introContent: {
    flex: 1,
  },

  introTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#24572C",
  },

  introText: {
    fontSize: 12,
    color: "#647166",
    marginTop: 3,
    lineHeight: 18,
  },

  /* FORM */

  formCard: {
    marginHorizontal: 18,
    marginTop: 15,

    backgroundColor: "#FFFFFF",

    borderRadius: 24,

    padding: 17,

    elevation: 4,

    shadowColor: "#1A331D",
    shadowOpacity: 0.07,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  headingRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  numberCircle: {
    width: 34,
    height: 34,
    borderRadius: 12,

    backgroundColor: "#EAF5E7",

    alignItems: "center",
    justifyContent: "center",

    marginRight: 10,
  },

  numberText: {
    color: "#247031",
    fontSize: 14,
    fontWeight: "900",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#23462A",
  },

  sectionSub: {
    fontSize: 11,
    color: "#808880",
    marginTop: 2,
  },

  optional: {
    fontSize: 10,
    color: "#8A938A",
    marginTop: 2,
  },

  /* RATING */

  ratingBox: {
    marginTop: 17,
    backgroundColor: "#FAFCF9",
    borderRadius: 18,
    paddingVertical: 14,
  },

  ratingRow: {
    flexDirection: "row",
    justifyContent: "center",
  },

  starButton: {
    paddingHorizontal: 6,
  },

  star: {
    fontSize: 37,
    color: "#DDE1DD",
  },

  activeStar: {
    color: "#F2B52A",
  },

  ratingLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    marginTop: 4,
  },

  ratingText: {
    fontSize: 9,
    color: "#899189",
    fontWeight: "600",
  },

  ratingValue: {
    fontSize: 11,
    color: "#397340",
    fontWeight: "800",
  },

  /* DIVIDER */

  divider: {
    height: 1,
    backgroundColor: "#EEF0ED",
    marginVertical: 22,
  },

  /* TYPES */

  typeGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  typeCard: {
    width: "23.5%",
    minHeight: 112,

    borderRadius: 16,

    backgroundColor: "#FFFFFF",

    borderWidth: 1,
    borderColor: "#E7EAE7",

    alignItems: "center",
    justifyContent: "center",

    position: "relative",

    paddingHorizontal: 4,
  },

  typeIconBox: {
    width: 42,
    height: 42,
    borderRadius: 14,

    alignItems: "center",
    justifyContent: "center",
  },

  typeIcon: {
    fontSize: 21,
  },

  typeTitle: {
    marginTop: 8,
    textAlign: "center",
    fontSize: 10,
    lineHeight: 14,
    fontWeight: "700",
    color: "#505850",
  },

  checkCircle: {
    position: "absolute",

    top: 6,
    right: 6,

    width: 20,
    height: 20,

    borderRadius: 10,

    alignItems: "center",
    justifyContent: "center",

    zIndex: 2,
  },

  checkText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "900",
  },

  /* INPUT */

  inputBox: {
    marginTop: 15,

    minHeight: 160,

    borderRadius: 17,

    backgroundColor: "#FAFBFA",

    borderWidth: 1,
    borderColor: "#E2E7E2",

    padding: 13,
  },

  input: {
    flex: 1,
    minHeight: 110,

    fontSize: 13,
    lineHeight: 20,

    color: "#26382A",
  },

  counterRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },

  inputHint: {
    flex: 1,
    fontSize: 9,
    color: "#9AA19B",
    lineHeight: 13,
    marginRight: 8,
  },

  counter: {
    fontSize: 10,
    color: "#7D877E",
    fontWeight: "600",
  },

  /* UPLOAD */

  sectionSubUpload: {
    fontSize: 11,
    color: "#7D857E",
    marginTop: 7,
    lineHeight: 17,
  },

  uploadBox: {
    marginTop: 14,

    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "#9BC095",

    borderRadius: 18,

    paddingVertical: 21,

    alignItems: "center",

    backgroundColor: "#FBFEFA",
  },

  uploadIconBox: {
    width: 43,
    height: 43,
    borderRadius: 14,

    backgroundColor: "#EAF5E7",

    alignItems: "center",
    justifyContent: "center",
  },

  uploadIcon: {
    fontSize: 25,
    fontWeight: "700",
    color: "#2C7A35",
  },

  uploadTitle: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "800",
    color: "#2B7133",
  },

  uploadSub: {
    marginTop: 4,
    fontSize: 9,
    color: "#929A92",
  },

  /* PHONE */

  phoneInput: {
    marginTop: 14,

    height: 56,

    borderWidth: 1,
    borderColor: "#E1E6E1",

    borderRadius: 16,

    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 10,

    backgroundColor: "#FAFBFA",
  },

  phoneIconBox: {
    width: 37,
    height: 37,
    borderRadius: 12,

    backgroundColor: "#EAF5E7",

    alignItems: "center",
    justifyContent: "center",

    marginRight: 9,
  },

  phoneIcon: {
    fontSize: 17,
    color: "#287336",
  },

  phoneTextInput: {
    flex: 1,
    fontSize: 13,
    color: "#26382A",
  },

  /* SECURITY */

  securityBox: {
    marginTop: 14,

    backgroundColor: "#F4F8F3",

    borderRadius: 16,

    padding: 12,

    flexDirection: "row",
    alignItems: "center",

    borderWidth: 1,
    borderColor: "#E1E9DF",
  },

  lockBox: {
    width: 36,
    height: 36,
    borderRadius: 11,

    backgroundColor: "#FFFFFF",

    alignItems: "center",
    justifyContent: "center",

    marginRight: 9,
  },

  lockIcon: {
    fontSize: 17,
  },

  securityTitle: {
    fontSize: 11,
    color: "#416247",
    fontWeight: "800",
  },

  securityText: {
    fontSize: 9,
    color: "#7A857B",
    lineHeight: 14,
    marginTop: 2,
  },

  /* SUBMIT */

  submitBtn: {
    height: 55,

    marginTop: 17,

    borderRadius: 17,

    backgroundColor: "#217A2C",

    alignItems: "center",
    justifyContent: "center",

    elevation: 4,

    shadowColor: "#1D5D25",
    shadowOpacity: 0.16,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  submitText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  submitArrow: {
    position: "absolute",
    right: 10,

    width: 36,
    height: 36,

    borderRadius: 12,

    backgroundColor: "rgba(255,255,255,0.15)",

    alignItems: "center",
    justifyContent: "center",
  },

  arrowText: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "700",
  },

  /* BOTTOM NAV */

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

export default FeedbackScreen;
