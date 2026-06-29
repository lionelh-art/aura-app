import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const PERSONALITY = ['Curieux', 'Ambitieux', 'Drôle', 'Bienveillant', 'Aventurier', 'Calme', 'Créatif', 'Direct'];
const INTERESTS   = ['Humour', 'Voyage', 'Relation sérieuse', 'Sport', 'Culture', 'Famille', 'Ambition', 'Authenticité'];

interface Props {
  onBack: () => void;
  onContinue: () => void;
}

function toggleTag(
  tag: string,
  setter: React.Dispatch<React.SetStateAction<string[]>>,
) {
  setter(prev =>
    prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag],
  );
}

export default function AuraScreen({ onBack, onContinue }: Props) {
  const [personality, setPersonality] = useState<string[]>([]);
  const [interests, setInterests]     = useState<string[]>([]);

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="light" />

      <View style={styles.inner}>
        <ScrollView
          contentContainerStyle={styles.scroll}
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

          {/* Progress — 3ème actif */}
          <View style={styles.progress}>
            <View style={[styles.progressBar, styles.progressInactive]} />
            <View style={[styles.progressBar, styles.progressInactive]} />
            <View style={[styles.progressBar, styles.progressActive]} />
          </View>

          {/* Title */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>Ton aura.</Text>
            <Text style={styles.subtitle}>
              Décris qui tu es. L'algo fait le reste.
            </Text>
          </View>

          {/* Section 1 — Je suis */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Je suis</Text>
            <View style={styles.tags}>
              {PERSONALITY.map(tag => (
                <TouchableOpacity
                  key={tag}
                  style={[styles.tag, personality.includes(tag) && styles.tagSelected]}
                  onPress={() => toggleTag(tag, setPersonality)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.tagText,
                      personality.includes(tag) && styles.tagTextSelected,
                    ]}
                  >
                    {tag}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Section 2 — Je recherche */}
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Je recherche</Text>
            <View style={styles.tags}>
              {INTERESTS.map(tag => (
                <TouchableOpacity
                  key={tag}
                  style={[styles.tag, interests.includes(tag) && styles.tagSelected]}
                  onPress={() => toggleTag(tag, setInterests)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.tagText,
                      interests.includes(tag) && styles.tagTextSelected,
                    ]}
                  >
                    {tag}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Bouton ancré en bas */}
        <TouchableOpacity style={styles.button} activeOpacity={0.7} onPress={onContinue}>
          <Text style={styles.buttonLabel}>Voir mon aura</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0A0A0F',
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
    marginBottom: 36,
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

  // ── Sections ─────────────────────────────────────────
  section: {
    marginBottom: 32,
  },
  sectionLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.3)',
    letterSpacing: 2,
    marginBottom: 12,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 0.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  tagSelected: {
    backgroundColor: 'rgba(124, 92, 191, 0.2)',
    borderColor: 'rgba(124, 92, 191, 0.6)',
  },
  tagText: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.4)',
  },
  tagTextSelected: {
    color: '#ffffff',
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
