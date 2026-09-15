
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Linking,
} from "react-native";

const topics = [
  {
    emoji: "🌱",
    title: "फसल और रोग",
    subtitle: "रोग, कीट, समाधान",
  },
  {
    emoji: "☁️",
    title: "मौसम और अलर्ट",
    subtitle: "मौसम, अलर्ट, पूर्वानुमान",
  },
  {
    emoji: "📄",
    title: "रिपोर्ट और डेटा",
    subtitle: "रिपोर्ट कैसे करें, डेटा समझें",
  },
  {
    emoji: "👤",
    title: "खाता और प्रोफाइल",
    subtitle: "प्रोफाइल, लोकेशन, सेटिंग",
  },
  {
    emoji: "₹",
    title: "भुगतान और सब्सक्रिप्शन",
    subtitle: "भुगतान, प्लान, रिन्यूअल",
  },
  {
    emoji: "•••",
    title: "अन्य विषय",
    subtitle: "अन्य सामान्य प्रश्न",
  },
];

const faqs = [
  "मैं अलर्ट और नोटिफिकेशन कैसे पाऊँ?",
  "फसल की रिपोर्ट कैसे और कहाँ करें?",
  "मौसम पूर्वानुमान कितने दिनों का मिलता है?",
  "मेरी प्रोफाइल और स्थान कैसे अपडेट करें?",
  "सदस्यता (Subscription) कैसे रिन्यू करें?",
];

const contacts = [
  {
    emoji: "🟢",
    title: "WhatsApp",
    subtitle: "चैट करें",
    bg: "#EAF7EC",
    action: () => Linking.openURL("https://wa.me/916299213491"),
  },
  {
    emoji: "✉️",
    title: "ईमेल करें",
    subtitle: "support@shivexa.in",
    bg: "#EEF5FF",
    action: () => Linking.openURL("mailto:support@shivexa.in"),
  },
  {
    emoji: "📞",
    title: "कॉल करें",
    subtitle: "+91 6299213491",
    bg: "#FFF8E8",
    action: () => Linking.openURL("tel:+916299213491"),
  },
  {
    emoji: "💬",
    title: "लाइव चैट",
    subtitle: "चैट शुरू करें",
    bg: "#F6F0FF",
  },
];

export default function SupportScreen({ navigation }) {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <SafeAreaView style={styles.container}>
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
            <Text style={styles.headerTitle}>सहायता केंद्र</Text>
            <Text style={styles.headerSubtitle}>
              KrishiAlert में आपको किस चीज़ में मदद चाहिए?
            </Text>
          </View>

          <Image
            source={require("../assets/hero2.jpeg")}
            style={styles.headerImage}
          />
        </View>

        {/* SEARCH-LIKE HELP BOX */}
        <View style={styles.helpSearch}>
          <View style={styles.searchIconBox}>
            <Text style={styles.searchIcon}>?</Text>
          </View>

          <View style={styles.searchTextBox}>
            <Text style={styles.searchTitle}>आपको किस चीज़ में मदद चाहिए?</Text>
            <Text style={styles.searchSubtitle}>
              नीचे दिए गए विषय में से चुनें
            </Text>
          </View>

          <Text style={styles.searchArrow}>›</Text>
        </View>

        {/* QUICK CALL */}
        <View style={styles.supportHero}>
          <View style={styles.heroTop}>
            <View style={styles.headphoneCircle}>
              <Text style={styles.headphone}>🎧</Text>
            </View>

            <View style={styles.heroText}>
              <Text style={styles.heroTitle}>हम आपकी मदद के लिए तैयार हैं</Text>
              <Text style={styles.heroDescription}>
                किसी भी समस्या या सवाल के लिए हमारी सपोर्ट टीम से संपर्क करें।
              </Text>
            </View>
          </View>

          <View style={styles.heroBottom}>
            <View>
              <Text style={styles.availableText}>सपोर्ट उपलब्ध है</Text>
              <Text style={styles.availableTime}>
                सुबह 6 बजे से रात 10 बजे तक
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.callButton}
              onPress={() => Linking.openURL("tel:+916299213491")}
            >
              <Text style={styles.callIcon}>☎</Text>
              <Text style={styles.callButtonText}>कॉल करें</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* TOPICS */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>मदद का विषय चुनें</Text>
            <Text style={styles.sectionSubtitle}>
              अपनी समस्या के अनुसार विकल्प चुनें
            </Text>
          </View>
        </View>

        <View style={styles.topicGrid}>
          {topics.map((item, index) => (
            <TouchableOpacity
              key={index}
              activeOpacity={0.82}
              style={styles.topicCard}
            >
              <View style={styles.topicIconBox}>
                <Text style={styles.topicEmoji}>{item.emoji}</Text>
              </View>

              <Text style={styles.topicTitle}>{item.title}</Text>

              <Text style={styles.topicSubtitle}>{item.subtitle}</Text>

              <View style={styles.topicBottom}>
                <Text style={styles.openText}>देखें</Text>
                <Text style={styles.topicArrow}>›</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* FAQ */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>अक्सर पूछे जाने वाले सवाल</Text>
            <Text style={styles.sectionSubtitle}>
              सबसे सामान्य सवालों के जवाब
            </Text>
          </View>

          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.allFaq}>सभी देखें</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.faqContainer}>
          {faqs.map((item, index) => {
            const isOpen = openFaq === index;

            return (
              <TouchableOpacity
                key={index}
                activeOpacity={0.8}
                style={[
                  styles.faqItem,
                  isOpen && styles.faqItemActive,
                ]}
                onPress={() =>
                  setOpenFaq(isOpen ? null : index)
                }
              >
                <View style={styles.faqNumber}>
                  <Text style={styles.faqNumberText}>
                    {index + 1}
                  </Text>
                </View>

                <View style={styles.faqContent}>
                  <Text style={styles.faqQuestion}>{item}</Text>

                  {isOpen && (
                    <Text style={styles.faqAnswer}>
                      इस सवाल की विस्तृत जानकारी KrishiAlert के
                      संबंधित फीचर में उपलब्ध होगी।
                    </Text>
                  )}
                </View>

                <View
                  style={[
                    styles.faqPlus,
                    isOpen && styles.faqPlusActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.faqPlusText,
                      isOpen && styles.faqPlusTextActive,
                    ]}
                  >
                    {isOpen ? "−" : "+"}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* CONTACT */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>सीधे हमसे संपर्क करें</Text>
            <Text style={styles.sectionSubtitle}>
              अपनी सुविधा के अनुसार संपर्क करें
            </Text>
          </View>
        </View>

        <View style={styles.contactGrid}>
          {contacts.map((item, index) => (
            <TouchableOpacity
              key={index}
              activeOpacity={0.82}
              style={[
                styles.contactCard,
                { backgroundColor: item.bg },
              ]}
              onPress={item.action}
            >
              <View style={styles.contactTop}>
                <View style={styles.contactIconBox}>
                  <Text style={styles.contactEmoji}>
                    {item.emoji}
                  </Text>
                </View>

                <Text style={styles.contactArrow}>›</Text>
              </View>

              <Text style={styles.contactTitle}>
                {item.title}
              </Text>

              <Text style={styles.contactSubtitle}>
                {item.subtitle}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* FEEDBACK */}
        <View style={styles.feedbackCard}>
          <View style={styles.feedbackIconBox}>
            <Text style={styles.feedbackIcon}>💡</Text>
          </View>

          <View style={styles.feedbackContent}>
            <Text style={styles.feedbackTitle}>
              KrishiAlert को बेहतर बनाएं
            </Text>

            <Text style={styles.feedbackText}>
              आपका सुझाव हमारे लिए बहुत महत्वपूर्ण है।
            </Text>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.feedbackButton}
              onPress={() => navigation.navigate("Feedback")}
            >
              <Text style={styles.feedbackButtonText}>
                फीडबैक दें
              </Text>
              <Text style={styles.feedbackButtonArrow}>→</Text>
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
            <Text style={styles.activeNavText}>प्रोफ़ाइल</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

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
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  backIcon: {
    fontSize: 32,
    color: "#1C5A27",
    marginTop: -3,
  },

  headerText: {
    flex: 1,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#174C22",
  },

  headerSubtitle: {
    fontSize: 12,
    color: "#6B7568",
    marginTop: 4,
    lineHeight: 18,
  },

  headerImage: {
    width: 82,
    height: 68,
    resizeMode: "contain",
    marginLeft: 5,
  },

  /* HELP SEARCH */

  helpSearch: {
    marginHorizontal: 16,
    marginTop: 5,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E7EEE3",
  },

  searchIconBox: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#EAF6E8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },

  searchIcon: {
    fontSize: 20,
    fontWeight: "900",
    color: "#278035",
  },

  searchTextBox: {
    flex: 1,
  },

  searchTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#263427",
  },

  searchSubtitle: {
    fontSize: 11,
    color: "#7A8276",
    marginTop: 3,
  },

  searchArrow: {
    fontSize: 27,
    color: "#71806F",
    marginLeft: 5,
  },

  /* SUPPORT HERO */

  supportHero: {
    marginHorizontal: 16,
    marginTop: 14,
    borderRadius: 23,
    padding: 18,
    backgroundColor: "#1E7830",
    elevation: 5,
    shadowColor: "#1E7830",
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },

  heroTop: {
    flexDirection: "row",
    alignItems: "center",
  },

  headphoneCircle: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: "rgba(255,255,255,0.16)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 13,
  },

  headphone: {
    fontSize: 25,
  },

  heroText: {
    flex: 1,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "900",
  },

  heroDescription: {
    color: "#DCEEDD",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4,
  },

  heroBottom: {
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.15)",
    marginTop: 16,
    paddingTop: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  availableText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },

  availableTime: {
    color: "#CDE7D0",
    fontSize: 10,
    marginTop: 3,
  },

  callButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 13,
    paddingHorizontal: 15,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
  },

  callIcon: {
    color: "#21772E",
    fontSize: 15,
    marginRight: 5,
  },

  callButtonText: {
    color: "#21772E",
    fontSize: 13,
    fontWeight: "900",
  },

  /* SECTION */

  sectionHeader: {
    marginHorizontal: 16,
    marginTop: 23,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "900",
    color: "#204D27",
  },

  sectionSubtitle: {
    fontSize: 11,
    color: "#7A8377",
    marginTop: 4,
  },

  allFaq: {
    fontSize: 12,
    fontWeight: "800",
    color: "#298039",
    marginBottom: 2,
  },

  /* TOPICS */

  topicGrid: {
    paddingHorizontal: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  topicCard: {
    width: "48.2%",
    backgroundColor: "#FFFFFF",
    borderRadius: 19,
    padding: 14,
    marginBottom: 12,
    minHeight: 158,
    borderWidth: 1,
    borderColor: "#E8EEE5",
  },

  topicIconBox: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: "#F0F7ED",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 11,
  },

  topicEmoji: {
    fontSize: 24,
  },

  topicTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: "#293428",
  },

  topicSubtitle: {
    fontSize: 11,
    color: "#717A6D",
    lineHeight: 17,
    marginTop: 4,
  },

  topicBottom: {
    marginTop: "auto",
    paddingTop: 9,
    flexDirection: "row",
    alignItems: "center",
  },

  openText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#2B8137",
  },

  topicArrow: {
    fontSize: 19,
    color: "#2B8137",
    marginLeft: 4,
  },

  /* FAQ */

  faqContainer: {
    marginHorizontal: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 13,
    borderWidth: 1,
    borderColor: "#E8EEE5",
  },

  faqItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#EEF1EB",
  },

  faqItemActive: {
    alignItems: "flex-start",
  },

  faqNumber: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#EDF7EA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  faqNumberText: {
    fontSize: 11,
    fontWeight: "900",
    color: "#2A7D35",
  },

  faqContent: {
    flex: 1,
    paddingRight: 6,
  },

  faqQuestion: {
    fontSize: 13,
    lineHeight: 19,
    fontWeight: "700",
    color: "#30392F",
  },

  faqAnswer: {
    fontSize: 11,
    lineHeight: 17,
    color: "#747D71",
    marginTop: 7,
  },

  faqPlus: {
    width: 29,
    height: 29,
    borderRadius: 10,
    backgroundColor: "#F3F5F1",
    alignItems: "center",
    justifyContent: "center",
  },

  faqPlusActive: {
    backgroundColor: "#E5F3E3",
  },

  faqPlusText: {
    fontSize: 19,
    color: "#647060",
    marginTop: -2,
  },

  faqPlusTextActive: {
    color: "#247A30",
  },

  /* CONTACT */

  contactGrid: {
    paddingHorizontal: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  contactCard: {
    width: "48.2%",
    minHeight: 142,
    borderRadius: 19,
    padding: 15,
    marginBottom: 12,
  },

  contactTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  contactIconBox: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.72)",
    alignItems: "center",
    justifyContent: "center",
  },

  contactEmoji: {
    fontSize: 22,
  },

  contactArrow: {
    fontSize: 23,
    color: "#566154",
  },

  contactTitle: {
    marginTop: 14,
    fontSize: 16,
    fontWeight: "900",
    color: "#2B352A",
  },

  contactSubtitle: {
    fontSize: 11,
    color: "#6C7568",
    marginTop: 4,
  },

  /* FEEDBACK */

  feedbackCard: {
    marginHorizontal: 16,
    marginTop: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 21,
    padding: 16,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#E7EEE4",
  },

  feedbackIconBox: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: "#FFF7DA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  feedbackIcon: {
    fontSize: 23,
  },

  feedbackContent: {
    flex: 1,
  },

  feedbackTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: "#284F2E",
  },

  feedbackText: {
    fontSize: 11,
    color: "#71796D",
    marginTop: 4,
    lineHeight: 17,
  },

  feedbackButton: {
    alignSelf: "flex-start",
    marginTop: 10,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: "#EAF6E8",
    flexDirection: "row",
    alignItems: "center",
  },

  feedbackButtonText: {
    color: "#267532",
    fontSize: 11,
    fontWeight: "900",
  },

  feedbackButtonArrow: {
    color: "#267532",
    fontSize: 14,
    fontWeight: "900",
    marginLeft: 6,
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
    shadowOpacity: 0.1,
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

  activeNavItem: {
    backgroundColor: "#EEF8ED",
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
