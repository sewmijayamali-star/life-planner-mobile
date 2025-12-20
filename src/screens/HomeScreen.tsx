// src/screens/HomeScreen.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

type HomeScreenProps = {
  navigation: any;
  route: {
    params?: {
      user?: any;
    };
  };
};

export default function HomeScreen({ navigation, route }: HomeScreenProps) {
  const user = route.params?.user;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <ScrollView style={styles.container}>
      {/* Hero Card */}
      <View style={styles.heroCard}>
        <Text style={styles.greeting}>{getGreeting()}!</Text>
        <Text style={styles.welcomeText}>
          Welcome back to your planning hub
        </Text>
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => navigation.navigate('Todos')}
        >
          <Text style={styles.startButtonText}>Start Planning </Text>
        </TouchableOpacity>
      </View>

      {/* Stats Card */}
      <View style={styles.statsCard}>
        <Text style={styles.cardTitle}>Your Progress</Text>
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Tasks</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Today</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0%</Text>
            <Text style={styles.statLabel}>Week</Text>
          </View>
        </View>
      </View>

      {/* Features */}
      <View style={styles.featuresCard}>
        <Text style={styles.cardTitle}>Features</Text>

        <TouchableOpacity
          style={styles.featureButton}
          onPress={() => navigation.navigate('Todos')}
        >
          <View style={[styles.featureIcon, { backgroundColor: '#3b82f6' }]}>
            <Text style={styles.featureIconText}>✓</Text>
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Smart Todos</Text>
            <Text style={styles.featureSubtitle}>Manage daily tasks</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.featureButton}
          onPress={() => navigation.navigate('Weekly')}
        >
          <View style={[styles.featureIcon, { backgroundColor: '#9333ea' }]}>
            <Text style={styles.featureIconText}>📅</Text>
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Weekly Planning</Text>
            <Text style={styles.featureSubtitle}>7-day overview</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.featureButton}
          onPress={() => navigation.navigate('Monthly')}
        >
          <View style={[styles.featureIcon, { backgroundColor: '#ec4899' }]}>
            <Text style={styles.featureIconText}>📆</Text>
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Monthly Calendar</Text>
            <Text style={styles.featureSubtitle}>Track special days</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3e8ff',
  },
  heroCard: {
    backgroundColor: '#9333ea',
    margin: 16,
    padding: 32,
    borderRadius: 24,
  },
  greeting: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 16,
    color: '#e9d5ff',
    marginBottom: 24,
  },
  startButton: {
    backgroundColor: 'white',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  startButtonText: {
    color: '#9333ea',
    fontSize: 16,
    fontWeight: '600',
  },
  statsCard: {
    backgroundColor: 'white',
    margin: 16,
    marginTop: 0,
    padding: 24,
    borderRadius: 24,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#9333ea',
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  featuresCard: {
    backgroundColor: 'white',
    margin: 16,
    marginTop: 0,
    padding: 24,
    borderRadius: 24,
    marginBottom: 100,
  },
  featureButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    marginBottom: 12,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureIconText: {
    fontSize: 24,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  featureSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
});
