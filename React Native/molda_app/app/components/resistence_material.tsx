import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { usePrintJob } from '../contexts/app_context';

const ResistenceMaterial = () => {
  const { resistance, updateResistance } = usePrintJob();
  const levels = ['Decorativo', 'Médio', 'Forte'];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resistência</Text>
      
      <View style={styles.chipRow}>
        {levels.map((level) => {
          const isSelected = resistance === level;

          return (
            <Pressable
              key={level}
              onPress={() => updateResistance(level)}
              style={[
                styles.chip,
                isSelected ? styles.chipSelected : styles.chipUnselected,
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  isSelected ? styles.chipTextSelected : styles.chipTextUnselected,
                ]}
              >
                {level}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 12,
  },
  chipRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    minWidth: 100,
    alignItems: 'center',
  },
  chipSelected: {
    backgroundColor: '#448AFF',
    borderColor: '#448AFF',
  },
  chipUnselected: {
    backgroundColor: '#F5F5F5',
    borderColor: '#E0E0E0',
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  chipTextSelected: {
    color: '#FFFFFF',
  },
  chipTextUnselected: {
    color: '#757575',
  },
});

export default ResistenceMaterial;