import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  Alert,
} from 'react-native';

import React, { useEffect, useState } from 'react';
import Sound from 'react-native-sound';
import axios from 'axios';
import Geolocation from '@react-native-community/geolocation';

Sound.setCategory('Playback', true);

const Home = ({ navigation }) => {
  const phone = 6299213491;

  const [data, setData] = useState(null);
  const [pest, setpest] = useState(null);
  const [active, setactive] = useState(null);
  const [alert, setalert] = useState(null);
  const [loader, setlader] = useState(true);
  const [risk, setrisk] = useState(require('../assets/low.jpeg'));

  useEffect(() => {
    // =========================
    // SOUND
    // =========================
    const sound = new Sound(
      'alert.mpeg',
      Sound.MAIN_BUNDLE,
      error => {
        if (error) {
          console.log('Sound Error:', error);
        } else {
          console.log('Sound Loaded');
        }
      },
    );

    // =========================
    // WEATHER + PEST API
    // =========================
    const getWeather = async (lat, lon) => {
      setlader(true);

      try {
        // =========================
        // PEST API
        // =========================
        try {
          const resp = await axios.get(
            'http://192.168.0.108:5000/dhan/pestapi',
            {
              params: {
                lat: lat,
                lon: lon,
              },
            },
          );

          console.log(
            'FULL RESPONSE:',
            JSON.stringify(resp.data, null, 2),
          );

          const pestData = resp.data.riskdata;

          console.log('PEST DATA:', pestData);

          setpest(pestData);

          const topPest = pestData?.[0];

          console.log('TOP PEST:', topPest);

          // =========================
          // RISK IMAGE
          // =========================
          if (topPest?.riskLevel === 'High') {
            setrisk(require('../assets/high.jpeg'));
          } else if (topPest?.riskLevel === 'Medium') {
            setrisk(require('../assets/medium.jpeg'));
          } else {
            setrisk(require('../assets/low.jpeg'));
          }
        } catch (err) {
          console.log(
            'Pest API Error:',
            err.response?.data || err.message,
          );
        }
      } catch (err) {
        console.log('GET WEATHER ERROR:', err);
      } finally {
        setlader(false);
        console.log('Loader OFF');
      }
    };

    // =========================
    // GET LOCATION
    // =========================
    Geolocation.getCurrentPosition(
      position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        console.log('LATITUDE:', lat);
        console.log('LONGITUDE:', lon);

        getWeather(lat, lon);
      },

      error => {
        console.log('LOCATION ERROR:', error);
        setlader(false);
      },

      {
        enableHighAccuracy: false,
        timeout: 30000,
        maximumAge: 10000,
      },
    );

    // =========================
    // CLEANUP
    // =========================
    return () => {
      sound.release();
    };
  }, []);

  // =========================
  // HELPERS
  // =========================

  const topPest = pest?.[0];

  const riskColor =
    topPest?.riskLevel === 'High'
      ? '#D93025'
      : topPest?.riskLevel === 'Medium'
      ? '#E88A00'
      : '#258B35';

  const riskBg =
    topPest?.riskLevel === 'High'
      ? '#FFF0EE'
      : topPest?.riskLevel === 'Medium'
      ? '#FFF7E8'
      : '#EEF9F0';

  const getRiskText = () => {
    if (topPest?.riskLevel === 'High') return 'उच्च जोखिम';
    if (topPest?.riskLevel === 'Medium') return 'मध्यम जोखिम';
    return 'कम जोखिम';
  };

  const getCropStatus = () => {
    if (topPest?.riskLevel === 'High') return 'ध्यान देने की जरूरत';
    if (topPest?.riskLevel === 'Medium') return 'निगरानी रखें';
    return 'अच्छी स्थिति';
  };

  // =========================
  // LOADER
  // =========================

  if (loader) {
    return (
      <View style={styles.loaderContainer}>

        <View style={styles.skeletonHero}>
          <View style={styles.skeletonCircle} />
          <View>
            <View style={styles.skeletonLineLarge} />
            <View style={styles.skeletonLineSmall} />
          </View>
        </View>

        <View style={styles.skeletonCard}>
          <View style={styles.skeletonLineMedium} />
          <View style={styles.skeletonLineLarge} />
          <View style={styles.skeletonLineSmall} />
        </View>


        <View style={styles.skeletonRisk}>
          <View style={styles.skeletonRiskCircle} />
          <View style={{ flex: 1 }}>
            <View style={styles.skeletonLineMedium} />
            <View style={styles.skeletonLineLarge} />
            <View style={styles.skeletonLineSmall} />
          </View>
        </View>


        <View style={styles.skeletonCard}>
          <View style={styles.skeletonLineMedium} />
          <View style={styles.skeletonLineLarge} />
          <View style={styles.skeletonLineSmall} />
        </View>


        <View style={styles.skeletonWeather}>
          <View style={styles.skeletonBox} />
          <View style={styles.skeletonBox} />
          <View style={styles.skeletonBox} />
          <View style={styles.skeletonBox} />
        </View>

      </View>
    );
  }

  // =========================
  // MAIN UI
  // =========================

  return (
    <View style={styles.container}>

      <View style={styles.contentArea}>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >

          {/* =========================
              HEADER
          ========================= */}

          <ImageBackground
            source={require('../assets/hero.jpeg')}
            style={styles.hero}
            imageStyle={styles.heroImage}
            resizeMode="cover"
          >

            <View style={styles.heroOverlay} />

            <View style={styles.headerRow}>

              <View style={styles.headerTextContainer}>

                <Text style={styles.greeting}>
                  नमस्ते, शिवम भाई! 👋
                </Text>

                <View style={styles.locationRow}>
                  <Text style={styles.locationIcon}>⌖</Text>

                  <Text style={styles.locationText}>
                    मोतिहारी, बिहार
                  </Text>
                </View>

              </View>

              <TouchableOpacity
                style={styles.notificationButton}
                activeOpacity={0.8}
              >
                <Text style={styles.notificationIcon}>
                  🔔
                </Text>

                <View style={styles.notificationDot} />
              </TouchableOpacity>

            </View>

            <View style={styles.heroBottom}>

              <View>
                <Text style={styles.heroSmallText}>
                  आपकी फसल की निगरानी
                </Text>

                <Text style={styles.heroTitle}>
                  KrishiAlert
                </Text>
              </View>

              <View style={styles.liveBadge}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>LIVE</Text>
              </View>

            </View>

          </ImageBackground>


          {/* =========================
              CROP SECTION TITLE
          ========================= */}

          <View style={styles.sectionHeader}>

            <Text style={styles.sectionTitle}>
              आपकी फसल
            </Text>

            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor: riskBg,
                },
              ]}
            >
              <View
                style={[
                  styles.statusDot,
                  {
                    backgroundColor: riskColor,
                  },
                ]}
              />

              <Text
                style={[
                  styles.statusText,
                  {
                    color: riskColor,
                  },
                ]}
              >
                {getCropStatus()}
              </Text>
            </View>

          </View>


          {/* =========================
              CROP CARD
          ========================= */}

          <View style={styles.cropCard}>

            <View style={styles.cropMain}>

              <View
                style={[
                  styles.cropImageWrapper,
                  {
                    borderColor: riskColor,
                  },
                ]}
              >
                <Image
                  source={risk}
                  style={styles.cropImage}
                />
              </View>

              <View style={styles.cropInfo}>

                <Text style={styles.cropName}>
                  {active?.fasalType || 'धान'}
                </Text>

                <Text style={styles.sowingLabel}>
                  बुवाई की तारीख
                </Text>

                <Text style={styles.sowingDate}>
                  {active?.sowingDate || '--'}
                </Text>

                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('Fasalselect')
                  }
                >
                  <Text style={styles.changeCrop}>
                    फसल बदलें  ›
                  </Text>
                </TouchableOpacity>

              </View>

            </View>


            <View style={styles.cropActions}>

              <TouchableOpacity style={styles.cropAction}>
                <Image
                  source={require('../assets/fasal.jpeg')}
                  style={styles.actionImage}
                />
                <Text style={styles.actionText}>
                  फसल की स्थिति
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.cropAction}>
                <Image
                  source={require('../assets/calender.jpeg')}
                  style={styles.actionImage}
                />
                <Text style={styles.actionText}>
                  फसल कैलेंडर
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.cropAction}>
                <Image
                  source={require('../assets/salah.jpeg')}
                  style={styles.actionImage}
                />
                <Text style={styles.actionText}>
                  सलाह
                </Text>
              </TouchableOpacity>

            </View>

          </View>


          {/* =========================
              TODAY RISK
          ========================= */}

          <View style={styles.sectionHeaderRisk}>

            <View>
              <Text style={styles.sectionTitle}>
                आज का जोखिम
              </Text>

              <Text style={styles.sectionSubTitle}>
                आपकी फसल के लिए वर्तमान स्थिति
              </Text>
            </View>

            <View
              style={[
                styles.riskLevelBadge,
                {
                  backgroundColor: riskBg,
                },
              ]}
            >
              <Text
                style={[
                  styles.riskLevelText,
                  {
                    color: riskColor,
                  },
                ]}
              >
                {getRiskText()}
              </Text>
            </View>

          </View>


          <View
            style={[
              styles.riskCard,
              {
                borderTopColor: riskColor,
              },
            ]}
          >

            <View style={styles.riskTop}>

              <View style={styles.riskInformation}>

                <Text style={styles.riskSmallTitle}>
                  सबसे अधिक जोखिम
                </Text>

                <Text
                  style={[
                    styles.pestName,
                    {
                      color: riskColor,
                    },
                  ]}
                >
                  {topPest?.name_hi || 'जानकारी उपलब्ध नहीं'}
                </Text>

                <Text style={styles.scientificName}>
                  {topPest?.name_scientific
                    ? `(${topPest.name_scientific})`
                    : ''}
                </Text>

                <Text style={styles.actionHeading}>
                  अभी क्या करें?
                </Text>

                {topPest?.action
                  ?.slice(0, 2)
                  ?.map((value, index) => (
                    <View
                      key={index}
                      style={styles.actionRow}
                    >
                      <Text
                        style={[
                          styles.actionBullet,
                          {
                            color: riskColor,
                          },
                        ]}
                      >
                        •
                      </Text>

                      <Text style={styles.actionValue}>
                        {value}
                      </Text>
                    </View>
                  ))}

              </View>


              <View style={styles.riskVisual}>

                <View
                  style={[
                    styles.riskImageWrapper,
                    {
                      borderColor: riskColor,
                    },
                  ]}
                >
                  <Image
                    source={risk}
                    style={styles.riskImage}
                    resizeMode="cover"
                  />
                </View>

                <Text
                  style={[
                    styles.riskScore,
                    {
                      color: riskColor,
                    },
                  ]}
                >
                  {topPest?.riskScore ?? 0}%
                </Text>

                <Text style={styles.riskScoreLabel}>
                  जोखिम
                </Text>

              </View>

            </View>


            <View style={styles.confidenceRow}>

              <View style={styles.confidenceItem}>
                <Text style={styles.confidenceLabel}>
                  जोखिम स्तर
                </Text>

                <Text
                  style={[
                    styles.confidenceValue,
                    {
                      color: riskColor,
                    },
                  ]}
                >
                  {getRiskText()}
                </Text>
              </View>

              <View style={styles.verticalDivider} />

              <View style={styles.confidenceItem}>
                <Text style={styles.confidenceLabel}>
                  अनुमान की विश्वसनीयता
                </Text>

                <Text style={styles.confidenceValue}>
                  {topPest?.confidence ?? 0}%
                </Text>
              </View>

            </View>


            <View
              style={[
                styles.detailBar,
                {
                  backgroundColor: riskBg,
                },
              ]}
            >

              <Text style={styles.detailText}>
                🌿  फसल को सुरक्षित रखने की पूरी जानकारी देखें
              </Text>

              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('Risk', {
                    pest,
                    risk,
                  })
                }
              >
                <Text
                  style={[
                    styles.detailButton,
                    {
                      color: riskColor,
                    },
                  ]}
                >
                  विस्तृत देखें  ›
                </Text>
              </TouchableOpacity>

            </View>

          </View>


          {/* =========================
              72 HOURS RISK
          ========================= */}

          <View style={styles.sectionHeaderSimple}>
            <View>
              <Text style={styles.sectionTitle}>
                पिछले 72 घंटों का जोखिम
              </Text>

              <Text style={styles.sectionSubTitle}>
                जोखिम में बदलाव
              </Text>
            </View>
          </View>


          <View style={styles.chartCard}>

            <View style={styles.chartTop}>

              <Text style={styles.chartLabel}>
                जोखिम स्तर
              </Text>

              <View style={styles.chartLegend}>

                <View style={styles.legendItem}>
                  <View
                    style={[
                      styles.legendDot,
                      {
                        backgroundColor: '#258B35',
                      },
                    ]}
                  />
                  <Text style={styles.legendText}>
                    कम
                  </Text>
                </View>

                <View style={styles.legendItem}>
                  <View
                    style={[
                      styles.legendDot,
                      {
                        backgroundColor: '#E88A00',
                      },
                    ]}
                  />
                  <Text style={styles.legendText}>
                    मध्यम
                  </Text>
                </View>

              </View>

            </View>


            <View style={styles.chartArea}>

              {pest?.map((value, index) => {

                const barColor =
                  value.riskLevel === 'High'
                    ? '#D93025'
                    : value.riskLevel === 'Medium'
                    ? '#E88A00'
                    : '#258B35';

                const height =
                  Math.max(
                    8,
                    Math.min(
                      Number(value.riskScore) || 0,
                      100,
                    ),
                  );

                return (
                  <View
                    key={index}
                    style={styles.chartColumn}
                  >

                    <Text
                      style={[
                        styles.chartValue,
                        {
                          color: barColor,
                        },
                      ]}
                    >
                      {value.riskScore}
                    </Text>

                    <View
                      style={styles.chartBarBackground}
                    >
                      <View
                        style={[
                          styles.chartBar,
                          {
                            height: `${height}%`,
                            backgroundColor: barColor,
                          },
                        ]}
                      />
                    </View>

                    <Text style={styles.chartIndex}>
                      {index + 1}
                    </Text>

                  </View>
                );
              })}

            </View>

          </View>


          {/* =========================
              WEATHER
          ========================= */}

          <View style={styles.sectionHeaderSimple}>

            <View>
              <Text style={styles.sectionTitle}>
                आज का मौसम
              </Text>

              <Text style={styles.sectionSubTitle}>
                आपकी फसल के क्षेत्र का मौसम
              </Text>
            </View>

          </View>


          <View style={styles.weatherCard}>

            <View style={styles.weatherMain}>

              <View style={styles.temperatureBlock}>

                <Text style={styles.weatherIcon}>
                  ☁️
                </Text>

                <View>

                  <Text style={styles.temperature}>
                    {Math.round(topPest?.temp || 0)}
                    <Text style={styles.degree}>
                      °C
                    </Text>
                  </Text>

                  <Text style={styles.weatherDescription}>
                    आंशिक बादल
                  </Text>

                </View>

              </View>


              <View style={styles.weatherDivider} />


              <View style={styles.weatherItem}>

                <Text style={styles.weatherEmoji}>
                  💧
                </Text>

                <Text style={styles.weatherValue}>
                  {Math.round(topPest?.humidity || 0)}%
                </Text>

                <Text style={styles.weatherLabel}>
                  नमी
                </Text>

              </View>


              <View style={styles.weatherDivider} />


              <View style={styles.weatherItem}>

                <Text style={styles.weatherEmoji}>
                  🌧️
                </Text>

                <Text style={styles.weatherValue}>
                  {Math.floor(
                    topPest?.rainfall_72_hrs || 0,
                  )}
                  mm
                </Text>

                <Text
                  style={styles.weatherLabel}
                  numberOfLines={2}
                >
                  72 घंटे की बारिश
                </Text>

              </View>


              <View style={styles.weatherDivider} />


              <View style={styles.weatherItem}>

                <Text style={styles.weatherEmoji}>
                  🌬️
                </Text>

                <Text style={styles.weatherValue}>
                  {Math.ceil(topPest?.wind || 0)}
                  km/h
                </Text>

                <Text style={styles.weatherLabel}>
                  हवा
                </Text>

              </View>

            </View>


            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Weathershow')
              }
              style={styles.weatherMore}
            >
              <Text style={styles.weatherMoreText}>
                पूरा मौसम देखें  ›
              </Text>
            </TouchableOpacity>

          </View>


          {/* =========================
              QUICK SERVICES
          ========================= */}

          <View style={styles.sectionHeaderSimple}>

            <View>
              <Text style={styles.sectionTitle}>
                जल्दी पहुँचे
              </Text>

              <Text style={styles.sectionSubTitle}>
                जरूरी जानकारी एक जगह
              </Text>
            </View>

          </View>


          <View style={styles.quickCard}>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Risk', {
                  pest,
                  risk,
                })
              }
              style={styles.quickItem}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.quickIconBox,
                  {
                    backgroundColor: '#EEF8ED',
                  },
                ]}
              >
                <Image
                  source={require('../assets/jokhim.jpeg')}
                  style={styles.quickImage}
                />
              </View>

              <Text style={styles.quickText}>
                रोग जोखिम
              </Text>

              <Text style={styles.quickArrow}>
                ›
              </Text>
            </TouchableOpacity>


            <TouchableOpacity
              onPress={() =>
                navigation.navigate('Samuday')
              }
              style={styles.quickItem}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.quickIconBox,
                  {
                    backgroundColor: '#EEF8ED',
                  },
                ]}
              >
                <Image
                  source={require('../assets/areaReport.jpeg')}
                  style={styles.quickImage}
                />
              </View>

              <Text style={styles.quickText}>
                पास के किसान
              </Text>

              <Text style={styles.quickArrow}>
                ›
              </Text>
            </TouchableOpacity>


            <TouchableOpacity
              onPress={() =>
                Alert.alert(
                  '🌱 Coming Soon',
                  'यह फीचर जल्द ही उपलब्ध होगा। KrishiAlert में आपके लिए और भी उपयोगी सुविधाएँ आने वाली हैं।',
                )
              }
              style={styles.quickItem}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.quickIconBox,
                  {
                    backgroundColor: '#EEF8ED',
                  },
                ]}
              >
                <Image
                  source={require('../assets/upchar.jpeg')}
                  style={styles.quickImage}
                />
              </View>

              <Text style={styles.quickText}>
                उपचार और सलाह
              </Text>

              <Text style={styles.quickArrow}>
                ›
              </Text>
            </TouchableOpacity>


            <TouchableOpacity
              onPress={() =>
                Alert.alert(
                  '🌱 Coming Soon',
                  'यह फीचर जल्द ही उपलब्ध होगा। KrishiAlert में आपके लिए और भी उपयोगी सुविधाएँ आने वाली हैं।',
                )
              }
              style={styles.quickItem}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.quickIconBox,
                  {
                    backgroundColor: '#EEF8ED',
                  },
                ]}
              >
                <Image
                  source={require('../assets/krishiDukan.jpeg')}
                  style={styles.quickImage}
                />
              </View>

              <Text style={styles.quickText}>
                कृषि दुकान
              </Text>

              <Text style={styles.quickArrow}>
                ›
              </Text>
            </TouchableOpacity>

          </View>


          {/* =========================
              NEARBY REPORT
          ========================= */}

          <View style={styles.sectionHeaderSimple}>

            <View>
              <Text style={styles.sectionTitle}>
                आपके आस-पास की रिपोर्ट
              </Text>

              <Text style={styles.sectionSubTitle}>
                आसपास के किसानों की जानकारी
              </Text>
            </View>

          </View>


          <View style={styles.nearbyCard}>

            <View style={styles.nearbyLeft}>

              <View style={styles.nearbyCountCircle}>
                <Text style={styles.nearbyCount}>
                  5
                </Text>
              </View>

              <Text style={styles.nearbyTitle}>
                किसानों ने
              </Text>

              <Text style={styles.nearbySubTitle}>
                रोग की रिपोर्ट की है
              </Text>

              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('Samuday')
                }
                style={styles.mapButton}
              >
                <Text style={styles.mapButtonText}>
                  मानचित्र पर देखें  ›
                </Text>
              </TouchableOpacity>

            </View>


            <View style={styles.nearbyRight}>

              {/* REPORT 1 */}

              <View style={styles.reportRow}>

                <View
                  style={[
                    styles.reportImageWrapper,
                    {
                      borderColor: '#D93025',
                    },
                  ]}
                >
                  <Image
                    source={require('../assets/high.jpeg')}
                    style={styles.reportImage}
                  />
                </View>

                <View style={styles.reportInfo}>
                  <Text style={styles.reportName}>
                    पीला धब्बा रोग
                  </Text>

                  <Text style={styles.reportDistance}>
                    2.3 किमी दूर
                  </Text>
                </View>

                <View style={styles.highBadge}>
                  <Text style={styles.highBadgeText}>
                    उच्च
                  </Text>
                </View>

              </View>


              {/* REPORT 2 */}

              <View style={styles.reportRow}>

                <View
                  style={[
                    styles.reportImageWrapper,
                    {
                      borderColor: '#E88A00',
                    },
                  ]}
                >
                  <Image
                    source={require('../assets/medium.jpeg')}
                    style={styles.reportImage}
                  />
                </View>

                <View style={styles.reportInfo}>
                  <Text style={styles.reportName}>
                    पीला धब्बा रोग
                  </Text>

                  <Text style={styles.reportDistance}>
                    2.3 किमी दूर
                  </Text>
                </View>

                <View style={styles.mediumBadge}>
                  <Text style={styles.mediumBadgeText}>
                    मध्यम
                  </Text>
                </View>

              </View>


              {/* REPORT 3 */}

              <View style={styles.reportRow}>

                <View
                  style={[
                    styles.reportImageWrapper,
                    {
                      borderColor: '#258B35',
                    },
                  ]}
                >
                  <Image
                    source={require('../assets/low.jpeg')}
                    style={styles.reportImage}
                  />
                </View>

                <View style={styles.reportInfo}>
                  <Text style={styles.reportName}>
                    पीला धब्बा रोग
                  </Text>

                  <Text style={styles.reportDistance}>
                    2.3 किमी दूर
                  </Text>
                </View>

                <View style={styles.lowBadge}>
                  <Text style={styles.lowBadgeText}>
                    कम
                  </Text>
                </View>

              </View>

            </View>

          </View>


          {/* <View style={{ height: 100}} /> */}

        </ScrollView>

      </View>


      {/* =========================
          BOTTOM NAVIGATION
      ========================= */}

      <View style={styles.bottomNavContainer}>

        <View style={styles.bottomNav}>

          <TouchableOpacity
            onPress={() => navigation.navigate('Home')}
            style={[
              styles.navItem,
              styles.activeNavItem,
            ]}
          >
            <Text style={styles.activeNavIcon}>
              ⌂
            </Text>

            <Text style={styles.activeNavText}>
              होम
            </Text>
          </TouchableOpacity>


          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Samuday')
            }
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>
              ♟
            </Text>

            <Text style={styles.navText}>
              समुदाय
            </Text>
          </TouchableOpacity>


          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Report')
            }
            style={styles.reportNavButton}
          >
            <Text style={styles.reportNavIcon}>
              ⚘
            </Text>

            <Text style={styles.reportNavText}>
              रिपोर्ट
            </Text>
          </TouchableOpacity>


          <TouchableOpacity
            onPress={() =>
              navigation.navigate('History')
            }
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>
              ⎘
            </Text>

            <Text style={styles.navText}>
              इतिहास
            </Text>
          </TouchableOpacity>


          <TouchableOpacity
            onPress={() =>
              navigation.navigate('Profile')
            }
            style={styles.navItem}
          >
            <Text style={styles.navIcon}>
              ☻
            </Text>

            <Text style={styles.navText}>
              प्रोफ़ाइल
            </Text>
          </TouchableOpacity>

        </View>

      </View>

    </View>
  );
};

export default Home;


// ======================================================
// STYLES
// ======================================================

const styles = StyleSheet.create({

  // =========================
  // MAIN
  // =========================

  container: {
    flex: 1,
    backgroundColor: '#F7FAF6',
  },

  contentArea: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 20,
  },


  // =========================
  // LOADER
  // =========================

  loaderContainer: {
    flex: 1,
    backgroundColor: '#F7FAF6',
    padding: 16,
  },

  skeletonHero: {
    height: 190,
    borderRadius: 22,
    backgroundColor: '#E8ECE7',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },

  skeletonCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#DDE3DB',
    marginRight: 15,
  },

  skeletonLineLarge: {
    width: 150,
    height: 13,
    borderRadius: 7,
    backgroundColor: '#DDE3DB',
    marginBottom: 10,
  },

  skeletonLineMedium: {
    width: 110,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#DDE3DB',
    marginBottom: 10,
  },

  skeletonLineSmall: {
    width: 80,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#DDE3DB',
  },

  skeletonCard: {
    height: 140,
    borderRadius: 20,
    backgroundColor: '#E8ECE7',
    marginTop: 16,
    padding: 20,
    justifyContent: 'center',
  },

  skeletonRisk: {
    height: 210,
    borderRadius: 20,
    backgroundColor: '#E8ECE7',
    marginTop: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },

  skeletonRiskCircle: {
    height: 100,
    width: 100,
    borderRadius: 50,
    backgroundColor: '#DDE3DB',
    marginRight: 20,
  },

  skeletonWeather: {
    height: 115,
    borderRadius: 20,
    backgroundColor: '#E8ECE7',
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  skeletonBox: {
    width: 55,
    height: 55,
    borderRadius: 12,
    backgroundColor: '#DDE3DB',
  },


  // =========================
  // HERO
  // =========================

  hero: {
    height: 230,
    justifyContent: 'space-between',
    paddingTop: 35,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  heroImage: {
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.48)',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerTextContainer: {
    flex: 1,
  },

  greeting: {
    fontSize: 20,
    fontWeight: '800',
    color: '#172018',
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
  },

  locationIcon: {
    fontSize: 17,
    color: '#247A2D',
    marginRight: 4,
  },

  locationText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#465348',
  },

  notificationButton: {
    height: 46,
    width: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  notificationIcon: {
    fontSize: 21,
  },

  notificationDot: {
    position: 'absolute',
    right: 10,
    top: 9,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#E53935',
  },

  heroBottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },

  heroSmallText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#425047',
  },

  heroTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#177126',
    marginTop: 2,
  },

  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
  },

  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#28A745',
    marginRight: 6,
  },

  liveText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#247A2D',
  },


  // =========================
  // SECTION
  // =========================

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginTop: 20,
    marginBottom: 10,
  },

  sectionHeaderSimple: {
    paddingHorizontal: 18,
    marginTop: 22,
    marginBottom: 10,
  },

  sectionHeaderRisk: {
    paddingHorizontal: 18,
    marginTop: 22,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#18221A',
  },

  sectionSubTitle: {
    fontSize: 11,
    color: '#7A837C',
    marginTop: 3,
    fontWeight: '500',
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusDot: {
    height: 7,
    width: 7,
    borderRadius: 4,
    marginRight: 6,
  },

  statusText: {
    fontSize: 11,
    fontWeight: '800',
  },


  // =========================
  // CROP CARD
  // =========================

  cropCard: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 15,
    elevation: 3,
    shadowColor: '#234B27',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  cropMain: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  cropImageWrapper: {
    height: 88,
    width: 88,
    borderRadius: 44,
    overflow: 'hidden',
    borderWidth: 3,
  },

  cropImage: {
    height: '100%',
    width: '100%',
  },

  cropInfo: {
    marginLeft: 15,
    flex: 1,
  },

  cropName: {
    fontSize: 23,
    fontWeight: '800',
    color: '#23772E',
  },

  sowingLabel: {
    fontSize: 10,
    color: '#7B847C',
    marginTop: 4,
  },

  sowingDate: {
    fontSize: 12,
    fontWeight: '700',
    color: '#29332B',
    marginTop: 2,
  },

  changeCrop: {
    fontSize: 12,
    fontWeight: '800',
    color: '#23772E',
    marginTop: 7,
  },

  cropActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#EEF1ED',
  },

  cropAction: {
    width: '31%',
    height: 70,
    borderRadius: 13,
    backgroundColor: '#F8FBF7',
    borderWidth: 1,
    borderColor: '#E1EADF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  actionImage: {
    height: 38,
    width: 38,
    resizeMode: 'contain',
  },

  actionText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#374238',
    textAlign: 'center',
    marginTop: 3,
  },


  // =========================
  // RISK CARD
  // =========================

  riskLevelBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
  },

  riskLevelText: {
    fontSize: 10,
    fontWeight: '800',
  },

  riskCard: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderTopWidth: 4,
    padding: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 9,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  riskTop: {
    flexDirection: 'row',
  },

  riskInformation: {
    flex: 1,
    paddingRight: 8,
  },

  riskSmallTitle: {
    fontSize: 10,
    color: '#8A938C',
    fontWeight: '600',
  },

  pestName: {
    fontSize: 20,
    fontWeight: '900',
    marginTop: 4,
  },

  scientificName: {
    fontSize: 10,
    color: '#858D86',
    marginTop: 2,
    fontStyle: 'italic',
  },

  actionHeading: {
    fontSize: 13,
    fontWeight: '800',
    color: '#277531',
    marginTop: 13,
    marginBottom: 5,
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 3,
  },

  actionBullet: {
    fontSize: 15,
    fontWeight: '900',
    marginRight: 5,
    lineHeight: 15,
  },

  actionValue: {
    flex: 1,
    fontSize: 10.5,
    color: '#3E4740',
    lineHeight: 15,
  },

  riskVisual: {
    width: 105,
    alignItems: 'center',
  },

  riskImageWrapper: {
    height: 88,
    width: 88,
    borderRadius: 44,
    overflow: 'hidden',
    borderWidth: 3,
  },

  riskImage: {
    height: '100%',
    width: '100%',
  },

  riskScore: {
    fontSize: 22,
    fontWeight: '900',
    marginTop: 7,
  },

  riskScoreLabel: {
    fontSize: 9,
    color: '#858D86',
    fontWeight: '600',
  },

  confidenceRow: {
    marginTop: 15,
    paddingVertical: 10,
    backgroundColor: '#F8FAF7',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },

  confidenceItem: {
    flex: 1,
    alignItems: 'center',
  },

  confidenceLabel: {
    fontSize: 9,
    color: '#8A938C',
    textAlign: 'center',
  },

  confidenceValue: {
    fontSize: 12,
    fontWeight: '800',
    color: '#29332B',
    marginTop: 3,
  },

  verticalDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#DDE3DD',
  },

  detailBar: {
    minHeight: 43,
    marginTop: 12,
    borderRadius: 12,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  detailText: {
    flex: 1,
    fontSize: 10,
    color: '#414941',
    fontWeight: '600',
  },

  detailButton: {
    fontSize: 11,
    fontWeight: '900',
    marginLeft: 8,
  },


  // =========================
  // CHART
  // =========================

  chartCard: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  chartTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  chartLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#6C756E',
  },

  chartLegend: {
    flexDirection: 'row',
    gap: 12,
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  legendDot: {
    height: 7,
    width: 7,
    borderRadius: 4,
    marginRight: 4,
  },

  legendText: {
    fontSize: 9,
    color: '#737C75',
  },

  chartArea: {
    height: 135,
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: '#E8ECE8',
  },

  chartColumn: {
    height: 125,
    width: 18,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },

  chartValue: {
    fontSize: 8,
    fontWeight: '800',
    marginBottom: 4,
  },

  chartBarBackground: {
    height: 95,
    width: 13,
    backgroundColor: '#F0F3EF',
    borderRadius: 8,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },

  chartBar: {
    width: '100%',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },

  chartIndex: {
    fontSize: 8,
    color: '#9AA19B',
    marginTop: 5,
  },


  // =========================
  // WEATHER
  // =========================

  weatherCard: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingTop: 14,
    paddingBottom: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  weatherMain: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  temperatureBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
  },

  weatherIcon: {
    fontSize: 31,
    marginRight: 5,
  },

  temperature: {
    fontSize: 30,
    fontWeight: '900',
    color: '#202820',
  },

  degree: {
    fontSize: 17,
  },

  weatherDescription: {
    fontSize: 9,
    color: '#788178',
    fontWeight: '600',
  },

  weatherDivider: {
    height: 47,
    width: 1,
    backgroundColor: '#E3E7E3',
  },

  weatherItem: {
    width: 62,
    alignItems: 'center',
  },

  weatherEmoji: {
    fontSize: 17,
  },

  weatherValue: {
    fontSize: 12,
    fontWeight: '800',
    color: '#273028',
    marginTop: 2,
  },

  weatherLabel: {
    fontSize: 8,
    color: '#7A827B',
    textAlign: 'center',
    marginTop: 2,
  },

  weatherMore: {
    alignItems: 'flex-end',
    paddingHorizontal: 15,
    paddingTop: 9,
  },

  weatherMoreText: {
    color: '#24772E',
    fontSize: 11,
    fontWeight: '800',
  },


  // =========================
  // QUICK SERVICES
  // =========================

  quickCard: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  quickItem: {
    width: '24%',
    alignItems: 'center',
    paddingVertical: 5,
  },

  quickIconBox: {
    height: 54,
    width: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  quickImage: {
    height: 38,
    width: 38,
    resizeMode: 'contain',
  },

  quickText: {
    fontSize: 9,
    fontWeight: '800',
    textAlign: 'center',
    color: '#3B453D',
    marginTop: 6,
    lineHeight: 12,
  },

  quickArrow: {
    fontSize: 13,
    color: '#2B7A34',
    fontWeight: '900',
    marginTop: 1,
  },


  // =========================
  // NEARBY REPORT
  // =========================

  nearbyCard: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    flexDirection: 'row',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  nearbyLeft: {
    width: '35%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: 8,
  },

  nearbyCountCircle: {
    height: 48,
    width: 48,
    borderRadius: 24,
    backgroundColor: '#EEF8ED',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#D5EBD2',
  },

  nearbyCount: {
    fontSize: 21,
    fontWeight: '900',
    color: '#24762D',
  },

  nearbyTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: '#283129',
    marginTop: 6,
  },

  nearbySubTitle: {
    fontSize: 9,
    color: '#7C857D',
    textAlign: 'center',
    marginTop: 2,
  },

  mapButton: {
    marginTop: 9,
    backgroundColor: '#EEF8ED',
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },

  mapButtonText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#24762D',
  },

  nearbyRight: {
    width: '65%',
    paddingLeft: 7,
  },

  reportRow: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2EF',
  },

  reportImageWrapper: {
    height: 40,
    width: 40,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 2,
  },

  reportImage: {
    height: '100%',
    width: '100%',
  },

  reportInfo: {
    flex: 1,
    paddingHorizontal: 8,
  },

  reportName: {
    fontSize: 10,
    fontWeight: '800',
    color: '#303830',
  },

  reportDistance: {
    fontSize: 8,
    color: '#8A928B',
    marginTop: 3,
  },

  highBadge: {
    backgroundColor: '#FFF0EE',
    borderRadius: 7,
    paddingHorizontal: 7,
    paddingVertical: 5,
  },

  highBadgeText: {
    fontSize: 8,
    fontWeight: '800',
    color: '#D93025',
  },

  mediumBadge: {
    backgroundColor: '#FFF6E5',
    borderRadius: 7,
    paddingHorizontal: 7,
    paddingVertical: 5,
  },

  mediumBadgeText: {
    fontSize: 8,
    fontWeight: '800',
    color: '#E88A00',
  },

  lowBadge: {
    backgroundColor: '#EEF8ED',
    borderRadius: 7,
    paddingHorizontal: 7,
    paddingVertical: 5,
  },

  lowBadgeText: {
    fontSize: 8,
    fontWeight: '800',
    color: '#258B35',
  },


  // =========================
  // BOTTOM NAV
  // =========================

  bottomNavContainer: {
    height: 76,
    backgroundColor: '#F7FAF6',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 5,
  },

  bottomNav: {
    width: '94%',
    height: 67,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    elevation: 8,
    shadowColor: '#000',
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
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },

  activeNavItem: {
    backgroundColor: '#EEF8ED',
  },

  navIcon: {
    fontSize: 22,
    color: '#53835A',
  },

  navText: {
    fontSize: 9,
    fontWeight: '700',
    color: '#638069',
    marginTop: 2,
  },

  activeNavIcon: {
    fontSize: 23,
    color: '#19742A',
  },

  activeNavText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#19742A',
    marginTop: 2,
  },

  reportNavButton: {
    height: 58,
    width: 68,
    borderRadius: 20,
    backgroundColor: '#24852F',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -22,
    borderWidth: 4,
    borderColor: '#F7FAF6',
    elevation: 5,
  },

  reportNavIcon: {
    fontSize: 22,
    color: '#FFFFFF',
  },

  reportNavText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#FFFFFF',
    marginTop: 1,
  },

});