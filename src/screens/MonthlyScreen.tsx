import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MonthlyDayModal, SpecialDayType } from '../../components/MonthlyDayModal';

const { width } = Dimensions.get('window');
const daySize = (width - 64) / 7; // 7 days, minus padding

interface SpecialDay {
  type: SpecialDayType;
  label: string;
}

const specialDayColors: Record<SpecialDayType, string> = {
  holiday: '#eab308',
  birthday: '#ec4899',
  reminder: '#3b82f6',
  meeting: '#10b981',
  deadline: '#ef4444',
};

const specialDayIcons: Record<SpecialDayType, string> = {
  holiday: '🌟',
  birthday: '🎁',
  reminder: '🔔',
  meeting: '👥',
  deadline: '⏰',
};

export default function MonthlyScreen() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [specialDays, setSpecialDays] = useState<Map<string, SpecialDay>>(new Map());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string>('');

  useEffect(() => {
    loadSpecialDays();
  }, [currentDate]);

  const loadSpecialDays = async () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const key = `month-${year}-${month}`;
    
    try {
      const saved = await AsyncStorage.getItem(key);
      if (saved) {
        const parsed = JSON.parse(saved);
        setSpecialDays(new Map(Object.entries(parsed)));
      } else {
        setSpecialDays(new Map());
      }
    } catch {
      setSpecialDays(new Map());
    }
  };

  const saveSpecialDays = async (days: Map<string, SpecialDay>) => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const key = `month-${year}-${month}`;
    const saveData = Object.fromEntries(days);
    
    try {
      await AsyncStorage.setItem(key, JSON.stringify(saveData));
      setSpecialDays(days);
    } catch (error) {
      console.error('Failed to save special days:', error);
    }
  };

  const handleDayClick = (day: number | null) => {
    if (!day) return;
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setSelectedDate(dateStr);
    setIsModalOpen(true);
  };

  const handleSaveSpecialDay = (type: SpecialDayType, label: string) => {
    const newSpecialDays = new Map(specialDays);
    newSpecialDays.set(selectedDate, { type, label });
    saveSpecialDays(newSpecialDays);
  };

  const handleRemoveSpecialDay = (dateStr: string) => {
    const newSpecialDays = new Map(specialDays);
    newSpecialDays.delete(dateStr);
    saveSpecialDays(newSpecialDays);
  };

  const getDaysInMonth = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + (direction === 'next' ? 1 : -1));
    setCurrentDate(newDate);
  };

  const days = getDaysInMonth();
  const today = new Date();
  const isCurrentMonth =
    today.getFullYear() === currentDate.getFullYear() &&
    today.getMonth() === currentDate.getMonth();

  const monthName = currentDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.navButton} onPress={() => navigateMonth('prev')}>
            <Text style={styles.navButtonText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{monthName}</Text>
          <TouchableOpacity style={styles.navButton} onPress={() => navigateMonth('next')}>
            <Text style={styles.navButtonText}>›</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.headerSubtitle}>
          {specialDays.size} special {specialDays.size === 1 ? 'day' : 'days'} marked
        </Text>
      </View>

      {/* Calendar */}
      <View style={styles.calendarCard}>
        {/* Week Days */}
        <View style={styles.weekDaysRow}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <Text key={day} style={styles.weekDay}>
              {day}
            </Text>
          ))}
        </View>

        {/* Days Grid */}
        <View style={styles.daysGrid}>
          {days.map((day, idx) => {
            if (day === null)
              return <View key={`empty-${idx}`} style={{ width: daySize, height: daySize }} />;

            const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const isToday = isCurrentMonth && day === today.getDate();
            const specialDay = specialDays.get(dateStr);
            const hasSpecialDay = !!specialDay;

            return (
              <TouchableOpacity
                key={day}
                onPress={() => handleDayClick(day)}
                onLongPress={() => hasSpecialDay && handleRemoveSpecialDay(dateStr)}
                style={[
                  styles.dayButton,
                  { width: daySize, height: daySize },
                  isToday && styles.todayButton,
                  hasSpecialDay && {
                    backgroundColor: specialDayColors[specialDay.type],
                  },
                ]}
              >
                <Text
                  style={[
                    styles.dayText,
                    (isToday || hasSpecialDay) && styles.dayTextActive,
                  ]}
                >
                  {day}
                </Text>
                {hasSpecialDay && (
                  <Text style={styles.dayIcon}>{specialDayIcons[specialDay.type]}</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Special Days List */}
      {specialDays.size > 0 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Special Days This Month</Text>
          {Array.from(specialDays.entries())
            .sort((a, b) => a[0].localeCompare(b[0]))
            .map(([dateStr, specialDay]) => {
              const date = new Date(dateStr);
              const formattedDate = date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              });

              return (
                <View key={dateStr} style={styles.specialDayItem}>
                  <View
                    style={[
                      styles.specialDayIcon,
                      { backgroundColor: specialDayColors[specialDay.type] },
                    ]}
                  >
                    <Text style={styles.specialDayIconText}>
                      {specialDayIcons[specialDay.type]}
                    </Text>
                  </View>
                  <View style={styles.specialDayContent}>
                    <Text style={styles.specialDayLabel}>{specialDay.label}</Text>
                    <Text style={styles.specialDayDate}>
                      {formattedDate} • {specialDay.type}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => handleRemoveSpecialDay(dateStr)}
                  >
                    <Text style={styles.removeButtonText}>✕</Text>
                  </TouchableOpacity>
                </View>
              );
            })}
        </View>
      )}

      {/* Legend */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Special Day Types</Text>
        <View style={styles.legendGrid}>
          {Object.entries(specialDayIcons).map(([type, icon]) => (
            <View key={type} style={styles.legendItem}>
              <View
                style={[
                  styles.legendIcon,
                  { backgroundColor: specialDayColors[type as SpecialDayType] },
                ]}
              >
                <Text style={styles.legendIconText}>{icon}</Text>
              </View>
              <Text style={styles.legendLabel}>{type}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Modal */}
      <MonthlyDayModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveSpecialDay}
        date={selectedDate}
      />

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3e8ff',
  },
  header: {
    backgroundColor: '#A855F7',
    padding: 24,
    paddingTop: 40,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fce7f3',
    textAlign: 'center',
  },
  navButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButtonText: {
    fontSize: 28,
    color: 'white',
    fontWeight: 'bold',
  },
  calendarCard: {
    backgroundColor: 'white',
    margin: 16,
    padding: 16,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  weekDaysRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  weekDay: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
    paddingVertical: 8,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dayButton: {
    borderRadius: 12,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  todayButton: {
    backgroundColor: '#a855f7',
    borderWidth: 2,
    borderColor: '#d8b4fe',
  },
  dayText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  dayTextActive: {
    color: 'white',
  },
  dayIcon: {
    position: 'absolute',
    top: 2,
    right: 2,
    fontSize: 10,
  },
  card: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  specialDayItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
  },
  specialDayIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  specialDayIconText: {
    fontSize: 20,
  },
  specialDayContent: {
    flex: 1,
  },
  specialDayLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 2,
  },
  specialDayDate: {
    fontSize: 14,
    color: '#6b7280',
  },
  removeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fee2e2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeButtonText: {
    fontSize: 16,
    color: '#ef4444',
    fontWeight: 'bold',
  },
  legendGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '45%',
  },
  legendIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  legendIconText: {
    fontSize: 16,
  },
  legendLabel: {
    fontSize: 14,
    color: '#374151',
    textTransform: 'capitalize',
  },
});
