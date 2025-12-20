import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { Feather } from '@expo/vector-icons';

// Types
interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
  date: string;
}

interface Day {
  date: string;
  dayName: string;
  todos: Todo[];
  isSpecialDay?: boolean;
}

interface WeekPlan {
  id: string;
  startDate: string;
  endDate: string;
  days: Day[];
}

// Helper Functions
const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

const getCurrentWeekId = (monday: Date): string => {
  return `week-${monday.getFullYear()}-${monday.getMonth() + 1}-${monday.getDate()}`;
};

const generateWeekDays = (monday: Date): Day[] => {
  const days: Day[] = [];
  const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    days.push({
      date: formatDate(date),
      dayName: dayNames[i],
      todos: [],
      isSpecialDay: false
    });
  }
  return days;
};

// Add Task Modal Component
interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (text: string, time?: string) => void;
  date: string;
}

const AddTaskModal: React.FC<AddTaskModalProps> = ({ isOpen, onClose, onAdd, date }) => {
  const [taskText, setTaskText] = useState('');
  const [taskTime, setTaskTime] = useState('');

  const handleAdd = () => {
    if (taskText.trim()) {
      onAdd(taskText, taskTime);
      setTaskText('');
      setTaskTime('');
      onClose();
    }
  };

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Add New Task</Text>
            <TouchableOpacity onPress={onClose}>
              <Feather name="x" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <Text style={styles.modalDate}>
            {new Date(date).toLocaleDateString('en-US', { 
              weekday: 'long', 
              month: 'short', 
              day: 'numeric' 
            })}
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Task description"
            value={taskText}
            onChangeText={setTaskText}
            multiline
            autoFocus
          />

          <TextInput
            style={styles.input}
            placeholder="Time (optional, e.g., 10:00 AM)"
            value={taskTime}
            onChangeText={setTaskTime}
          />

          <TouchableOpacity 
            style={styles.addButton}
            onPress={handleAdd}
          >
            <Feather name="plus" size={20} color="#fff" />
            <Text style={styles.addButtonText}>Add Task</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

// Main Weekly Planner Component
const WeeklyScreen: React.FC = () => {
  const [weekPlan, setWeekPlan] = useState<WeekPlan | null>(null);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalDate, setModalDate] = useState<string>('');

  useEffect(() => {
    loadCurrentWeek();
  }, []);

  const loadCurrentWeek = () => {
    const today = new Date();
    const currentDay = today.getDay();
    const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;
    const monday = new Date(today);
    monday.setDate(today.getDate() + mondayOffset);
    monday.setHours(0, 0, 0, 0);

    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);

    const weekId = getCurrentWeekId(monday);
    const newWeek: WeekPlan = {
      id: weekId,
      startDate: formatDate(monday),
      endDate: formatDate(sunday),
      days: generateWeekDays(monday)
    };

    setWeekPlan(newWeek);
  };

  const saveWeek = (week: WeekPlan) => {
    setWeekPlan(week);
  };

  const openAddTaskModal = (date: string) => {
    setModalDate(date);
    setIsModalOpen(true);
  };

  const addTodo = (text: string, time?: string) => {
    if (!weekPlan || !text.trim()) return;
    
    const taskText = time ? `${text} (${time})` : text;
    
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: taskText,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      date: modalDate
    };

    const updated = {
      ...weekPlan,
      days: weekPlan.days.map(d => 
        d.date === modalDate ? { ...d, todos: [...d.todos, newTodo] } : d
      )
    };
    saveWeek(updated);
  };

  const toggleTodo = (date: string, todoId: string) => {
    if (!weekPlan) return;
    const updated = {
      ...weekPlan,
      days: weekPlan.days.map(d => 
        d.date === date ? {
          ...d,
          todos: d.todos.map(t => 
            t.id === todoId ? { ...t, completed: !t.completed, updatedAt: new Date() } : t
          )
        } : d
      )
    };
    saveWeek(updated);
  };

  const deleteTodo = (date: string, todoId: string) => {
    if (!weekPlan) return;
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updated = {
              ...weekPlan,
              days: weekPlan.days.map(d => 
                d.date === date ? { ...d, todos: d.todos.filter(t => t.id !== todoId) } : d
              )
            };
            saveWeek(updated);
          }
        }
      ]
    );
  };

  if (!weekPlan) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const totalTasks = weekPlan.days.reduce((sum, d) => sum + d.todos.length, 0);
  const completedTasks = weekPlan.days.reduce(
    (sum, d) => sum + d.todos.filter(t => t.completed).length, 
    0
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Card */}
        <View style={styles.headerCard}>
          <View style={styles.headerTop}>
            <Text style={styles.headerTitle}>Weekly Planner</Text>
            <Feather name="calendar" size={24} color="#fff" />
          </View>
          <Text style={styles.headerDate}>
            {new Date(weekPlan.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {new Date(weekPlan.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </Text>
          <View style={styles.statsContainer}>
            <View>
              <Text style={styles.statNumber}>{totalTasks}</Text>
              <Text style={styles.statLabel}>Tasks</Text>
            </View>
            <View>
              <Text style={styles.statNumber}>{completedTasks}</Text>
              <Text style={styles.statLabel}>Done</Text>
            </View>
          </View>
        </View>

        {/* Days List */}
        <View style={styles.daysContainer}>
          {weekPlan.days.map(day => {
            const date = new Date(day.date);
            const isToday = new Date().toDateString() === date.toDateString();
            const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
            const dayNum = date.getDate();
            const isExpanded = selectedDay === day.date;

            return (
              <View key={day.date} style={styles.dayCard}>
                <TouchableOpacity
                  style={styles.dayHeader}
                  onPress={() => setSelectedDay(isExpanded ? null : day.date)}
                  activeOpacity={0.7}
                >
                  <View style={styles.dayHeaderLeft}>
                    <View style={[
                      styles.dayBadge,
                      isToday && styles.dayBadgeToday
                    ]}>
                      <Text style={[
                        styles.dayBadgeDay,
                        isToday && styles.dayBadgeDayToday
                      ]}>
                        {dayName.slice(0, 3)}
                      </Text>
                      <Text style={[
                        styles.dayBadgeNum,
                        isToday && styles.dayBadgeNumToday
                      ]}>
                        {dayNum}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.dayName}>{dayName}</Text>
                      <Text style={styles.taskCount}>{day.todos.length} tasks</Text>
                    </View>
                  </View>
                  {day.isSpecialDay && (
                    <Feather name="star" size={20} color="#FCD34D" />
                  )}
                </TouchableOpacity>

                {isExpanded && (
                  <View style={styles.dayContent}>
                    {day.todos.length === 0 ? (
                      <View style={styles.emptyState}>
                        <Text style={styles.emptyText}>
                          No tasks yet. Add your first task!
                        </Text>
                      </View>
                    ) : (
                      day.todos.map(todo => (
                        <View key={todo.id} style={styles.todoItem}>
                          <TouchableOpacity
                            onPress={() => toggleTodo(day.date, todo.id)}
                            style={[
                              styles.todoCheckbox,
                              todo.completed && styles.todoCheckboxCompleted
                            ]}
                          >
                            {todo.completed && (
                              <Feather name="check" size={16} color="#fff" />
                            )}
                          </TouchableOpacity>
                          
                          <View style={styles.todoContent}>
                            <Text style={[
                              styles.todoText,
                              todo.completed && styles.todoTextCompleted
                            ]}>
                              {todo.text.split('(')[0].trim()}
                            </Text>
                            {todo.text.includes('(') && (
                              <View style={styles.todoTime}>
                                <Feather name="clock" size={12} color="#A855F7" />
                                <Text style={styles.todoTimeText}>
                                  {todo.text.match(/\((.*?)\)/)?.[1]}
                                </Text>
                              </View>
                            )}
                          </View>

                          <TouchableOpacity
                            onPress={() => deleteTodo(day.date, todo.id)}
                            style={styles.deleteButton}
                          >
                            <Feather name="trash-2" size={18} color="#EF4444" />
                          </TouchableOpacity>
                        </View>
                      ))
                    )}

                    <TouchableOpacity
                      style={styles.addTaskButton}
                      onPress={() => openAddTaskModal(day.date)}
                      activeOpacity={0.8}
                    >
                      <Feather name="plus" size={20} color="#fff" />
                      <Text style={styles.addTaskButtonText}>Add Task</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>

      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addTodo}
        date={modalDate}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
  },
  headerCard: {
    backgroundColor: '#A855F7',
    padding: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerDate: {
    fontSize: 14,
    color: '#E9D5FF',
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 48,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 12,
    color: '#E9D5FF',
    marginTop: 4,
  },
  daysContainer: {
    padding: 16,
    gap: 12,
  },
  dayCard: {
    backgroundColor: '#e9d5ff',
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
    marginBottom: 12,
  },
  dayHeader: {
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dayHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  dayBadge: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayBadgeToday: {
    backgroundColor: '#A855F7',
  },
  dayBadgeDay: {
    fontSize: 10,
    fontWeight: '600',
    color: '#6B7280',
  },
  dayBadgeDayToday: {
    color: '#fff',
  },
  dayBadgeNum: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#374151',
  },
  dayBadgeNumToday: {
    color: '#fff',
  },
  dayName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  taskCount: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  dayContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 12,
  },
  emptyState: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  emptyText: {
    color: '#9CA3AF',
    textAlign: 'center',
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
  },
  todoCheckbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  todoCheckboxCompleted: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  todoContent: {
    flex: 1,
  },
  todoText: {
    fontSize: 15,
    color: '#111827',
  },
  todoTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },
  todoTime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  todoTimeText: {
    fontSize: 12,
    color: '#A855F7',
  },
  deleteButton: {
    padding: 4,
  },
  addTaskButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    backgroundColor: '#A855F7',
    borderRadius: 12,
    marginTop: 8,
  },
  addTaskButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: 300,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  modalDate: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: '#F9FAFB',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#A855F7',
    paddingVertical: 14,
    borderRadius: 12,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default WeeklyScreen;