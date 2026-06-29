import { useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Feather } from '@expo/vector-icons';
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
}

interface Message {
  id: string;
  text: string;
  time: string;
  sent: boolean;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    text: "Salut ! J'ai vu ton aura, on se ressemble pas mal 😄",
    time: '14h20',
    sent: false,
  },
  {
    id: '2',
    text: 'Haha oui ! Tu aimes vraiment voyager ?',
    time: '14h22',
    sent: true,
  },
  {
    id: '3',
    text: "Carrément, j'adore partir à l'improviste. Toi aussi ?",
    time: '14h23',
    sent: false,
  },
  {
    id: '4',
    text: "Oui, mon meilleur trip c'était le Japon l'année dernière",
    time: '14h25',
    sent: true,
  },
  {
    id: '5',
    text: 'Haha oui ! Ce week-end tu fais quoi ?',
    time: '14h32',
    sent: false,
  },
];

export default function ChatScreen({ onBack }: Props) {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput]       = useState('');
  const scrollRef = useRef<ScrollView>(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages(prev => [
      ...prev,
      { id: Date.now().toString(), text: input.trim(), time: 'maintenant', sent: true },
    ]);
    setInput('');
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80);
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color="#1C1C1E" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerName}>Camille</Text>
          <Text style={styles.headerStatus}>En ligne</Text>
        </View>

        <View style={styles.headerAvatar}>
          <Text style={styles.headerAvatarText}>C</Text>
        </View>
      </View>

      {/* Messages + input */}
      <KeyboardAvoidingView
        style={styles.body}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() =>
            scrollRef.current?.scrollToEnd({ animated: false })
          }
        >
          {messages.map(msg => (
            <View
              key={msg.id}
              style={[
                styles.msgWrapper,
                msg.sent ? styles.msgWrapperSent : styles.msgWrapperReceived,
              ]}
            >
              <View
                style={[
                  styles.bubble,
                  msg.sent ? styles.bubbleSent : styles.bubbleReceived,
                ]}
              >
                <Text
                  style={[styles.bubbleText, msg.sent && styles.bubbleTextSent]}
                >
                  {msg.text}
                </Text>
                <Text
                  style={[styles.msgTime, msg.sent && styles.msgTimeSent]}
                >
                  {msg.time}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Champ de saisie */}
        <View style={styles.inputBar}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Message..."
            placeholderTextColor="#bbb"
            returnKeyType="send"
            onSubmitEditing={sendMessage}
          />
          <TouchableOpacity
            style={styles.sendBtn}
            onPress={sendMessage}
            activeOpacity={0.8}
          >
            <Feather name="send" size={16} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#ffffff',
    borderBottomWidth: 0.5,
    borderBottomColor: '#EEEBF5',
  },
  backBtn: {
    width: 36,
    alignItems: 'flex-start',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1C1C1E',
  },
  headerStatus: {
    fontSize: 11,
    color: '#3FAF7C',
    marginTop: 1,
  },
  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#2A1A40',
    borderWidth: 1.5,
    borderColor: '#7C5CBF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerAvatarText: {
    fontSize: 14,
    color: '#A98FE0',
  },

  // ── Body ─────────────────────────────────────────────
  body: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    padding: 16,
    paddingBottom: 90,
  },

  // ── Bulles ───────────────────────────────────────────
  msgWrapper: {
    marginBottom: 10,
  },
  msgWrapperReceived: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
  },
  msgWrapperSent: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  bubble: {
    maxWidth: '75%',
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  bubbleReceived: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderBottomRightRadius: 18,
    borderBottomLeftRadius: 4,
    borderWidth: 0.5,
    borderColor: '#EEEBF5',
  },
  bubbleSent: {
    backgroundColor: '#7C5CBF',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderBottomRightRadius: 4,
    borderBottomLeftRadius: 18,
  },
  bubbleText: {
    fontSize: 14,
    color: '#1C1C1E',
    lineHeight: 20,
  },
  bubbleTextSent: {
    color: '#ffffff',
  },
  msgTime: {
    fontSize: 10,
    color: '#bbb',
    marginTop: 4,
  },
  msgTimeSent: {
    color: 'rgba(255, 255, 255, 0.5)',
    textAlign: 'right',
  },

  // ── Input bar ────────────────────────────────────────
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#ffffff',
    borderTopWidth: 0.5,
    borderTopColor: '#EEEBF5',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 30,
  },
  input: {
    flex: 1,
    backgroundColor: '#F7F5F2',
    borderRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#1C1C1E',
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#7C5CBF',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
