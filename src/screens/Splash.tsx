import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  StatusBar,
} from 'react-native';

interface SplashScreenProps {
  onFinish?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({onFinish}) => {
  const logoScale = useRef(new Animated.Value(0.5)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;

  const titleOpacity = useRef(new Animated.Value(0)).current;
  const titleTranslateY = useRef(new Animated.Value(25)).current;

  const taglineOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      // Cup animation
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 5,
          tension: 70,
          useNativeDriver: true,
        }),

        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]),

      // App name animation
      Animated.parallel([
        Animated.timing(titleOpacity, {
          toValue: 1,
          duration: 600,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),

        Animated.timing(titleTranslateY, {
          toValue: 0,
          duration: 600,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),

      // Tagline animation
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),

      // Keep splash visible
      Animated.delay(1000),
    ]).start(() => {
      onFinish?.();
    });
  }, [onFinish, logoScale, logoOpacity, titleOpacity, titleTranslateY, taglineOpacity]);

  return (
    <View style={styles.container}>
    
      <View style={styles.centerContent}>

        {/* Animated Cup */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: logoOpacity,
              transform: [
                {
                  scale: logoScale,
                },
              ],
            },
          ]}
        >
          {/* Steam */}
          <View style={styles.steamContainer}>
            <View style={[styles.steam, styles.steamOne]} />
            <View style={[styles.steam, styles.steamTwo]} />
            <View style={[styles.steam, styles.steamThree]} />
          </View>

          {/* Cup */}
          <View style={styles.cup}>
            <View style={styles.cupTop}>
              <View style={styles.coffee} />
            </View>

            <View style={styles.cupBody} />

            <View style={styles.handle} />
          </View>
        </Animated.View>

        {/* App Name */}
        <Animated.View
          style={{
            opacity: titleOpacity,
            transform: [
              {
                translateY: titleTranslateY,
              },
            ],
          }}
        >
          <Text style={styles.title}>
            Cups
            <Text style={styles.ampersand}>&</Text>
            Crumbs
          </Text>
        </Animated.View>

        {/* Tagline */}
        <Animated.Text
          style={[
            styles.tagline,
            {
              opacity: taglineOpacity,
            },
          ]}
        >
          Sip. Savour. Smile.
        </Animated.Text>
      </View>

      {/* Bottom Text */}
      <Text style={styles.bottomText}>
        Freshly made with love
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoContainer: {
    width: 140,
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  cup: {
    width: 90,
    height: 90,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  cupTop: {
    width: 82,
    height: 24,
    borderRadius: 40,
    backgroundColor: '#8B5E3C',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },

  coffee: {
    width: 65,
    height: 13,
    borderRadius: 20,
    backgroundColor: '#4A2C1A',
  },

  cupBody: {
    width: 73,
    height: 56,
    backgroundColor: '#C98252',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginTop: -3,
  },

  handle: {
    position: 'absolute',
    right: -5,
    top: 30,
    width: 27,
    height: 34,
    borderWidth: 7,
    borderColor: '#C98252',
    borderLeftWidth: 0,
    borderRadius: 20,
  },

  steamContainer: {
    position: 'absolute',
    top: 5,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
  },

  steam: {
    width: 4,
    height: 24,
    borderRadius: 10,
    backgroundColor: '#C9A98B',
    opacity: 0.7,
  },

  steamOne: {
    transform: [{rotate: '-12deg'}],
  },

  steamTwo: {
    transform: [{rotate: '5deg'}],
  },

  steamThree: {
    transform: [{rotate: '15deg'}],
  },

  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#4A2C1A',
    letterSpacing: -1,
  },

  ampersand: {
    color: '#C98252',
  },

  tagline: {
    marginTop: 8,
    fontSize: 15,
    color: '#8B6B55',
    letterSpacing: 2,
  },

  bottomText: {
    position: 'absolute',
    bottom: 35,
    fontSize: 12,
    color: '#B49A86',
    letterSpacing: 1,
  },
});

export default SplashScreen;