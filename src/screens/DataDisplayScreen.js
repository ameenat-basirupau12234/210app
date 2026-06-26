import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppContext } from '../context/AppContext';

function UserRow({ item }) {
  return (
    <View style={styles.row}>
      <Text style={styles.company}>{item.company}</Text>
      <Text style={styles.email}>{item.email}</Text>
    </View>
  );
}

export default function DataDisplayScreen() {
  const { users, fetchUsers, loading } = useAppContext();

  if (users.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>No data to display</Text>
        <Text style={styles.emptyText}>
          Go to the Data Retrieval tab and fetch remote data first. This screen shows the company
          and email fields from that data.
        </Text>
        <Pressable style={styles.button} onPress={fetchUsers} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'Fetching...' : 'Fetch Data Now'}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Data Display</Text>
      <Text style={styles.subtitle}>
        Scrollable list of company and email from the retrieved API data.
      </Text>
      <FlatList
        data={users}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <UserRow item={item} />}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        showsVerticalScrollIndicator
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FB',
    paddingHorizontal: 20,
    paddingTop: 20,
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
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 24,
  },
  separator: {
    height: 12,
  },
  row: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#0F172A',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  company: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  email: {
    fontSize: 14,
    color: '#2563EB',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#F4F7FB',
    padding: 24,
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    alignSelf: 'center',
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
