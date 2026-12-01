// src/pages/Maker/Machines.tsx
import React from 'react';
import { View, Text, StyleSheet, FlatList, Switch } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function MakerMachinesPage() {
  const machines = [
    { id: '1', name: 'Bambu Lab X1', active: true },
    { id: '2', name: 'Ender 3 S1', active: false },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minhas Impressoras</Text>
      
      <FlatList 
        data={machines}
        renderItem={({ item }) => (
          <View style={styles.machineCard}>
            <Text style={styles.machineName}>{item.name}</Text>
            <Switch value={item.active} />
          </View>
        )}
      />

      <View style={styles.pricingSection}>
        <Text style={styles.sectionTitle}>Tabela de Preços (Material)</Text>
        <View style={styles.priceRow}>
          <Text>PLA (por grama)</Text>
          <Text style={styles.priceValue}>R$ 0,25</Text>
        </View>
        <View style={styles.priceRow}>
          <Text>ABS (por grama)</Text>
          <Text style={styles.priceValue}>R$ 0,30</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  machineCard: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, backgroundColor: '#fff', borderRadius: 10, marginBottom: 10 },
  machineName: { fontSize: 16 },
  pricingSection: { marginTop: 30, padding: 15, backgroundColor: '#E3F2FD', borderRadius: 15 },
  sectionTitle: { fontWeight: 'bold', marginBottom: 10 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 },
  priceValue: { fontWeight: 'bold', color: '#2196F3' }
});