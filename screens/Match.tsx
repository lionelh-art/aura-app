import { useEffect, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  Animated,
  Easing,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface Props {
  onMessage: () => void;
}

export default function MatchScreen({ onMessage }: Props) {
  const fadeAnim    = useRef(new Animated.Value(0)).current;
  const leftX       = useRef(new Animated.Value(-80)).current;
  const rightX      = useRef(new Animated.Value(80)).current;
  const heartScale  = useRef(new Animated.Value(0)).current;
  const slideY      = useRef(new Animated.Value(30)).current;
  const slideOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      // 1. Fade in global
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),

      // 2. Cercle gauche de la gauche
      Animated.timing(leftX, {
        toValue: 0,
        duration: 500,
        delay: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),

      // 2. Cercle droit de la droite
      Animated.timing(rightX, {
        toValue: 0,
        duration: 500,
        delay: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),

      // 3. Pulse du cœur
      Animated.sequence([
        Animated.delay(600),
        Animated.timing(heartScale, {
          toValue: 1.2,
          duration: 300,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(heartScale, {
          toValue: 1,
          duration: 300,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),

      // 4. Slide up texte + boutons
      Animated.parallel([
        Animated.timing(slideY, {
          toValue: 0,
          duration: 400,
          delay: 700,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(slideOpacity, {
          toValue: 1,
          duration: 400,
          delay: 700,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />

      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>

        {/* Cercles animés */}
        <View style={styles.circles}>
          <Animated.View
            style={[styles.circleLeft, { transform: [{ translateX: leftX }] }]}
          >
            <Text style={styles.circleText}>T</Text>
          </Animated.View>

          <Animated.Text
            style={[styles.heart, { transform: [{ scale: heartScale }] }]}
          >
            ♥
          </Animated.Text>

          <Animated.View
            style={[styles.circleRight, { transform: [{ translateX: rightX }] }]}
          >
            <Text style={styles.circleText}>C</Text>
          </Animated.View>
        </View>

        {/* Texte + boutons */}
        <Animated.View
          style={[
            styles.content,
            { opacity: slideOpacity, transform: [{ translateY: slideY }] },
          ]}
        >
          <Text style={styles.matchLabel}>vos auras matchent</Text>
          <Text style={styles.matchTitle}>Toi & Camille</Text>
          <Text style={styles.matchSubtitle}>
            Vos personnalités se complètent.
          </Text>

          <View style={styles.buttons}>
            <TouchableOpacity style={styles.btnPrimary} activeOpacity={0.8} onPress={onMessage}>
              <Text style={styles.btnPrimaryText}>Écrire à Camille</Text>
            </TouchableOpacity>

          </View>
        </Animated.View>

      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F7F5F2',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },

  // ── Cercles ───────────────────────────────────────────
  circles: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circleLeft: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#2A1A40',
    borderWidth: 3,
    borderColor: '#7C5CBF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleRight: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#1A2A30',
    borderWidth: 3,
    borderColor: '#7C5CBF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleText: {
    fontSize: 28,
    color: '#A98FE0',
  },
  heart: {
    fontSize: 24,
    color: '#7C5CBF',
    marginHorizontal: 12,
  },

  // ── Contenu ───────────────────────────────────────────
  content: {
    alignItems: 'center',
    alignSelf: 'stretch',
  },
  matchLabel: {
    fontSize: 11,
    letterSpacing: 3,
    color: '#A98FE0',
    marginTop: 28,
  },
  matchTitle: {
    fontSize: 26,
    fontWeight: '400',
    fontStyle: 'italic',
    color: '#1C1C1E',
    marginTop: 8,
  },
  matchSubtitle: {
    fontSize: 14,
    color: '#888888',
    marginTop: 6,
  },

  // ── Boutons ───────────────────────────────────────────
  buttons: {
    marginTop: 36,
    gap: 12,
    alignSelf: 'stretch',
  },
  btnPrimary: {
    backgroundColor: '#7C5CBF',
    borderRadius: 50,
    paddingVertical: 16,
    paddingHorizontal: 28,
    alignItems: 'center',
  },
  btnPrimaryText: {
    fontSize: 15,
    color: '#ffffff',
  },
  btnSecondary: {
    borderRadius: 50,
    borderWidth: 0.5,
    borderColor: '#cccccc',
    paddingVertical: 15,
    paddingHorizontal: 28,
    alignItems: 'center',
  },
  btnSecondaryText: {
    fontSize: 15,
    color: '#888888',
  },
});
