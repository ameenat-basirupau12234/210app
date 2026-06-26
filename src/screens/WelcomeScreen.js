import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAppContext } from '../context/AppContext';

const defaultPhoto = require('../../assets/splash-icon.png');

export default function WelcomeScreen() {
  const { profile } = useAppContext();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatarWrap}>
          <Image
            source={profile.photoUri ? { uri: profile.photoUri } : defaultPhoto}
            style={styles.avatar}
            accessibilityLabel="User profile photo"
          />
        </View>
        <Text style={styles.greeting}>Hello, My name is {profile.name}</Text>
        <Text style={styles.message}>Welcome to my Profile displaying app</Text>
        <View style={styles.details}>
          <Text style={styles.detailLabel}>Age</Text>
          <Text style={styles.detailValue}>{profile.age}</Text>
          <Text style={styles.detailLabel}>Address</Text>
          <Text style={styles.detailValue}>{profile.address}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F4F7FB',
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  avatarWrap: {
    marginBottom: 20,
    padding: 4,
    borderRadius: 78,
    borderWidth: 3,
    borderColor: '#2563EB',
    backgroundColor: '#EFF6FF',
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#E2E8F0',
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    lineHeight: 24,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 20,
  },
  details: {
    width: '100%',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 16,
    gap: 6,
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  detailValue: {
    fontSize: 16,
    color: '#0F172A',
    marginBottom: 8,
  },
});
