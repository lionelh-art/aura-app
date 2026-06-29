import { StatusBar } from 'expo-status-bar';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface Props {
  onBack: () => void;
  onContinue: () => void;
}

const REASSURANCE = [
  'Aucune photo stockée',
  'Vérification en 10 secondes',
  'Données supprimées après vérification',
];

export default function VerifyScreen({ onBack, onContinue }: Props) {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="light" />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.headerSide}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
          <Text style={styles.logo}>aura</Text>
          <View style={styles.headerSide} />
        </View>

        {/* Progress — 2ème actif */}
        <View style={styles.progress}>
          <View style={[styles.progressBar, styles.progressInactive]} />
          <View style={[styles.progressBar, styles.progressActive]} />
          <View style={[styles.progressBar, styles.progressInactive]} />
        </View>

        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>Vérifie ton identité.</Text>
          <Text style={styles.subtitle}>
            Une photo suffit. Tes données restent privées.
          </Text>
        </View>

        {/* Camera zone */}
        <View style={styles.cameraWrapper}>
          <View style={styles.cameraCircle}>
            <Text style={styles.cameraIcon}>◎</Text>
            <Text style={styles.cameraLabel}>Prends un selfie</Text>
          </View>

          {/* Reassurance points */}
          <View style={styles.points}>
            {REASSURANCE.map((text) => (
              <View key={text} style={styles.point}>
                <Text style={styles.pointCheck}>✓</Text>
                <Text style={styles.pointText}>{text}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Bouton ancré en bas */}
      <TouchableOpacity style={styles.button} activeOpacity={0.7} onPress={onContinue}>
        <Text style={styles.buttonLabel}>Prendre le selfie</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },

  // ── Header ───────────────────────────────────────────
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerSide: {
    width: 44,
  },
  backArrow: {
    fontSize: 22,
    color: 'rgba(255, 255, 255, 0.4)',
  },
  logo: {
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '500',
    color: 'rgba(124, 92, 191, 0.7)',
    textAlign: 'center',
  },

  // ── Progress ─────────────────────────────────────────
  progress: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 16,
  },
  progressBar: {
    flex: 1,
    height: 2,
    borderRadius: 2,
  },
  progressActive: {
    backgroundColor: 'rgba(124, 92, 191, 0.8)',
  },
  progressInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },

  // ── Title ────────────────────────────────────────────
  titleSection: {
    marginTop: 40,
    marginBottom: 0,
  },
  title: {
    fontSize: 28,
    fontWeight: '400',
    fontStyle: 'italic',
    color: '#ffffff',
    lineHeight: 36,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '300',
    color: 'rgba(255, 255, 255, 0.25)',
    letterSpacing: 0.2,
  },

  // ── Camera zone ──────────────────────────────────────
  cameraWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 36,
  },
  cameraCircle: {
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(124, 92, 191, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(124, 92, 191, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  cameraIcon: {
    fontSize: 48,
    color: 'rgba(124, 92, 191, 0.5)',
  },
  cameraLabel: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.2)',
  },

  // ── Reassurance points ───────────────────────────────
  points: {
    gap: 10,
    alignSelf: 'stretch',
  },
  point: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pointCheck: {
    fontSize: 12,
    color: 'rgba(124, 92, 191, 0.7)',
  },
  pointText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.25)',
  },

  // ── Button ───────────────────────────────────────────
  button: {
    position: 'absolute',
    bottom: 40,
    left: 24,
    right: 24,
    borderRadius: 50,
    borderWidth: 0.5,
    borderColor: 'rgba(124, 92, 191, 0.6)',
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: '#0A0A0F',
  },
  buttonLabel: {
    fontSize: 15,
    fontWeight: '400',
    color: '#ffffff',
    letterSpacing: 0.3,
  },
});
