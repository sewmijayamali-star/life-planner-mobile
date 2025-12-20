import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
} from 'react-native';

export type SpecialDayType = 'holiday' | 'birthday' | 'reminder' | 'meeting' | 'deadline';

interface MonthlyDayModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (type: SpecialDayType, label: string) => void;
  date: string;
}

const specialDayTypes: { type: SpecialDayType; label: string; color: string }[] = [
  { type: 'holiday', label: '🌟 Holiday', color: '#eab308' },
  { type: 'birthday', label: '🎁 Birthday', color: '#ec4899' },
  { type: 'reminder', label: '🔔 Reminder', color: '#3b82f6' },
  { type: 'meeting', label: '👥 Meeting', color: '#10b981' },
  { type: 'deadline', label: '⏰ Deadline', color: '#ef4444' },
];

export function MonthlyDayModal({ isOpen, onClose, onSave, date }: MonthlyDayModalProps) {
  const [selectedType, setSelectedType] = useState<SpecialDayType>('reminder');
  const [label, setLabel] = useState('');

  const handleSave = () => {
    if (label.trim()) {
      onSave(selectedType, label.trim());
      setLabel('');
      onClose();
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  return (
    <Modal visible={isOpen} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.modalTitle}>Mark Special Day</Text>
            <Text style={styles.modalDate}>{formatDate(date)}</Text>

            <Text style={styles.sectionLabel}>Type</Text>
            <View style={styles.typeContainer}>
              {specialDayTypes.map((item) => (
                <TouchableOpacity
                  key={item.type}
                  style={[
                    styles.typeButton,
                    { backgroundColor: item.color },
                    selectedType === item.type && styles.typeButtonActive,
                  ]}
                  onPress={() => setSelectedType(item.type)}
                >
                  <Text style={styles.typeButtonText}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.sectionLabel}>Label</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter description..."
              value={label}
              onChangeText={setLabel}
              multiline
            />

            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.saveButton, !label.trim() && styles.saveButtonDisabled]}
                onPress={handleSave}
                disabled={!label.trim()}
              >
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  modalDate: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  typeContainer: {
    marginBottom: 24,
  },
  typeButton: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  typeButtonActive: {
    borderWidth: 3,
    borderColor: '#1f2937',
  },
  typeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 24,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6b7280',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#a855f7',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    backgroundColor: '#d1d5db',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});
