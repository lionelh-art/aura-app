import { StatusBar } from 'expo-status-bar';
import {
  Dimensions,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

const CX = width / 2;
const GLOW_CY = 160;

export default function OnboardingScreen() {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="light" />

      <View style={styles.glowOuter} pointerEvents="none" />
      <View style={styles.glowInner} pointerEvents="none" />

      <View style={styles.container}>
        <Text style={styles.logo}>aura</Text>

        <View style={styles.hero}>
          <Text style={styles.heroLine1}>Ce que tu dégages.</Text>
          <Text style={styles.heroLine2}>Pas ton apparence.</Text>
          <Text style={styles.subtitle}>Profils vérifiés · Rencontres authentiques</Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.button} activeOpacity={0.7}>
            <Text style={styles.buttonLabel}>Commencer</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.loginLink} activeOpacity={0.5}>
            <Text style={styles.loginText}>
              Déjà un compte ?{' '}
              <Text style={styles.loginHighlight}>Se connecter</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },

  // ── Glow circles ──────────────────────────────────────
  glowOuter: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 9999,
    backgroundColor: '#7C5CBF',
    opacity: 0.06,
    left: CX - 160,
    top: GLOW_CY - 160,
  },
  glowInner: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 9999,
    backgroundColor: '#7C5CBF',
    opacity: 0.08,
    left: CX - 90,
    top: GLOW_CY - 90,
  },

  // ── Layout ────────────────────────────────────────────
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 36,
    paddingBottom: 28,
  },

  // ── Logo ──────────────────────────────────────────────
  logo: {
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '500',
    color: 'rgba(124, 92, 191, 0.7)',
  },

  // ── Hero ──────────────────────────────────────────────
  hero: {
    flex: 1,
    justifyContent: 'center',
  },
  heroLine1: {
    fontSize: 30,
    fontWeight: '400',
    color: '#ffffff',
    fontStyle: 'italic',
    fontFamily: 'Georgia',
    lineHeight: 40,
  },
  heroLine2: {
    fontSize: 30,
    fontWeight: '400',
    color: '#9B7FE0',
    fontStyle: 'italic',
    fontFamily: 'Georgia',
    lineHeight: 40,
    marginBottom: 14,
  },
  subtitle: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.3)',
    fontWeight: '300',
    letterSpacing: 0.2,
  },

  // ── Actions ───────────────────────────────────────────
  actions: {
    gap: 16,
  },
  button: {
    borderRadius: 50,
    borderWidth: 0.5,
    borderColor: 'rgba(124, 92, 191, 0.6)',
    paddingVertical: 16,
    alignItems: 'center',
    alignSelf: 'stretch',
  },
  buttonLabel: {
    fontSize: 15,
    fontWeight: '400',
    color: '#ffffff',
    letterSpacing: 0.3,
  },
  loginLink: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  loginText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.18)',
  },
  loginHighlight: {
    color: 'rgba(124, 92, 191, 0.7)',
  },
});
