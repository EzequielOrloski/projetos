import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function MakerDetailPage() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  // const { name, imageUrl, rating, price } = route.params;
  const name = "Oficina do Pedro", rating = 4.8, price = 55.0, imageUrl = "https://i.pravatar.cc/150?u=pedro";


  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: imageUrl }} style={styles.banner} />

      <View style={styles.content}>
        <Text style={styles.name}>{name}</Text>
        <View style={styles.ratingRow}>
          <MaterialCommunityIcons name="star" size={20} color="#FFD700" />
          <Text style={styles.ratingText}>{rating} (42 avaliações)</Text>
        </View>

        <Text style={styles.sectionTitle}>Máquinas Disponíveis</Text>
        <Text style={styles.body}>• Creality Ender 3 S1 (PLA, PETG)</Text>
        <Text style={styles.body}>• Bambu Lab P1P (Alta velocidade)</Text>

        <View style={styles.priceCard}>
          <View>
            <Text style={styles.priceLabel}>Preço Estimado</Text>
            <Text style={styles.priceValue}>R$ {price.toFixed(2)}</Text>
          </View>
          <TouchableOpacity style={styles.btnConfirm} onPress={() => navigation.navigate('Checkout', { makerName: name, total: price })}>
            <Text style={styles.btnText}>Contratar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  banner: { width: '100%', height: 200 },
  content: { padding: 20 },
  name: { fontSize: 24, fontWeight: 'bold' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 10 },
  ratingText: { marginLeft: 5, color: '#666' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 20 },
  body: { fontSize: 16, color: '#444', marginTop: 5 },
  priceCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    padding: 20,
    borderRadius: 15,
    marginTop: 30
  },
  priceLabel: { color: '#666' },
  priceValue: { fontSize: 22, fontWeight: 'bold', color: '#2196F3' },
  btnConfirm: { backgroundColor: '#2196F3', paddingHorizontal: 25, paddingVertical: 12, borderRadius: 10 },
  btnText: { color: '#fff', fontWeight: 'bold' }
});