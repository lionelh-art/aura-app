import { StatusBar } from 'expo-status-bar';
import {
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface Props {
  onMatch: () => void;
}

const TAGS = ['Voyage', 'Humour', 'Relation sérieuse', 'Créative'];

export default function DiscoveryScreen({ onMatch }: Props) {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>aura</Text>
          <Text style={styles.filterIcon}>⚙</Text>
        </View>

        {/* Carte photo */}
        <View style={styles.cardWrapper}>
          <View style={styles.card}>
            <ImageBackground
              source={{ uri: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80' }}
              style={styles.photo}
              resizeMode="cover"
            >
              {/* Overlay dégradé bas simulé */}
              <View style={styles.gradientOverlay}>
                <View style={styles.gradientTop} />
                <View style={styles.gradientBottom} />
              </View>

              {/* Badge vérifié */}
              <View style={styles.badge}>
                <Text style={styles.badgeText}>✓ Vérifiée</Text>
              </View>

              {/* Indicateurs photos */}
              <View style={styles.indicators}>
                <View style={[styles.indicator, styles.indicatorActive]} />
                <View style={[styles.indicator, styles.indicatorInactive]} />
                <View style={[styles.indicator, styles.indicatorInactive]} />
              </View>

              {/* Nom + ville */}
              <View style={styles.nameBlock}>
                <Text style={styles.name}>Camille, 28</Text>
                <Text style={styles.city}>Paris 11e · 2 km</Text>
              </View>
            </ImageBackground>
          </View>

          {/* Like bouton flottant sur le bord bas de la carte */}
          <TouchableOpacity style={styles.photoLike} activeOpacity={0.8}>
            <Text style={styles.photoLikeIcon}>♥</Text>
          </TouchableOpacity>
        </View>

        {/* Bloc "Son aura" */}
        <View style={[styles.infoBlock, { marginTop: 28 }]}>
          <Text style={styles.blockLabel}>SON AURA</Text>
          <Text style={styles.auraQuote}>
            {'"Quelqu\'un de curieux, bienveillant, qui aime construire des choses qui durent."'}
          </Text>
          <TouchableOpacity style={styles.blockLike} activeOpacity={0.7}>
            <Text style={styles.blockLikeIcon}>♥</Text>
          </TouchableOpacity>
        </View>

        {/* Bloc "Ce qu'elle aime" */}
        <View style={[styles.infoBlock, { marginTop: 8 }]}>
          <Text style={styles.blockLabel}>CE QU'ELLE AIME</Text>
          <Text style={styles.blockText}>
            Les matins calmes avec un bon café, les voyages improvisés, les conversations qui durent.
          </Text>
          <TouchableOpacity style={styles.blockLike} activeOpacity={0.7}>
            <Text style={styles.blockLikeIcon}>♥</Text>
          </TouchableOpacity>
        </View>

        {/* Tags */}
        <View style={styles.tags}>
          {TAGS.map(tag => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>

        {/* Boutons action */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.btnSkip} activeOpacity={0.7}>
            <Text style={styles.btnSkipIcon}>✕</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnLike} activeOpacity={0.8} onPress={onMatch}>
            <Text style={styles.btnLikeIcon}>♥</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnMessage} activeOpacity={0.7}>
            <Text style={styles.btnMessageIcon}>✉</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F7F5F2',
  },

  // ── Header ───────────────────────────────────────────
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  logo: {
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '500',
    color: '#7C5CBF',
  },
  filterIcon: {
    fontSize: 18,
    color: '#999',
  },

  // ── Carte photo ──────────────────────────────────────
  cardWrapper: {
    marginHorizontal: 12,
  },
  card: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  photo: {
    height: 280,
    justifyContent: 'flex-end',
  },
  gradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 140,
  },
  gradientTop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0)',
  },
  gradientBottom: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  badge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(63, 175, 124, 0.15)',
    borderWidth: 0.5,
    borderColor: 'rgba(63, 175, 124, 0.5)',
    borderRadius: 20,
    paddingVertical: 3,
    paddingHorizontal: 9,
  },
  badgeText: {
    fontSize: 10,
    color: '#3FAF7C',
  },
  indicators: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    gap: 4,
  },
  indicator: {
    width: 20,
    height: 2,
    borderRadius: 1,
  },
  indicatorActive: {
    backgroundColor: '#7C5CBF',
  },
  indicatorInactive: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  nameBlock: {
    padding: 14,
  },
  name: {
    fontSize: 22,
    fontWeight: '400',
    fontStyle: 'italic',
    color: '#ffffff',
    lineHeight: 28,
  },
  city: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.5)',
    marginTop: 2,
  },
  photoLike: {
    position: 'absolute',
    bottom: -20,
    right: 14,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#7C5CBF',
    borderWidth: 3,
    borderColor: '#F7F5F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoLikeIcon: {
    fontSize: 18,
    color: '#ffffff',
  },

  // ── Blocs info ───────────────────────────────────────
  infoBlock: {
    marginHorizontal: 12,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    borderWidth: 0.5,
    borderColor: '#EEEBF5',
  },
  blockLabel: {
    fontSize: 9,
    letterSpacing: 3,
    color: '#A98FE0',
    marginBottom: 6,
  },
  auraQuote: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#1C1C1E',
    lineHeight: 22,
  },
  blockText: {
    fontSize: 13,
    color: '#1C1C1E',
    lineHeight: 20,
  },
  blockLike: {
    alignSelf: 'flex-end',
    marginTop: 10,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F3EEFF',
    borderWidth: 0.5,
    borderColor: '#C9B8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  blockLikeIcon: {
    fontSize: 13,
    color: '#7C5CBF',
  },

  // ── Tags ─────────────────────────────────────────────
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    margin: 8,
    marginHorizontal: 12,
  },
  tag: {
    backgroundColor: '#EDE8FA',
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  tagText: {
    fontSize: 10,
    color: '#5A3D9A',
  },

  // ── Boutons action ───────────────────────────────────
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  btnSkip: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#ffffff',
    borderWidth: 0.5,
    borderColor: '#E8E8E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnSkipIcon: {
    fontSize: 20,
    color: '#cccccc',
  },
  btnLike: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#7C5CBF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnLikeIcon: {
    fontSize: 26,
    color: '#ffffff',
  },
  btnMessage: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#ffffff',
    borderWidth: 0.5,
    borderColor: '#E8E8E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnMessageIcon: {
    fontSize: 18,
    color: '#cccccc',
  },
});
