import { StatusBar } from 'expo-status-bar';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface Props {
  onOpenChat: () => void;
}

interface Conversation {
  id: string;
  name: string;
  initials: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

const CONVERSATIONS: Conversation[] = [
  {
    id: '1',
    name: 'Camille',
    initials: 'C',
    lastMessage: 'Haha oui ! Ce week-end tu fais quoi ?',
    time: '14h32',
    unread: 2,
    online: true,
  },
  {
    id: '2',
    name: 'Sophie',
    initials: 'S',
    lastMessage: 'Avec plaisir, on se retrouve où ?',
    time: 'Hier',
    unread: 0,
    online: false,
  },
  {
    id: '3',
    name: 'Marie',
    initials: 'M',
    lastMessage: "C'est une bonne idée !",
    time: 'Lun.',
    unread: 0,
    online: false,
  },
];

export default function MessagesScreen({ onOpenChat }: Props) {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>aura</Text>
        <Text style={styles.title}>Messages</Text>
      </View>

      {/* Liste */}
      <ScrollView showsVerticalScrollIndicator={false} style={styles.list}>
        {CONVERSATIONS.map(conv => (
          <TouchableOpacity
            key={conv.id}
            style={styles.row}
            activeOpacity={0.7}
            onPress={conv.id === '1' ? onOpenChat : undefined}
          >
            {/* Avatar */}
            <View style={styles.avatarWrapper}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{conv.initials}</Text>
              </View>
              {conv.online && <View style={styles.onlineDot} />}
            </View>

            {/* Infos */}
            <View style={styles.info}>
              <Text style={styles.name}>{conv.name}</Text>
              <Text style={styles.lastMessage} numberOfLines={1}>
                {conv.lastMessage}
              </Text>
            </View>

            {/* Droite */}
            <View style={styles.right}>
              <Text style={styles.time}>{conv.time}</Text>
              {conv.unread > 0 && (
                <View style={styles.unreadBadge}>
                  <Text style={styles.unreadText}>{conv.unread}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        ))}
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

  // ── Liste ─────────────────────────────────────────────
  list: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#EEEBF5',
  },

  // ── Avatar ────────────────────────────────────────────
  avatarWrapper: {
    width: 52,
    height: 52,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#2A1A40',
    borderWidth: 2,
    borderColor: '#7C5CBF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 16,
    color: '#A98FE0',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#3FAF7C',
    borderWidth: 2,
    borderColor: '#F7F5F2',
  },

  // ── Infos ─────────────────────────────────────────────
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1C1C1E',
    marginBottom: 3,
  },
  lastMessage: {
    fontSize: 13,
    color: '#888888',
  },

  // ── Droite ────────────────────────────────────────────
  right: {
    alignItems: 'flex-end',
    gap: 6,
    marginLeft: 8,
  },
  time: {
    fontSize: 11,
    color: '#bbbbbb',
  },
  unreadBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#7C5CBF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadText: {
    fontSize: 10,
    color: '#ffffff',
  },

});
