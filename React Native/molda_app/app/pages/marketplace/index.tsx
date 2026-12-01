import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import ListMakers from './components/list_makers';

const makers = [
  { id: '1', name: "Oficina do Pedro", rating: 4.8, distance: "800m", price: 55.0, delivery: true, imageUrl: "https://i.pravatar.cc/150?u=pedro" },
  { id: '2', name: "3D Print Art", rating: 5.0, distance: "2.5km", price: 42.0, delivery: false, imageUrl: "https://i.pravatar.cc/150?u=art" },
];

const MarketplacePage = ({ navigation }: any) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);


  return (
    <View style={{ flex: 1 }}>
      <View style={styles.mapWrapper}>
        {/* <MapView
          style={styles.map}
          initialRegion={{
            latitude: -23.5610,
            longitude: -46.6564,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={{ latitude: -23.5610, longitude: -46.6564 }}
            title="Oficina do Pedro"
          />
        </MapView> */}
      </View>

      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>Disponíveis agora</Text>
        <TouchableOpacity>
          <Text style={styles.filterText}>Filtrar</Text>
        </TouchableOpacity>
      </View>

      <ListMakers makers={makers} isLoading={isLoading} navigation={navigation} />
    </View>
  );
};

export default MarketplacePage;