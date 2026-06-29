import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import RegisterScreen from './screens/Register';
import VerifyScreen from './screens/Verify';
import AuraScreen from './screens/Aura';
import DiscoveryScreen from './screens/Discovery';

type Screen = 'onboarding' | 'register' | 'verify' | 'aura' | 'discovery';

export default function App() {
  const [screen, setScreen] = useState<Screen>('onboarding');

  if (screen === 'discovery') {
    return <DiscoveryScreen onBack={() => setScreen('aura')} />;
  }

  if (screen === 'aura') {
    return (
      <AuraScreen
        onBack={() => setScreen('verify')}
        onContinue={() => setScreen('discovery')}
      />
    );
  }

  if (screen === 'verify') {
    return (
      <VerifyScreen
        onBack={() => setScreen('register')}
        onContinue={() => setScreen('aura')}
      />
    );
  }

  if (screen === 'register') {
    return (
      <RegisterScreen
        onBack={() => setScreen('onboarding')}
        onContinue={() => setScreen('verify')}
      />
    );
  }

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="light" />

      <View style={styles.container}>
        <Text style={styles.logo}>aura</Text>

        <View style={styles.hero}>
          <Text style={styles.heroLine1}>Ce que tu dégages.</Text>
          <Text style={styles.heroLine2}>Pas ton apparence.</Text>
          <Text style={styles.subtitle}>Profils vérifiés · Rencontres authentiques</Text>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.7}
            onPress={() => setScreen('register')}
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

const styles = StyleSheet.create({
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
  subtitle: {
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
});
