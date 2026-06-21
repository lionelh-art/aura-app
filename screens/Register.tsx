import { StatusBar } from 'expo-status-bar';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

interface Props {
  onBack: () => void;
  onContinue: () => void;
}

export default function RegisterScreen({ onBack, onContinue }: Props) {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="light" />

      <KeyboardAvoidingView
        style={styles.kav}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.inner}>
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity onPress={onBack} style={styles.headerSide}>
                <Text style={styles.backArrow}>←</Text>
              </TouchableOpacity>
              <Text style={styles.logo}>aura</Text>
              <View style={styles.headerSide} />
            </View>

            {/* Progress */}
            <View style={styles.progress}>
              <View style={[styles.progressBar, styles.progressActive]} />
              <View style={[styles.progressBar, styles.progressInactive]} />
              <View style={[styles.progressBar, styles.progressInactive]} />
            </View>

            {/* Title */}
            <View style={styles.titleSection}>
              <Text style={styles.title}>Crée ton profil.</Text>
              <Text style={styles.subtitle}>100% gratuit · Profil vérifié</Text>
            </View>

            {/* Form */}
            <TextInput
              style={styles.input}
              placeholder="Prénom"
              placeholderTextColor="rgba(255,255,255,0.2)"
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="next"
            />
            <TextInput
              style={styles.input}
              placeholder="Date de naissance"
              placeholderTextColor="rgba(255,255,255,0.2)"
              keyboardType="numbers-and-punctuation"
              autoCorrect={false}
              returnKeyType="next"
            />
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="rgba(255,255,255,0.2)"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
            />
            <TextInput
              style={styles.input}
              placeholder="Mot de passe"
              placeholderTextColor="rgba(255,255,255,0.2)"
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="done"
            />
          </ScrollView>

          {/* Bouton ancré en bas */}
          <TouchableOpacity style={styles.button} activeOpacity={0.7} onPress={onContinue}>
            <Text style={styles.buttonLabel}>Continuer</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  kav: {
    flex: 1,
  },
  inner: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 120,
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
    marginBottom: 28,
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

  // ── Form ─────────────────────────────────────────────
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 0.5,
    borderColor: 'rgba(124, 92, 191, 0.3)',
    borderRadius: 12,
    color: '#ffffff',
    fontSize: 15,
    padding: 14,
    marginBottom: 12,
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
