import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  StatusBar,
} from 'react-native';
import React, { useState } from 'react';

const { width, height } = Dimensions.get('window');

const PageIndicator = ({ active }) => {
  return (
    <View style={styles.indicatorRow}>
      {[1, 2, 3].map((item) => (
        <View
          key={item}
          style={[
            styles.indicator,
            active === item && styles.activeIndicator,
          ]}
        />
      ))}
    </View>
  );
};

const SkipButton = ({ navigation }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => navigation.navigate('Login')}
      style={styles.skipButton}
    >
      <Text style={styles.skipText}>छोड़ें</Text>
    </TouchableOpacity>
  );
};

const BottomNavigation = ({
  onBack,
  onNext,
  isFirst = false,
  isLast = false,
}) => {
  return (
    <View style={styles.bottomArea}>
      <View style={styles.bottomInner}>
        {!isFirst ? (
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={onBack}
            style={styles.backButton}
          >
            <Text style={styles.backIcon}>‹</Text>
            <Text style={styles.backText}>पिछला</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.bottomPlaceholder} />
        )}

        <View style={styles.bottomCenter}>
          <Text style={styles.swipeText}>
            {isLast ? 'शुरू करें' : 'आगे बढ़ें'}
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={onNext}
          style={[
            styles.nextButton,
            isLast && styles.startButton,
          ]}
        >
          <Text style={styles.nextText}>
            {isLast ? 'शुरू करें' : '›'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const Page1 = ({ navigation, setnext }) => {
  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      <View style={styles.imageSection}>
        <ImageBackground
          source={require('../assets/page1Info.jpeg')}
          style={styles.background}
          resizeMode="cover"
        >
          <View style={styles.overlay} />

          <SkipButton navigation={navigation} />

          <View style={styles.logoWrap}>
            <View style={styles.logoCard}>
              <Image
                source={require('../assets/krishilert.png')}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>
          </View>

          <View style={styles.pageContent}>
            <View style={styles.contentGlass}>
              <Text style={styles.pageNumber}>01</Text>
              <Text style={styles.smallLabel}>KRISHIALERT</Text>
              <Text style={styles.title}>अपनी फसल को{"\n"}समझें, सुरक्षित रखें</Text>
              <Text style={styles.description}>
                आपकी फसल के लिए सही समय पर सही जानकारी और
                जरूरी कृषि अलर्ट।
              </Text>
            </View>
          </View>

          <View style={styles.indicatorPosition}>
            <PageIndicator active={1} />
          </View>
        </ImageBackground>
      </View>

      <BottomNavigation
        isFirst
        onNext={() => setnext(2)}
      />
    </View>
  );
};

const Page2 = ({ navigation, setnext }) => {
  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      <View style={styles.imageSection}>
        <ImageBackground
          source={require('../assets/page2Info.jpeg')}
          style={styles.background}
          resizeMode="cover"
        >
          <View style={styles.overlay} />

          <SkipButton navigation={navigation} />

          <View style={styles.pageContent}>
            <View style={styles.contentGlass}>
              <Text style={styles.pageNumber}>02</Text>
              <Text style={styles.smallLabel}>SMART ALERTS</Text>
              <Text style={styles.title}>मौसम और फसल{"\n"}का समय पर अलर्ट</Text>
              <Text style={styles.description}>
                मौसम और फसल की स्थिति के आधार पर संभावित
                जोखिम की जानकारी पहले से पाएं।
              </Text>
            </View>
          </View>

          <View style={styles.indicatorPosition}>
            <PageIndicator active={2} />
          </View>
        </ImageBackground>
      </View>

      <BottomNavigation
        onBack={() => setnext(1)}
        onNext={() => setnext(3)}
      />
    </View>
  );
};

const Page3 = ({ navigation, setnext }) => {
  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />

      <View style={styles.imageSection}>
        <ImageBackground
          source={require('../assets/page3Info.jpeg')}
          style={styles.background}
          resizeMode="cover"
        >
          <View style={styles.overlay} />

          <SkipButton navigation={navigation} />

          <View style={styles.pageContent}>
            <View style={styles.contentGlass}>
              <Text style={styles.pageNumber}>03</Text>
              <Text style={styles.smallLabel}>YOUR FARM</Text>
              <Text style={styles.title}>किसानों के साथ{"\n"}कृषि का बेहतर भविष्य</Text>
              <Text style={styles.description}>
                अपनी फसल की रिपोर्ट साझा करें और आसपास के
                किसानों की स्थिति से भी जुड़े रहें।
              </Text>
            </View>
          </View>

          <View style={styles.indicatorPosition}>
            <PageIndicator active={3} />
          </View>
        </ImageBackground>
      </View>

      <BottomNavigation
        onBack={() => setnext(2)}
        onNext={() => navigation.navigate('Login')}
        isLast
      />
    </View>
  );
};

const Demo = ({ navigation }) => {
  const [next, setnext] = useState(1);

  return (
    <View style={styles.main}>
      {next === 1 && (
        <Page1
          navigation={navigation}
          setnext={setnext}
        />
      )}

      {next === 2 && (
        <Page2
          navigation={navigation}
          setnext={setnext}
        />
      )}

      {next === 3 && (
        <Page3
          navigation={navigation}
          setnext={setnext}
        />
      )}
    </View>
  );
};

export default Demo;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: '#F7F9F5',
  },

  container: {
    flex: 1,
    backgroundColor: '#F7F9F5',
  },

  imageSection: {
    flex: 1,
    overflow: 'hidden',
  },

  background: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-between',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.10)',
  },

  skipButton: {
    position: 'absolute',
    top: 48,
    right: 22,
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderWidth: 1,
    borderColor: 'rgba(25,116,42,0.12)',
    zIndex: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  skipText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#19742A',
  },

  logoWrap: {
    position: 'absolute',
    top: 48,
    left: 22,
  },

  logoCard: {
    width: 54,
    height: 54,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  logo: {
    width: 39,
    height: 39,
  },

  pageContent: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 48,
  },

  contentGlass: {
    paddingHorizontal: 22,
    paddingVertical: 23,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.95)',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 6,
    },
  },

  pageNumber: {
    fontSize: 12,
    fontWeight: '900',
    color: '#19742A',
    marginBottom: 5,
    letterSpacing: 1,
  },

  smallLabel: {
    fontSize: 11,
    fontWeight: '900',
    color: '#6A806D',
    letterSpacing: 1.5,
    marginBottom: 8,
  },

  title: {
    fontSize: 27,
    lineHeight: 34,
    fontWeight: '900',
    color: '#16351D',
    letterSpacing: -0.5,
  },

  description: {
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '600',
    color: '#607064',
    marginTop: 10,
    maxWidth: '95%',
  },

  indicatorPosition: {
    position: 'absolute',
    bottom: 17,
    left: 0,
    right: 0,
    alignItems: 'center',
  },

  indicatorRow: {
    height: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.78)',
  },

  indicator: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: '#B9C6BA',
  },

  activeIndicator: {
    width: 23,
    backgroundColor: '#19742A',
  },

  bottomArea: {
    height: 82,
    backgroundColor: '#F7F9F5',
    paddingHorizontal: 17,
    paddingVertical: 10,
  },

  bottomInner: {
    flex: 1,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  bottomPlaceholder: {
    width: 82,
  },

  backButton: {
    height: 50,
    minWidth: 82,
    paddingHorizontal: 10,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  backIcon: {
    fontSize: 32,
    lineHeight: 32,
    color: '#4E6953',
    marginRight: 4,
    marginTop: -3,
  },

  backText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#607064',
  },

  bottomCenter: {
    flex: 1,
    alignItems: 'center',
  },

  swipeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#9AA49B',
  },

  nextButton: {
    width: 53,
    height: 53,
    borderRadius: 18,
    backgroundColor: '#19742A',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#19742A',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  nextText: {
    fontSize: 35,
    lineHeight: 35,
    color: '#FFFFFF',
    fontWeight: '400',
    marginTop: -4,
  },

  startButton: {
    width: 106,
    borderRadius: 17,
  },
});