import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={styles.logo}>aura</Text>
        <Text style={styles.title}>Mon profil</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.avatar}>
          <Text style={styles.avatarInitial}>L</Text>
        </View>
        <Text style={styles.name}>Lionel</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F7F5F2',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  logo: {
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '500',
    color: '#7C5CBF',
  },
  title: {
    fontSize: 22,
    fontWeight: '400',
    fontStyle: 'italic',
    color: '#1C1C1E',
    marginTop: 8,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 80,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#2A1A40',
    borderWidth: 2,
    borderColor: '#7C5CBF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    fontSize: 36,
    color: '#A98FE0',
  },
  name: {
    fontSize: 18,
    fontWeight: '400',
    color: '#1C1C1E',
    marginTop: 16,
  },
});
