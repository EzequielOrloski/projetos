import React, { useEffect } from 'react';
import { query, collection, where, onSnapshot } from 'firebase/firestore';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Linking } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function MakerOrdersPage() {
  const orders = [
    {
      id: 'ORD-772',
      client: 'Carlos Silva',
      material: 'PLA Azul',
      stlUrl: 'https://seusite.com/files/modelo.stl',
      status: 'Pendente'
    },
    {
      id: 'ORD-801',
      client: 'Ana Souza',
      material: 'PETG Transparente',
      stlUrl: 'https://seusite.com/files/peça2.stl',
      status: 'Em Impressão'
    },
  ];

  const handleDownload = (url: string) => {
    // No app real, você pode usar expo-sharing ou Linking para abrir no navegador/fatiador
    Linking.openURL(url);
  };

  // Dentro do useEffect no MakerOrdersPage

  useEffect(() => {
    // const q = query(collection(db, "orders"), where("makerId", "==", currentMakerId));

    // const unsubscribe = onSnapshot(q, (querySnapshot) => {
    //   const ordersData = [];
    //   querySnapshot.forEach((doc) => {
    //     ordersData.push({ id: doc.id, ...doc.data() });
    //   });
    //   setOrders(ordersData);
    // });

    // return () => unsubscribe();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pedidos Recebidos</Text>

      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderId}>{item.id}</Text>
              <View style={[styles.statusBadge, { backgroundColor: item.status === 'Pendente' ? '#FFF3E0' : '#E8F5E9' }]}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>

            <Text style={styles.clientName}>Cliente: {item.client}</Text>
            <Text style={styles.details}>Material: {item.material}</Text>

            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.downloadBtn}
                onPress={() => handleDownload(item.stlUrl)}
              >
                <MaterialCommunityIcons name="download" size={20} color="#2196F3" />
                <Text style={styles.btnTextBlue}>Baixar STL</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.startBtn}>
                <Text style={styles.btnTextWhite}>
                  {item.status === 'Pendente' ? 'Aceitar e Iniciar' : 'Concluir'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#FAFAFA' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  orderCard: { backgroundColor: '#fff', borderRadius: 15, padding: 15, marginBottom: 15, elevation: 2 },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  orderId: { fontWeight: 'bold', color: '#666' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  statusText: { fontSize: 12, fontWeight: 'bold' },
  clientName: { fontSize: 18, fontWeight: '500' },
  details: { color: '#888', marginVertical: 5 },
  actionRow: { flexDirection: 'row', marginTop: 15, gap: 10 },
  downloadBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#2196F3', borderRadius: 10, padding: 10 },
  startBtn: { flex: 1, backgroundColor: '#2196F3', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 10 },
  btnTextBlue: { color: '#2196F3', fontWeight: 'bold', marginLeft: 5 },
  btnTextWhite: { color: '#fff', fontWeight: 'bold' }
});