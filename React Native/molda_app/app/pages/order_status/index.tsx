import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function OrderStatus() {
  const steps = [
    { label: 'Pedido Confirmado', icon: 'check-circle', color: '#4CAF50' },
    { label: 'Preparando Arquivo', icon: 'file-cog', color: '#2196F3' },
    { label: 'Em Impressão', icon: 'printer-3d', color: '#999' },
    { label: 'Pronto para Retirada', icon: 'package-variant', color: '#999' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Acompanhe seu Pedido</Text>

      {steps.map((step, index) => (
        <View key={index} style={styles.stepRow}>
          <MaterialCommunityIcons name={step.icon} size={30} color={step.color} />
          <Text style={[styles.stepLabel, { color: step.color }]}>{step.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 40 },
  stepRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
  stepLabel: { marginLeft: 15, fontSize: 18, fontWeight: '500' }
});