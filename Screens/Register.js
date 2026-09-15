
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

const Register = ({ navigation }) => {
  const [phone, setphone] = useState("");
  const [password, setpassword] = useState("");
  const [email, setemail] = useState("");
  const [name, setname] = useState("");

  const [Validmob, setValidmob] = useState("");
  const [Validpass, setValidpass] = useState("");
  const [validname, setvalidname] = useState("");
  const [validemail, setvalidemail] = useState("");

  const [data, setdata] = useState([]);
  const [loader, setloader] = useState(false);
  const [error, seterror] = useState("");

  const Handler = async () => {
    const mobileRegex = /^[6-9]\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Reset errors
    setvalidname("");
    setValidmob("");
    setvalidemail("");
    setValidpass("");
    seterror("");

    // Name
    if (!name.trim()) {
      setvalidname("नाम दर्ज करें");
      return;
    }

    // Phone
    if (!phone) {
      setValidmob("मोबाइल नंबर दर्ज करें");
      return;
    }

    if (!mobileRegex.test(phone)) {
      setValidmob("सही मोबाइल नंबर दर्ज करें");
      return;
    }

    // Email
    if (!email.trim()) {
      setvalidemail("ईमेल दर्ज करें");
      return;
    }

    if (!emailRegex.test(email)) {
      setvalidemail("सही ईमेल दर्ज करें");
      return;
    }

    // Password
    if (!password) {
      setValidpass("पासवर्ड दर्ज करें");
      return;
    }

    if (password.length < 6) {
      setValidpass("पासवर्ड कम से कम 6 अक्षर का होना चाहिए");
      return;
    }

    setloader(true);

    try {
      const res = await axios.post(
        "http://192.168.0.108:5000/register",
        {
          name,
          email,
          phone,
          password,
        }
      );

      console.log(res.data);

      setdata(res.data.id);

      if (res.data.status === true) {
        navigation.replace("Home", {
          data: res.data.id,
        });
      } else {
        seterror(res.data.message || "कुछ गलत हुआ");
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
              <Text style={styles.prefixText}>{prefix}</Text>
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
        behavior={Platform.OS === "ios" ? "padding" : undefined}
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

              <View style={styles.logoWrapper}>
                <Image
                  source={require("../assets/krishilert.png")}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>

              <View style={styles.heroTextBox}>
                <Text style={styles.heroTitle}>
                  खाता बनाएँ
                </Text>

                <Text style={styles.heroSubtitle}>
                  KrishiAlert से जुड़ें
                </Text>

                <Text style={styles.heroDescription}>
                  अपने खेत की बेहतर देखभाल के लिए
                  {"\n"}
                  आज ही शुरुआत करें
                </Text>
              </View>

              <View style={styles.circleOne} />
              <View style={styles.circleTwo} />
            </ImageBackground>
          </View>

          {/* ================= FORM CARD ================= */}

          <View style={styles.formCard}>

            <View style={styles.formHeader}>
              <Text style={styles.formTitle}>
                नया खाता बनाएँ
              </Text>

              <Text style={styles.formSubtitle}>
                अपनी जानकारी दर्ज करें
              </Text>
            </View>

            {/* Server Error */}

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

            {/* ================= NAME ================= */}

            <InputBox
              icon="👤"
              placeholder="अपना पूरा नाम दर्ज करें"
              value={name}
              onChangeText={(text) => {
                setname(text);
                setvalidname("");
                seterror("");
              }}
              errorText={validname}
            />

            {/* ================= MOBILE ================= */}

            <InputBox
              icon="📱"
              prefix="+91"
              placeholder="10 अंकों का मोबाइल नंबर"
              value={phone}
              onChangeText={(text) => {
                setphone(text.replace(/[^0-9]/g, ""));
                setValidmob("");
                seterror("");
              }}
              keyboardType="numeric"
              maxLength={10}
              errorText={Validmob}
            />

            {/* ================= EMAIL ================= */}

            <InputBox
              icon="✉"
              placeholder="अपना ईमेल दर्ज करें"
              value={email}
              onChangeText={(text) => {
                setemail(text);
                setvalidemail("");
                seterror("");
              }}
              keyboardType="email-address"
              errorText={validemail}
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

            {/* Password Hint */}

            <View style={styles.passwordHint}>
              <View style={styles.hintIcon}>
                <Text style={styles.hintIconText}>
                  ✓
                </Text>
              </View>

              <Text style={styles.hintText}>
                पासवर्ड कम से कम 6 अक्षर का होना चाहिए
              </Text>
            </View>

            {/* ================= REGISTER BUTTON ================= */}

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={Handler}
              disabled={loader}
              style={[
                styles.registerButton,
                loader && styles.registerButtonLoading,
              ]}
            >
              {loader ? (
                <>
                  <ActivityIndicator
                    size="small"
                    color="#FFFFFF"
                  />

                  <Text style={styles.buttonText}>
                    खाता बनाया जा रहा है...
                  </Text>
                </>
              ) : (
                <>
                  <Text style={styles.buttonText}>
                    खाता बनाएँ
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
                  आपकी जानकारी सुरक्षित है
                </Text>

                <Text style={styles.securityText}>
                  आपकी व्यक्तिगत जानकारी सुरक्षित रखी जाती है।
                </Text>
              </View>
            </View>

            {/* ================= LOGIN ================= */}

            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>
                पहले से खाता है?
              </Text>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate("Login")}
              >
                <Text style={styles.loginLink}>
                  लॉगिन करें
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

export default Register;

const styles = StyleSheet.create({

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
    fontSize: 30,
    fontWeight: "900",
    letterSpacing: 0.3,
  },

  heroSubtitle: {
    color: "#DFF6DD",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 3,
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
    paddingTop: 25,
    minHeight: 600,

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
    minHeight: 50,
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
    marginBottom: 13,
  },

  inputBox: {
    height: 57,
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

  /* ================= PASSWORD HINT ================= */

  passwordHint: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: -2,
    marginBottom: 17,
    paddingHorizontal: 3,
  },

  hintIcon: {
    width: 19,
    height: 19,
    borderRadius: 10,
    backgroundColor: "#E8F6E8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 7,
  },

  hintIconText: {
    color: "#24852F",
    fontSize: 11,
    fontWeight: "900",
  },

  hintText: {
    color: "#718078",
    fontSize: 11,
  },

  /* ================= REGISTER BUTTON ================= */

  registerButton: {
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

  registerButtonLoading: {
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

  /* ================= LOGIN ================= */

  loginContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 23,
  },

  loginText: {
    color: "#6C766E",
    fontSize: 13,
    fontWeight: "600",
  },

  loginLink: {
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
