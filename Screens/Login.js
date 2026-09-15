
import React, { useState } from "react";
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import axios from "axios";

const Login = ({ navigation }) => {
  const [phone, setphone] = useState("");
  const [password, setpassword] = useState("");

  const [Validmob, setValidmob] = useState("");
  const [Validpass, setValidpass] = useState("");

  const [data, setdata] = useState([]);
  const [loader, setloader] = useState(false);
  const [error, seterror] = useState("");

  const Handler = async () => {
    const mobileRegex = /^[6-9]\d{9}$/;

    // Reset errors
    setValidmob("");
    setValidpass("");
    seterror("");

    // Mobile validation
    if (!phone) {
      return setValidmob("मोबाइल नंबर दर्ज करें");
    }

    if (!mobileRegex.test(phone)) {
      return setValidmob("सही मोबाइल नंबर दर्ज करें");
    }

    // Password validation
    if (!password) {
      return setValidpass("पासवर्ड दर्ज करें");
    }

    setloader(true);

    try {
      const res = await axios.post(
        "http://192.168.0.108:5000/login",
        {
          phone,
          password,
        }
      );

      console.log(res.data);

      setdata(res.data);

      if (res.data.status === true) {
        navigation.replace("Home", {
          data: res.data,
        });
      } else {
        seterror(
          res.data.message || "मोबाइल नंबर या पासवर्ड गलत है"
        );
      }
    } catch (err) {
      console.log(err);

      seterror("Server से कनेक्शन नहीं हो पाया");
    } finally {
      setloader(false);
    }
  };

  const InputBox = ({
    icon,
    prefix,
    placeholder,
    value,
    onChangeText,
    keyboardType,
    secureTextEntry,
    errorText,
    maxLength,
  }) => {
    return (
      <View style={styles.inputSection}>
        <View
          style={[
            styles.inputBox,
            errorText && styles.inputError,
          ]}
        >
          <View style={styles.iconBox}>
            <Text style={styles.iconText}>{icon}</Text>
          </View>

          {prefix && (
            <View style={styles.prefixBox}>
              <Text style={styles.prefixText}>
                {prefix}
              </Text>
            </View>
          )}

          <TextInput
            style={styles.input}
            placeholder={placeholder}
            placeholderTextColor="#9AA39B"
            value={value}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
            secureTextEntry={secureTextEntry}
            maxLength={maxLength}
            autoCapitalize="none"
          />
        </View>

        {errorText ? (
          <Text style={styles.errorText}>
            ⚠ {errorText}
          </Text>
        ) : null}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : undefined
        }
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >

          {/* ================= HERO ================= */}

          <View style={styles.heroContainer}>
            <ImageBackground
              source={require("../assets/hero.jpeg")}
              style={styles.hero}
              resizeMode="cover"
            >
              <View style={styles.overlay} />

              {/* Logo */}

              <View style={styles.logoWrapper}>
                <Image
                  source={require("../assets/krishilert.png")}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>

              {/* Hero Text */}

              <View style={styles.heroTextBox}>
                <Text style={styles.heroTitle}>
                  स्वागत है किसान भाई!
                </Text>

                <Text style={styles.heroSubtitle}>
                  KrishiAlert में आपका स्वागत है
                </Text>

                <Text style={styles.heroDescription}>
                  अपने खेत की सुरक्षा और बेहतर फसल के लिए
                  {"\n"}
                  अपने खाते में लॉगिन करें
                </Text>
              </View>

              {/* Decorative circles */}

              <View style={styles.circleOne} />
              <View style={styles.circleTwo} />
            </ImageBackground>
          </View>

          {/* ================= FORM CARD ================= */}

          <View style={styles.formCard}>

            {/* Header */}

            <View style={styles.formHeader}>
              <Text style={styles.formTitle}>
                अपने खाते में लॉगिन करें
              </Text>

              <Text style={styles.formSubtitle}>
                मोबाइल नंबर और पासवर्ड दर्ज करें
              </Text>
            </View>

            {/* ================= ERROR ================= */}

            {error ? (
              <View style={styles.serverError}>
                <View style={styles.errorIconCircle}>
                  <Text style={styles.errorIcon}>
                    !
                  </Text>
                </View>

                <Text style={styles.serverErrorText}>
                  {error}
                </Text>
              </View>
            ) : null}

            {/* ================= MOBILE ================= */}

            <InputBox
              icon="📱"
              prefix="+91"
              placeholder="10 अंकों का मोबाइल नंबर"
              value={phone}
              onChangeText={(text) => {
                setphone(
                  text.replace(/[^0-9]/g, "")
                );
                setValidmob("");
                seterror("");
              }}
              keyboardType="numeric"
              maxLength={10}
              errorText={Validmob}
            />

            {/* ================= PASSWORD ================= */}

            <InputBox
              icon="🔒"
              placeholder="पासवर्ड दर्ज करें"
              value={password}
              onChangeText={(text) => {
                setpassword(text);
                setValidpass("");
                seterror("");
              }}
              secureTextEntry
              errorText={Validpass}
            />

            {/* ================= FORGOT PASSWORD ================= */}

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                // Forgot Password screen yaha connect kar sakte ho
              }}
              style={styles.forgotButton}
            >
              <Text style={styles.forgotText}>
                पासवर्ड भूल गए?
              </Text>
            </TouchableOpacity>

            {/* ================= LOGIN BUTTON ================= */}

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={Handler}
              disabled={loader}
              style={[
                styles.loginButton,
                loader && styles.loginButtonLoading,
              ]}
            >
              {loader ? (
                <>
                  <ActivityIndicator
                    size="small"
                    color="#FFFFFF"
                  />

                  <Text style={styles.buttonText}>
                    लॉगिन हो रहा है...
                  </Text>
                </>
              ) : (
                <>
                  <Text style={styles.buttonText}>
                    लॉगिन करें
                  </Text>

                  <View style={styles.arrowCircle}>
                    <Text style={styles.arrow}>
                      →
                    </Text>
                  </View>
                </>
              )}
            </TouchableOpacity>

            {/* ================= SECURITY ================= */}

            <View style={styles.securityBox}>
              <View style={styles.securityIcon}>
                <Text>🔐</Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.securityTitle}>
                  आपका खाता सुरक्षित है
                </Text>

                <Text style={styles.securityText}>
                  आपकी जानकारी सुरक्षित रखी जाती है।
                </Text>
              </View>
            </View>

            {/* ================= REGISTER ================= */}

            <View style={styles.registerContainer}>
              <Text style={styles.registerText}>
                अभी तक खाता नहीं है?
              </Text>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() =>
                  navigation.navigate("Register")
                }
              >
                <Text style={styles.registerLink}>
                  नया खाता बनाएँ
                </Text>
              </TouchableOpacity>
            </View>

            {/* ================= BRAND ================= */}

            <View style={styles.brandFooter}>
              <Text style={styles.brandText}>
                🌱 KrishiAlert
              </Text>

              <Text style={styles.brandSubText}>
                स्मार्ट खेती • बेहतर भविष्य
              </Text>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({

  /* ================= CONTAINER ================= */

  container: {
    flex: 1,
    backgroundColor: "#F4F8F2",
  },

  scrollContent: {
    paddingBottom: 25,
  },

  /* ================= HERO ================= */

  heroContainer: {
    height: 310,
    overflow: "hidden",
  },

  hero: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(12, 67, 22, 0.48)",
  },

  logoWrapper: {
    width: 100,
    height: 100,
    borderRadius: 32,
    backgroundColor: "rgba(255,255,255,0.94)",
    alignItems: "center",
    justifyContent: "center",

    elevation: 12,

    shadowColor: "#000",
    shadowOpacity: 0.22,
    shadowRadius: 15,

    shadowOffset: {
      width: 0,
      height: 7,
    },

    marginTop: -20,
  },

  logo: {
    width: 78,
    height: 78,
  },

  heroTextBox: {
    alignItems: "center",
    marginTop: 15,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "900",
    textAlign: "center",
  },

  heroSubtitle: {
    color: "#DFF6DD",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 4,
  },

  heroDescription: {
    color: "#F3FFF1",
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
    marginTop: 7,
    opacity: 0.95,
  },

  circleOne: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
    right: -55,
    top: 40,
  },

  circleTwo: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    left: -35,
    bottom: 20,
  },

  /* ================= FORM CARD ================= */

  formCard: {
    backgroundColor: "#FFFFFF",

    marginTop: -28,

    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,

    paddingHorizontal: 22,
    paddingTop: 27,

    minHeight: 570,

    elevation: 8,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 15,

    shadowOffset: {
      width: 0,
      height: -3,
    },
  },

  formHeader: {
    marginBottom: 20,
  },

  formTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#17351D",
  },

  formSubtitle: {
    fontSize: 13,
    color: "#78847A",
    marginTop: 4,
  },

  /* ================= SERVER ERROR ================= */

  serverError: {
    minHeight: 52,

    borderRadius: 14,

    backgroundColor: "#FFF1F1",

    borderWidth: 1,
    borderColor: "#FFD4D4",

    flexDirection: "row",
    alignItems: "center",

    paddingHorizontal: 12,

    marginBottom: 14,
  },

  errorIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,

    backgroundColor: "#D92D20",

    alignItems: "center",
    justifyContent: "center",

    marginRight: 10,
  },

  errorIcon: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "900",
  },

  serverErrorText: {
    flex: 1,
    color: "#B42318",
    fontSize: 13,
    fontWeight: "700",
  },

  /* ================= INPUT ================= */

  inputSection: {
    marginBottom: 14,
  },

  inputBox: {
    height: 58,
    width: "100%",

    borderRadius: 16,

    borderWidth: 1,
    borderColor: "#DDE5DE",

    backgroundColor: "#FAFCFA",

    flexDirection: "row",
    alignItems: "center",

    elevation: 1,

    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 4,

    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  inputError: {
    borderColor: "#E56B6F",
    backgroundColor: "#FFF9F9",
  },

  iconBox: {
    width: 48,
    height: 40,

    alignItems: "center",
    justifyContent: "center",

    borderRightWidth: 1,
    borderRightColor: "#E4EAE4",
  },

  iconText: {
    fontSize: 18,
  },

  prefixBox: {
    height: 30,

    paddingHorizontal: 9,

    justifyContent: "center",

    borderRightWidth: 1,
    borderRightColor: "#E4EAE4",
  },

  prefixText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#32753C",
  },

  input: {
    flex: 1,

    height: "100%",

    paddingHorizontal: 13,

    color: "#172019",

    fontSize: 14.5,

    fontWeight: "600",
  },

  errorText: {
    color: "#D92D20",

    fontSize: 11.5,

    fontWeight: "700",

    marginTop: 5,
    marginLeft: 5,
  },

  /* ================= FORGOT ================= */

  forgotButton: {
    alignSelf: "flex-end",
    marginTop: -3,
    marginBottom: 18,
    paddingVertical: 3,
  },

  forgotText: {
    color: "#19742A",
    fontSize: 12.5,
    fontWeight: "800",
  },

  /* ================= LOGIN BUTTON ================= */

  loginButton: {
    height: 58,

    borderRadius: 17,

    backgroundColor: "#23852F",

    flexDirection: "row",

    alignItems: "center",
    justifyContent: "center",

    elevation: 6,

    shadowColor: "#23852F",
    shadowOpacity: 0.25,
    shadowRadius: 9,

    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  loginButtonLoading: {
    backgroundColor: "#6DAA74",
  },

  buttonText: {
    color: "#FFFFFF",

    fontSize: 16,

    fontWeight: "900",
  },

  arrowCircle: {
    width: 32,
    height: 32,

    borderRadius: 16,

    backgroundColor: "rgba(255,255,255,0.18)",

    alignItems: "center",
    justifyContent: "center",

    marginLeft: 12,
  },

  arrow: {
    color: "#FFFFFF",

    fontSize: 20,

    fontWeight: "700",

    marginTop: -2,
  },

  /* ================= SECURITY ================= */

  securityBox: {
    marginTop: 17,

    padding: 13,

    borderRadius: 15,

    backgroundColor: "#F4FAF3",

    borderWidth: 1,
    borderColor: "#E2F0E1",

    flexDirection: "row",
    alignItems: "center",
  },

  securityIcon: {
    width: 38,
    height: 38,

    borderRadius: 12,

    backgroundColor: "#E4F3E3",

    alignItems: "center",
    justifyContent: "center",

    marginRight: 10,
  },

  securityTitle: {
    fontSize: 12,
    fontWeight: "900",
    color: "#286332",
  },

  securityText: {
    fontSize: 10.5,
    color: "#738078",
    marginTop: 2,
  },

  /* ================= REGISTER ================= */

  registerContainer: {
    flexDirection: "row",

    alignItems: "center",
    justifyContent: "center",

    marginTop: 23,
  },

  registerText: {
    color: "#6C766E",

    fontSize: 13,

    fontWeight: "600",
  },

  registerLink: {
    color: "#19742A",

    fontSize: 13,

    fontWeight: "900",

    marginLeft: 5,
  },

  /* ================= BRAND ================= */

  brandFooter: {
    alignItems: "center",

    marginTop: 24,

    paddingTop: 16,

    borderTopWidth: 1,
    borderTopColor: "#EEF2EE",
  },

  brandText: {
    color: "#398145",

    fontSize: 12,

    fontWeight: "900",
  },

  brandSubText: {
    color: "#A0AAA2",

    fontSize: 9.5,

    marginTop: 3,

    fontWeight: "600",
  },
});
