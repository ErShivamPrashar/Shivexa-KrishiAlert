import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import React, { useState } from "react";

const ForgotPassword = ({ navigation }) => {
  const [mobile, setMobile] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const sendOtp = () => {
    if (mobile.length === 10) {
      setOtpSent(true);
    }
  };

  const resetPassword = () => {
    if (
      otp.length === 6 &&
      newPassword.length >= 6 &&
      newPassword === confirmPassword
    ) {
      navigation.replace("Login");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >

          {/* HEADER */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
            >
              <Text style={styles.backIcon}>‹</Text>
            </TouchableOpacity>

            <View style={styles.headerText}>
              <Text style={styles.headerTitle}>पासवर्ड बदलें</Text>
              <Text style={styles.headerSubtitle}>
                अपना अकाउंट वापस पाएं
              </Text>
            </View>
          </View>

          {/* HERO */}
          <View style={styles.heroCard}>
            <View style={styles.lockCircle}>
              <Text style={styles.lockIcon}>🔐</Text>
            </View>

            <Text style={styles.heroTitle}>
              पासवर्ड भूल गए?
            </Text>

            <Text style={styles.heroText}>
              अपना मोबाइल नंबर डालें। हम आपके नंबर पर
              OTP भेजकर पासवर्ड बदलने में मदद करेंगे।
            </Text>
          </View>

          {/* FORM CARD */}
          <View style={styles.formCard}>

            {/* MOBILE */}
            <Text style={styles.label}>
              मोबाइल नंबर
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
                placeholderTextColor="#9BA79C"
                keyboardType="phone-pad"
                maxLength={10}
                style={styles.input}
              />
            </View>

            {!otpSent ? (
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={sendOtp}
                style={styles.primaryButton}
              >
                <Text style={styles.primaryButtonText}>
                  OTP भेजें
                </Text>
                <Text style={styles.buttonArrow}>→</Text>
              </TouchableOpacity>
            ) : (
              <>
                {/* OTP */}
                <View style={styles.otpHeader}>
                  <Text style={styles.label}>OTP दर्ज करें</Text>

                  <TouchableOpacity>
                    <Text style={styles.resend}>
                      दोबारा भेजें
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.inputBox}>
                  <View style={styles.iconBox}>
                    <Text style={styles.icon}>🔢</Text>
                  </View>

                  <TextInput
                    value={otp}
                    onChangeText={setOtp}
                    placeholder="6 अंकों का OTP"
                    placeholderTextColor="#9BA79C"
                    keyboardType="number-pad"
                    maxLength={6}
                    style={styles.input}
                  />
                </View>

                {/* NEW PASSWORD */}
                <Text style={styles.label}>
                  नया पासवर्ड
                </Text>

                <View style={styles.inputBox}>
                  <View style={styles.iconBox}>
                    <Text style={styles.icon}>🔒</Text>
                  </View>

                  <TextInput
                    value={newPassword}
                    onChangeText={setNewPassword}
                    placeholder="नया पासवर्ड बनाएं"
                    placeholderTextColor="#9BA79C"
                    secureTextEntry
                    style={styles.input}
                  />
                </View>

                {/* CONFIRM */}
                <Text style={styles.label}>
                  पासवर्ड दोबारा दर्ज करें
                </Text>

                <View style={styles.inputBox}>
                  <View style={styles.iconBox}>
                    <Text style={styles.icon}>✓</Text>
                  </View>

                  <TextInput
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="पासवर्ड फिर से लिखें"
                    placeholderTextColor="#9BA79C"
                    secureTextEntry
                    style={styles.input}
                  />
                </View>

                {newPassword.length > 0 &&
                  confirmPassword.length > 0 &&
                  newPassword !== confirmPassword && (
                    <Text style={styles.errorText}>
                      पासवर्ड मेल नहीं खा रहे हैं
                    </Text>
                  )}

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={resetPassword}
                  style={styles.primaryButton}
                >
                  <Text style={styles.primaryButtonText}>
                    पासवर्ड बदलें
                  </Text>
                  <Text style={styles.buttonArrow}>→</Text>
                </TouchableOpacity>
              </>
            )}

          </View>

          {/* SECURITY */}
          <View style={styles.securityCard}>
            <View style={styles.securityIconBox}>
              <Text style={styles.securityIcon}>🛡️</Text>
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.securityTitle}>
                आपकी जानकारी सुरक्षित है
              </Text>

              <Text style={styles.securityText}>
                OTP और पासवर्ड जैसी जानकारी सुरक्षित तरीके
                से इस्तेमाल की जाती है।
              </Text>
            </View>
          </View>

          {/* LOGIN LINK */}
          <View style={styles.loginRow}>
            <Text style={styles.loginText}>
              पासवर्ड याद आ गया?
            </Text>

            <TouchableOpacity
              onPress={() => navigation.replace("Login")}
            >
              <Text style={styles.loginLink}>
                लॉगिन करें
              </Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ForgotPassword;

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
    padding: 16,
    paddingBottom: 35,
  },

  /* HEADER */

  header: {
    height: 65,
    flexDirection: "row",
    alignItems: "center",
  },

  backButton: {
    height: 43,
    width: 43,
    borderRadius: 14,
    backgroundColor: "#EAF5E8",
    alignItems: "center",
    justifyContent: "center",
  },

  backIcon: {
    fontSize: 34,
    color: "#277832",
    marginTop: -4,
  },

  headerText: {
    marginLeft: 13,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#17391D",
  },

  headerSubtitle: {
    fontSize: 10,
    color: "#7B897D",
    marginTop: 2,
    fontWeight: "600",
  },

  /* HERO */

  heroCard: {
    backgroundColor: "#277A32",
    borderRadius: 25,
    padding: 22,
    alignItems: "center",
    marginTop: 8,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 9,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  lockCircle: {
    height: 68,
    width: 68,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.17)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },

  lockIcon: {
    fontSize: 32,
  },

  heroTitle: {
    fontSize: 21,
    fontWeight: "900",
    color: "#FFFFFF",
  },

  heroText: {
    fontSize: 11,
    lineHeight: 18,
    color: "#DDEEDF",
    textAlign: "center",
    marginTop: 7,
  },

  /* FORM */

  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 23,
    padding: 17,
    marginTop: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  label: {
    fontSize: 12,
    fontWeight: "800",
    color: "#425747",
    marginBottom: 7,
    marginTop: 3,
  },

  inputBox: {
    height: 55,
    borderWidth: 1,
    borderColor: "#DEE7DD",
    borderRadius: 15,
    backgroundColor: "#FBFDFC",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 9,
    marginBottom: 15,
  },

  iconBox: {
    height: 36,
    width: 36,
    borderRadius: 11,
    backgroundColor: "#EEF7EC",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 9,
  },

  icon: {
    fontSize: 16,
  },

  prefix: {
    fontSize: 13,
    fontWeight: "900",
    color: "#506452",
    marginRight: 5,
  },

  input: {
    flex: 1,
    height: 53,
    fontSize: 13,
    fontWeight: "600",
    color: "#1E3422",
  },

  primaryButton: {
    height: 55,
    borderRadius: 17,
    backgroundColor: "#247A30",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    marginTop: 2,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },

  buttonArrow: {
    color: "#FFFFFF",
    fontSize: 21,
    marginLeft: 12,
  },

  otpHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  resend: {
    fontSize: 10,
    color: "#267A31",
    fontWeight: "900",
    marginBottom: 7,
  },

  errorText: {
    color: "#D84B40",
    fontSize: 10,
    fontWeight: "700",
    marginTop: -8,
    marginBottom: 10,
  },

  /* SECURITY */

  securityCard: {
    marginTop: 15,
    padding: 14,
    borderRadius: 18,
    backgroundColor: "#F0F7EF",
    flexDirection: "row",
    alignItems: "center",
  },

  securityIconBox: {
    height: 42,
    width: 42,
    borderRadius: 13,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },

  securityIcon: {
    fontSize: 20,
  },

  securityTitle: {
    fontSize: 11,
    fontWeight: "900",
    color: "#285B30",
  },

  securityText: {
    fontSize: 9.5,
    lineHeight: 14,
    color: "#718174",
    marginTop: 3,
  },

  /* LOGIN */

  loginRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },

  loginText: {
    fontSize: 11,
    color: "#788479",
    fontWeight: "600",
  },

  loginLink: {
    fontSize: 11,
    color: "#247A30",
    fontWeight: "900",
    marginLeft: 5,
  },
});