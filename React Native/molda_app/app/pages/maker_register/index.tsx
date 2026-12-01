// src/pages/Maker/Register.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function MakerRegisterPage() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Configurar sua Oficina</Text>
      
      <Text style={styles.label}>Nome da Oficina</Text>
      <TextInput style={styles.input} placeholder="Ex: Oficina do Pedro" />

      <Text style={styles.label}>Endereço (para o Mapa)</Text>
      <TextInput style={styles.input} placeholder="Rua, Número, Bairro" />

      <Text style={styles.label}>Raio de Atendimento (km)</Text>
      <TextInput style={styles.input} keyboardType="numeric" placeholder="Ex: 15" />

      <TouchableOpacity style={styles.btnSave}>
        <Text style={styles.btnText}>Salvar Perfil</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 16, color: '#333', marginTop: 15 },
  input: { borderBottomWidth: 1, borderColor: '#ccc', paddingVertical: 8, fontSize: 16 },
  btnSave: { backgroundColor: '#4CAF50', padding: 18, borderRadius: 12, marginTop: 40, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold' }
});