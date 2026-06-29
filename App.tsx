import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import RegisterScreen  from './screens/Register';
import VerifyScreen    from './screens/Verify';
import AuraScreen      from './screens/Aura';
import DiscoveryScreen from './screens/Discovery';
import MatchScreen     from './screens/Match';
import MessagesScreen  from './screens/Messages';
import ChatScreen      from './screens/Chat';
import ProfileScreen   from './screens/Profile';

// ── Types ──────────────────────────────────────────────
type OnboardingStep = 'landing' | 'register' | 'verify' | 'aura';
type TabName        = 'discovery' | 'messages' | 'profile';

type FeatherName = React.ComponentProps<typeof Feather>['name'];

const TAB_CONFIG: { id: TabName; icon: FeatherName; label: string }[] = [
  { id: 'discovery', icon: 'compass',        label: 'Découvrir' },
  { id: 'messages',  icon: 'message-circle', label: 'Messages'  },
  { id: 'profile',   icon: 'user',           label: 'Profil'    },
];

const UNREAD_COUNT = 2;

// ── App ────────────────────────────────────────────────
export default function App() {
  const [inOnboarding, setInOnboarding] = useState(true);
  const [step, setStep]                 = useState<OnboardingStep>('landing');
  const [activeTab, setActiveTab]       = useState<TabName>('discovery');
  const [showMatch, setShowMatch]       = useState(false);
  const [showChat, setShowChat]         = useState(false);

  const goToTab = (tab: TabName) => {
    setShowMatch(false);
    setShowChat(false);
    setActiveTab(tab);
  };

  // ── Onboarding ──────────────────────────────────────
  if (inOnboarding) {
    if (step === 'aura') {
      return (
        <AuraScreen
          onBack={() => setStep('verify')}
          onContinue={() => setInOnboarding(false)}
        />
      );
    }
    if (step === 'verify') {
      return (
        <VerifyScreen
          onBack={() => setStep('register')}
          onContinue={() => setStep('aura')}
        />
      );
    }
    if (step === 'register') {
      return (
        <RegisterScreen
          onBack={() => setStep('landing')}
          onContinue={() => setStep('verify')}
        />
      );
    }

    // Landing
    return (
      <SafeAreaView style={styles.root}>
        <StatusBar style="light" />
        <View style={styles.container}>
          <Text style={styles.logo}>aura</Text>
          <View style={styles.hero}>
            <Text style={styles.heroLine1}>Ce que tu dégages.</Text>
            <Text style={styles.heroLine2}>Pas ton apparence.</Text>
            <Text style={styles.heroSub}>
              Profils vérifiés · Rencontres authentiques
            </Text>
          </View>
          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.button}
              activeOpacity={0.7}
              onPress={() => setStep('register')}
            >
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

  // ── Main app ────────────────────────────────────────
  const renderContent = () => {
    if (showMatch) {
      return (
        <MatchScreen
          onMessage={() => { setShowMatch(false); setActiveTab('messages'); }}
        />
      );
    }
    if (activeTab === 'messages') {
      if (showChat) return <ChatScreen onBack={() => setShowChat(false)} />;
      return <MessagesScreen onOpenChat={() => setShowChat(true)} />;
    }
    if (activeTab === 'profile')  return <ProfileScreen />;
    return <DiscoveryScreen onMatch={() => setShowMatch(true)} />;
  };

  return (
    <View style={styles.appRoot}>
      {/* Contenu des onglets */}
      <View style={styles.content}>{renderContent()}</View>

      {/* Tab bar persistante */}
      <View style={styles.tabBar}>
        {TAB_CONFIG.map(({ id, icon, label }) => {
          const active = activeTab === id && !showMatch;
          return (
            <TouchableOpacity
              key={id}
              style={styles.tabItem}
              onPress={() => goToTab(id)}
              activeOpacity={0.7}
            >
              <View style={styles.iconWrap}>
                <Feather
                  name={icon}
                  size={22}
                  color={active ? '#7C5CBF' : '#cccccc'}
                />
                {id === 'messages' && UNREAD_COUNT > 0 && (
                  <View style={styles.tabBadge}>
                    <Text style={styles.tabBadgeText}>{UNREAD_COUNT}</Text>
                  </View>
                )}
              </View>
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

// ── Styles ─────────────────────────────────────────────
const styles = StyleSheet.create({
  // ── Onboarding landing ───────────────────────────────
  root: {
    flex: 1,
    backgroundColor: '#0A0A0F',
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  logo: {
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '500',
    color: 'rgba(124, 92, 191, 0.7)',
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
  },
  heroLine1: {
    fontSize: 30,
    fontWeight: '400',
    color: '#ffffff',
    fontStyle: 'italic',
    lineHeight: 40,
  },
  heroLine2: {
    fontSize: 30,
    fontWeight: '400',
    color: '#9B7FE0',
    fontStyle: 'italic',
    lineHeight: 40,
    marginBottom: 14,
  },
  heroSub: {
    fontSize: 13,
    fontWeight: '300',
    color: 'rgba(255, 255, 255, 0.3)',
    letterSpacing: 0.2,
  },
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

  // ── Main app ──────────────────────────────────────────
  appRoot: {
    flex: 1,
    backgroundColor: '#F7F5F2',
  },
  content: {
    flex: 1,
  },

  // ── Tab bar ───────────────────────────────────────────
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 0.5,
    borderTopColor: '#EEEBF5',
    height: 80,
    paddingBottom: 20,
  },
  tabItem: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    position: 'relative',
  },
  tabLabel: {
    fontSize: 10,
    color: '#cccccc',
    letterSpacing: 1,
    marginTop: 4,
  },
  tabLabelActive: {
    color: '#7C5CBF',
  },
  tabBadge: {
    position: 'absolute',
    top: -4,
    right: -10,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#7C5CBF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBadgeText: {
    fontSize: 9,
    color: '#ffffff',
  },
});
