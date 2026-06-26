import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const API_URL = 'https://fake-json-api.mock.beeceptor.com/users';
const PROFILE_STORAGE_KEY = '@chrisapp_profile';
const USERS_STORAGE_KEY = '@chrisapp_users';

const defaultProfile = {
  name: 'Chris',
  age: '22',
  address: 'Accra, Ghana',
  photoUri: null,
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [profile, setProfile] = useState(defaultProfile);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastFetchedAt, setLastFetchedAt] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    async function hydrate() {
      try {
        const [storedProfile, storedUsers] = await Promise.all([
          AsyncStorage.getItem(PROFILE_STORAGE_KEY),
          AsyncStorage.getItem(USERS_STORAGE_KEY),
        ]);

        if (storedProfile) {
          setProfile({ ...defaultProfile, ...JSON.parse(storedProfile) });
        }

        if (storedUsers) {
          setUsers(JSON.parse(storedUsers));
        }
      } catch (storageError) {
        console.warn('Failed to load saved data', storageError);
      } finally {
        setHydrated(true);
      }
    }

    hydrate();
  }, []);

  const updateProfile = useCallback(async (updates) => {
    setProfile((current) => {
      const nextProfile = { ...current, ...updates };
      AsyncStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile)).catch(() => {});
      return nextProfile;
    });
  }, []);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error('Unexpected API response format');
      }

      setUsers(data);
      setLastFetchedAt(new Date().toISOString());
      await AsyncStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(data));
      return data;
    } catch (fetchError) {
      const message =
        fetchError instanceof Error ? fetchError.message : 'Unable to fetch remote data';
      setError(message);
      throw fetchError;
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      profile,
      users,
      loading,
      error,
      lastFetchedAt,
      hydrated,
      updateProfile,
      fetchUsers,
    }),
    [profile, users, loading, error, lastFetchedAt, hydrated, updateProfile, fetchUsers],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }

  return context;
}
