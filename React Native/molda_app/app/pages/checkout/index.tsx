import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function CheckoutPage() {
  const navigation = useNavigation<any>();

  const handlePayment = () => {
    alert('Pagamento aprovado!');
    navigation.navigate('OrderStatus');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resumo do Pedido</Text>

      <View style={styles.row}>
        <Text>Peça 3D (Impressão):</Text>
        <Text>R$ 45,00</Text>
      </View>
      <View style={styles.row}>
        <Text>Frete/Entrega:</Text>
        <Text>R$ 12,00</Text>
      </View>
      <View style={[styles.row, { borderTopWidth: 1, paddingTop: 10, marginTop: 10 }]}>
        <Text style={{ fontWeight: 'bold' }}>Total:</Text>
        <Text style={{ fontWeight: 'bold', fontSize: 18 }}>R$ 57,00</Text>
      </View>

      <TouchableOpacity style={styles.btnPay} onPress={handlePayment}>
        <Text style={styles.btnText}>Pagar com PIX</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  btnPay: { backgroundColor: '#00BDAE', padding: 18, borderRadius: 12, marginTop: 'auto', alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});