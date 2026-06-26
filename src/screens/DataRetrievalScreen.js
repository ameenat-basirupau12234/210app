import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useAppContext } from '../context/AppContext';

export default function DataRetrievalScreen() {
  const { users, loading, error, lastFetchedAt, fetchUsers } = useAppContext();

  const handleFetch = async () => {
    try {
      await fetchUsers();
    } catch {
      // Error state is handled in context.
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Data Retrieval</Text>
      <Text style={styles.subtitle}>
        Fetch all remote user records from the assignment API endpoint.
      </Text>

      <View style={styles.apiCard}>
        <Text style={styles.apiLabel}>API URL</Text>
        <Text style={styles.apiUrl}>https://fake-json-api.mock.beeceptor.com/users</Text>
      </View>

      <Pressable style={[styles.button, loading && styles.buttonDisabled]} onPress={handleFetch}>
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>Fetch Remote Data</Text>
        )}
      </Pressable>

      {error ? (
        <View style={styles.errorCard}>
          <Text style={styles.errorTitle}>Fetch failed</Text>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}

      <View style={styles.resultCard}>
        <Text style={styles.resultTitle}>Retrieved Records</Text>
        <Text style={styles.resultCount}>{users.length}</Text>
        {lastFetchedAt ? (
          <Text style={styles.resultMeta}>Last fetched: {new Date(lastFetchedAt).toLocaleString()}</Text>
        ) : (
          <Text style={styles.resultMeta}>No data fetched yet.</Text>
        )}
      </View>

      {users.length > 0 ? (
        <View style={styles.previewCard}>
          <Text style={styles.previewTitle}>Preview</Text>
          {users.slice(0, 3).map((user) => (
            <Text key={user.id} style={styles.previewItem}>
              {user.name} - {user.company}
            </Text>
          ))}
          {users.length > 3 ? (
            <Text style={styles.previewMore}>+ {users.length - 3} more records</Text>
          ) : null}
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F4F7FB',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginBottom: 20,
  },
  apiCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  apiLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  apiUrl: {
    fontSize: 14,
    color: '#1D4ED8',
  },
  button: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonDisabled: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  errorCard: {
    backgroundColor: '#FEF2F2',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#B91C1C',
    marginBottom: 4,
  },
  errorText: {
    color: '#991B1B',
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  resultTitle: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 4,
  },
  resultCount: {
    fontSize: 40,
    fontWeight: '700',
    color: '#0F172A',
  },
  resultMeta: {
    marginTop: 8,
    color: '#64748B',
    textAlign: 'center',
  },
  previewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 10,
  },
  previewItem: {
    fontSize: 14,
    color: '#334155',
    marginBottom: 6,
  },
  previewMore: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
});
