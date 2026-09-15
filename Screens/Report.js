// FarmerReportScreen.js

import axios from "axios";
import React, { useState } from "react";
import {
  ActivityIndicator,
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  TextInput,
} from "react-native";

const problemTypes = [
  { id: 1, title: "कीट / कीड़ा", icon: "🐞" },
  { id: 2, title: "रोग / बीमारी", icon: "🍃" },
  { id: 3, title: "पोषण की कमी", icon: "🌱" },
  { id: 4, title: "मौसम समस्या", icon: "☁️" },
  { id: 5, title: "अन्य समस्या", icon: "•••" },
];

const suggestions = [
  "पत्तियों पर दाग",
  "पीलापन",
  "पत्ती मुड़ना",
  "फल सड़ना",
  "कीड़े लगना",
];

const FarmerReportScreen = ({ navigation }) => {
  const [selectedType, setSelectedType] = useState("कीट / कीड़ा");
  const [description, setDescription] = useState("");
  const [loader, setLoader] = useState(false);

  const handleSuggestion = (item) => {
    setDescription((prev) => {
      if (!prev) return item;
      return `${prev}, ${item}`;
    });
  };

  const handle = async () => {
    if (!description.trim()) {
      return;
    }

    try {
      setLoader(true);

      const res = await axios.post(
        "http://10.157.157.188:3000/report/6299213491",
        {
          location: "paharpur",
          fasalType: "makka",
          alertType: "low",
          selectProblem: selectedType,
          problemDesc: description,
        }
      );

      if (res.data.status === true) {
        navigation.replace("Home");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoader(false);
    }
  };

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

        {/* ================= HEADER ================= */}

        <View style={styles.header}>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate("Home")}
          >
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>
              किसान रिपोर्ट
            </Text>

            <Text style={styles.headerSub}>
              अपने खेत की स्थिति हमें बताएं
            </Text>
          </View>

          <TouchableOpacity style={styles.helpButton}>
            <Text style={styles.helpIcon}>?</Text>
          </TouchableOpacity>

        </View>


        {/* ================= HERO ================= */}

        <View style={styles.hero}>

          <View style={styles.heroIconBox}>
            <Text style={styles.heroIcon}>🌾</Text>
          </View>

          <View style={styles.heroContent}>

            <Text style={styles.heroTitle}>
              आपकी जानकारी महत्वपूर्ण है
            </Text>

            <Text style={styles.heroText}>
              खेत में दिखाई दे रही समस्या बताएं।
              आपकी रिपोर्ट से बेहतर कृषि सलाह देने में मदद मिलेगी।
            </Text>

          </View>

          <View style={styles.heroCheck}>
            <Text style={styles.heroCheckText}>✓</Text>
          </View>

        </View>


        {/* ================= FORM ================= */}

        <View style={styles.formContainer}>

          {/* STEP 1 */}

          <View style={styles.stepHeader}>

            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>

            <View>
              <Text style={styles.stepTitle}>
                स्थान और फसल
              </Text>

              <Text style={styles.stepSub}>
                रिपोर्ट किस खेत से है?
              </Text>
            </View>

          </View>


          <View style={styles.locationCard}>

            <View style={styles.locationItem}>

              <View style={styles.locationIcon}>
                <Text>📍</Text>
              </View>

              <View style={styles.locationTextBox}>
                <Text style={styles.fieldLabel}>
                  स्थान
                </Text>

                <Text style={styles.fieldValue}>
                  अमरपुर, लखनऊ
                </Text>
              </View>

              <Text style={styles.arrow}>›</Text>

            </View>


            <View style={styles.verticalLine} />


            <View style={styles.locationItem}>

              <View style={styles.cropIcon}>
                <Text>🌱</Text>
              </View>

              <View style={styles.locationTextBox}>
                <Text style={styles.fieldLabel}>
                  फसल
                </Text>

                <Text style={styles.fieldValue}>
                  धान (चावल)
                </Text>
              </View>

              <Text style={styles.arrow}>›</Text>

            </View>

          </View>


          {/* STEP 2 */}

          <View style={styles.stepHeader}>

            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>

            <View>
              <Text style={styles.stepTitle}>
                समस्या क्या है?
              </Text>

              <Text style={styles.stepSub}>
                सबसे सही विकल्प चुनें
              </Text>
            </View>

          </View>


          <View style={styles.problemGrid}>

            {problemTypes.map((item) => {

              const active = selectedType === item.title;

              return (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.85}
                  onPress={() => setSelectedType(item.title)}
                  style={[
                    styles.problemItem,
                    active && styles.problemItemActive,
                  ]}
                >

                  <View
                    style={[
                      styles.problemIconBox,
                      active && styles.problemIconBoxActive,
                    ]}
                  >
                    <Text style={styles.problemIcon}>
                      {item.icon}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.problemText,
                      active && styles.problemTextActive,
                    ]}
                  >
                    {item.title}
                  </Text>

                  {active && (
                    <View style={styles.selectedMark}>
                      <Text style={styles.selectedMarkText}>
                        ✓
                      </Text>
                    </View>
                  )}

                </TouchableOpacity>
              );
            })}

          </View>


          {/* STEP 3 */}

          <View style={styles.stepHeader}>

            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>

            <View style={styles.stepTitleBox}>
              <Text style={styles.stepTitle}>
                समस्या का विवरण
              </Text>

              <Text style={styles.stepSub}>
                जो दिखाई दे रहा है, उसे लिखें
              </Text>
            </View>

            <Text style={styles.optional}>
              जरूरी
            </Text>

          </View>


          {/* TEXT INPUT */}

          <View
            style={[
              styles.textArea,
              description.length > 0 && styles.textAreaActive,
            ]}
          >

            <TextInput
              placeholder="जैसे — पत्तियों पर भूरे दाग दिखाई दे रहे हैं..."
              placeholderTextColor="#9AA39B"
              multiline
              value={description}
              onChangeText={setDescription}
              maxLength={300}
              textAlignVertical="top"
              style={styles.textInput}
            />

            <View style={styles.textBottom}>

              <Text style={styles.inputHint}>
                समस्या को अपने शब्दों में लिखें
              </Text>

              <Text style={styles.counter}>
                {description.length}/300
              </Text>

            </View>

          </View>


          {/* QUICK SUGGESTIONS */}

          <View style={styles.suggestionHeader}>
            <Text style={styles.suggestionTitle}>
              जल्दी चुनें
            </Text>

            <Text style={styles.suggestionHint}>
              आम समस्याएं
            </Text>
          </View>

          <View style={styles.tagsContainer}>

            {suggestions.map((item, index) => (

              <TouchableOpacity
                key={index}
                activeOpacity={0.8}
                onPress={() => handleSuggestion(item)}
                style={styles.tag}
              >

                <Text style={styles.tagPlus}>
                  +
                </Text>

                <Text style={styles.tagText}>
                  {item}
                </Text>

              </TouchableOpacity>

            ))}

          </View>


          {/* NOTICE */}

          <View style={styles.notice}>

            <View style={styles.noticeIconBox}>
              <Text style={styles.noticeIcon}>
                i
              </Text>
            </View>

            <View style={styles.noticeContent}>

              <Text style={styles.noticeTitle}>
                आगे क्या होगा?
              </Text>

              <Text style={styles.noticeText}>
                हमारी टीम आपकी रिपोर्ट देखेगी और उपलब्ध
                जानकारी के आधार पर उचित सलाह देने में मदद करेगी।
              </Text>

            </View>

          </View>


          {/* SUBMIT */}

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handle}
            disabled={loader || !description.trim()}
            style={[
              styles.submitButton,
              (!description.trim() || loader) &&
                styles.submitButtonDisabled,
            ]}
          >

            {loader ? (
              <ActivityIndicator
                size="small"
                color="#FFFFFF"
              />
            ) : (
              <>
                <Text style={styles.submitIcon}>
                  ✓
                </Text>

                <Text style={styles.submitText}>
                  रिपोर्ट सबमिट करें
                </Text>

                <Text style={styles.submitArrow}>
                  →
                </Text>
              </>
            )}

          </TouchableOpacity>

          <Text style={styles.bottomSecurity}>
            🔒 आपकी रिपोर्ट सुरक्षित रूप से भेजी जाएगी
          </Text>

        </View>


        <View style={{ height: 30 }} />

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


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F8F3",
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
    justifyContent: "center",
    alignItems: "center",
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
    color: "#1D4D28",
    marginTop: -4,
  },

  headerContent: {
    flex: 1,
    marginLeft: 12,
  },

  headerTitle: {
    color: "#1D4D28",
    fontSize: 22,
    fontWeight: "900",
  },

  headerSub: {
    color: "#7D887F",
    fontSize: 10,
    marginTop: 3,
  },

  helpButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2EAE0",
    justifyContent: "center",
    alignItems: "center",
  },

  helpIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#EAF5E7",
    textAlign: "center",
    lineHeight: 22,
    color: "#2D8039",
    fontSize: 13,
    fontWeight: "900",
  },


  /* ================= HERO ================= */

  hero: {
    marginHorizontal: 18,
    backgroundColor: "#EAF5E6",
    borderRadius: 22,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#DCEBD8",
    marginBottom: 22,
  },

  heroIconBox: {
    width: 51,
    height: 51,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  heroIcon: {
    fontSize: 26,
  },

  heroContent: {
    flex: 1,
    marginLeft: 11,
    paddingRight: 5,
  },

  heroTitle: {
    color: "#276F32",
    fontSize: 12,
    fontWeight: "900",
  },

  heroText: {
    color: "#667267",
    fontSize: 9,
    lineHeight: 14,
    marginTop: 3,
  },

  heroCheck: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#3B9146",
    alignItems: "center",
    justifyContent: "center",
  },

  heroCheckText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },


  /* ================= FORM ================= */

  formContainer: {
    marginHorizontal: 18,
    backgroundColor: "#FFFFFF",
    borderRadius: 27,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 9,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },


  /* ================= STEP ================= */

  stepHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 13,
  },

  stepNumber: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: "#EAF5E7",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 9,
  },

  stepNumberText: {
    color: "#2E8139",
    fontSize: 12,
    fontWeight: "900",
  },

  stepTitleBox: {
    flex: 1,
  },

  stepTitle: {
    color: "#263B2B",
    fontSize: 14,
    fontWeight: "900",
  },

  stepSub: {
    color: "#929A94",
    fontSize: 8,
    marginTop: 2,
  },

  optional: {
    color: "#3A8A43",
    backgroundColor: "#EFF7ED",
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 7,
    fontSize: 7,
    fontWeight: "900",
  },


  /* ================= LOCATION ================= */

  locationCard: {
    backgroundColor: "#F8FAF7",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#E6ECE3",
    paddingHorizontal: 12,
    marginBottom: 23,
  },

  locationItem: {
    height: 62,
    flexDirection: "row",
    alignItems: "center",
  },

  locationIcon: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: "#EAF5E7",
    alignItems: "center",
    justifyContent: "center",
  },

  cropIcon: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: "#EEF7E9",
    alignItems: "center",
    justifyContent: "center",
  },

  locationTextBox: {
    flex: 1,
    marginLeft: 9,
  },

  fieldLabel: {
    color: "#8A948C",
    fontSize: 8,
    fontWeight: "700",
  },

  fieldValue: {
    color: "#334139",
    fontSize: 11,
    fontWeight: "900",
    marginTop: 3,
  },

  arrow: {
    color: "#88948B",
    fontSize: 23,
    marginRight: 2,
  },

  verticalLine: {
    height: 1,
    backgroundColor: "#E5EAE2",
  },


  /* ================= PROBLEM ================= */

  problemGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 23,
  },

  problemItem: {
    width: "31.5%",
    minHeight: 96,
    borderRadius: 17,
    backgroundColor: "#FAFBF9",
    borderWidth: 1,
    borderColor: "#E5EAE3",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 9,
    position: "relative",
    paddingHorizontal: 4,
  },

  problemItemActive: {
    backgroundColor: "#EFF8EC",
    borderColor: "#45934D",
    borderWidth: 1.5,
  },

  problemIconBox: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  problemIconBoxActive: {
    backgroundColor: "#FFFFFF",
  },

  problemIcon: {
    fontSize: 22,
  },

  problemText: {
    color: "#68736B",
    fontSize: 9,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 7,
  },

  problemTextActive: {
    color: "#2D7938",
    fontWeight: "900",
  },

  selectedMark: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#2F8A3B",
    justifyContent: "center",
    alignItems: "center",
  },

  selectedMarkText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "900",
  },


  /* ================= TEXT AREA ================= */

  textArea: {
    height: 155,
    borderRadius: 18,
    borderWidth: 1.3,
    borderColor: "#E2E7E0",
    backgroundColor: "#FAFCF9",
    padding: 12,
    marginBottom: 13,
  },

  textAreaActive: {
    borderColor: "#70A873",
    backgroundColor: "#FCFFFB",
  },

  textInput: {
    flex: 1,
    color: "#27352B",
    fontSize: 11,
    lineHeight: 18,
    padding: 0,
  },

  textBottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: "#E8ECE6",
    paddingTop: 8,
  },

  inputHint: {
    color: "#9AA29C",
    fontSize: 7,
  },

  counter: {
    color: "#89938B",
    fontSize: 8,
    fontWeight: "700",
  },


  /* ================= TAGS ================= */

  suggestionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 9,
  },

  suggestionTitle: {
    color: "#405047",
    fontSize: 10,
    fontWeight: "900",
  },

  suggestionHint: {
    color: "#9AA29C",
    fontSize: 7,
    marginLeft: 7,
  },

  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 18,
  },

  tag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F7ED",
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 7,
    marginRight: 6,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: "#E0ECDC",
  },

  tagPlus: {
    color: "#4D9955",
    fontSize: 11,
    fontWeight: "900",
    marginRight: 3,
  },

  tagText: {
    color: "#4F7655",
    fontSize: 8,
    fontWeight: "800",
  },


  /* ================= NOTICE ================= */

  notice: {
    backgroundColor: "#FFF8E8",
    borderRadius: 15,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#F3E6C5",
  },

  noticeIconBox: {
    width: 29,
    height: 29,
    borderRadius: 10,
    backgroundColor: "#FFEEC7",
    justifyContent: "center",
    alignItems: "center",
  },

  noticeIcon: {
    color: "#B78320",
    fontSize: 13,
    fontWeight: "900",
  },

  noticeContent: {
    flex: 1,
    marginLeft: 8,
  },

  noticeTitle: {
    color: "#86661D",
    fontSize: 9,
    fontWeight: "900",
    marginBottom: 2,
  },

  noticeText: {
    color: "#8C7745",
    fontSize: 7.5,
    lineHeight: 12,
  },


  /* ================= SUBMIT ================= */

  submitButton: {
    height: 51,
    borderRadius: 16,
    backgroundColor: "#247B31",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#247B31",
    shadowOpacity: 0.18,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  submitButtonDisabled: {
    backgroundColor: "#A8B5A9",
    elevation: 0,
  },

  submitIcon: {
    width: 21,
    height: 21,
    borderRadius: 11,
    backgroundColor: "rgba(255,255,255,0.16)",
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 21,
    fontSize: 11,
    fontWeight: "900",
    marginRight: 8,
  },

  submitText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "900",
  },

  submitArrow: {
    color: "#D5EBD7",
    fontSize: 17,
    marginLeft: 9,
    fontWeight: "800",
  },

  bottomSecurity: {
    textAlign: "center",
    color: "#9AA39B",
    fontSize: 7,
    marginTop: 9,
  },


  /* ================= FOOTER ================= */

  bottomNavContainer: {
    height: 76,
    backgroundColor: "#F5F8F3",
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
    borderColor: "#F5F8F3",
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

export default FarmerReportScreen;